import process from "node:process";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

// Server-only Neon Postgres access. DATABASE_URL is provisioned by the Neon
// integration on Vercel (and pulled into .env.local for local dev).

let sqlClient: NeonQueryFunction<false, false> | undefined;
let schemaReady: Promise<void> | undefined;

function getSql() {
  if (!sqlClient) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    sqlClient = neon(url);
  }
  return sqlClient;
}

async function ensureSchema() {
  if (!schemaReady) {
    const sql = getSql();
    schemaReady = sql`
      CREATE TABLE IF NOT EXISTS donations (
        reference      TEXT PRIMARY KEY,
        amount_kobo    BIGINT NOT NULL,
        currency       TEXT NOT NULL,
        email          TEXT NOT NULL,
        donor_name     TEXT NOT NULL DEFAULT '',
        channel        TEXT,
        source         TEXT NOT NULL,
        paid_at        TIMESTAMPTZ NOT NULL,
        created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
        email_sent_at  TIMESTAMPTZ
      )
    `.then(() => undefined);
    schemaReady.catch(() => {
      schemaReady = undefined;
    });
  }
  return schemaReady;
}

export type DonationRow = {
  reference: string;
  amountKobo: number;
  currency: string;
  email: string;
  donorName: string;
  channel: string | null;
  source: "webhook" | "callback";
  paidAt: string;
  createdAt: string;
  emailSentAt: string | null;
};

/** Inserts a verified donation. Safe to call repeatedly for the same reference. */
export async function recordDonation(d: {
  reference: string;
  amountKobo: number;
  currency: string;
  email: string;
  donorName: string;
  channel: string | null;
  source: "webhook" | "callback";
  paidAt: string;
}) {
  await ensureSchema();
  const sql = getSql();
  await sql`
    INSERT INTO donations (reference, amount_kobo, currency, email, donor_name, channel, source, paid_at)
    VALUES (${d.reference}, ${d.amountKobo}, ${d.currency}, ${d.email}, ${d.donorName}, ${d.channel}, ${d.source}, ${d.paidAt})
    ON CONFLICT (reference) DO NOTHING
  `;
}

/** Atomically claims the right to send the thank-you email. Returns false if already sent. */
export async function claimThankYouEmail(reference: string): Promise<boolean> {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    UPDATE donations SET email_sent_at = now()
    WHERE reference = ${reference} AND email_sent_at IS NULL
    RETURNING reference
  `;
  return rows.length > 0;
}

/** Releases a claim after a failed send so a later webhook retry can try again. */
export async function releaseThankYouEmail(reference: string) {
  const sql = getSql();
  await sql`UPDATE donations SET email_sent_at = NULL WHERE reference = ${reference}`;
}

export async function listDonations(limit = 500): Promise<DonationRow[]> {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    SELECT reference, amount_kobo, currency, email, donor_name, channel, source, paid_at, created_at, email_sent_at
    FROM donations
    ORDER BY paid_at DESC
    LIMIT ${limit}
  `;
  return rows.map((r) => ({
    reference: r.reference,
    amountKobo: Number(r.amount_kobo),
    currency: r.currency,
    email: r.email,
    donorName: r.donor_name,
    channel: r.channel,
    source: r.source,
    paidAt: new Date(r.paid_at).toISOString(),
    createdAt: new Date(r.created_at).toISOString(),
    emailSentAt: r.email_sent_at ? new Date(r.email_sent_at).toISOString() : null,
  }));
}
