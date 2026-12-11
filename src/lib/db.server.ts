import process from "node:process";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

// Server-only Neon Postgres access. DATABASE_URL is provisioned by the Neon
// integration on Vercel (and pulled into .env.local for local dev).

let sqlClient: NeonQueryFunction<false, false> | undefined;
let schemaReady: Promise<void> | undefined;

export function getSql() {
  if (!sqlClient) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    sqlClient = neon(url);
  }
  return sqlClient;
}

export async function ensureSchema() {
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
    `
      .then(
        () => sql`
          CREATE TABLE IF NOT EXISTS submissions (
            id          BIGSERIAL PRIMARY KEY,
            type        TEXT NOT NULL,
            name        TEXT NOT NULL,
            email       TEXT NOT NULL,
            details     JSONB NOT NULL DEFAULT '{}'::jsonb,
            ip_hash     TEXT,
            created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
          )
        `,
      )
      .then(
        () => sql`CREATE INDEX IF NOT EXISTS submissions_ip_recent ON submissions (ip_hash, created_at)`,
      )
      .then(() => sql`ALTER TABLE submissions ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'new'`)
      .then(
        () => sql`
          CREATE TABLE IF NOT EXISTS posts (
            id                  BIGSERIAL PRIMARY KEY,
            slug                TEXT NOT NULL UNIQUE,
            title               TEXT NOT NULL,
            content_html        TEXT NOT NULL DEFAULT '',
            excerpt             TEXT NOT NULL DEFAULT '',
            featured_image      TEXT NOT NULL DEFAULT '',
            featured_image_alt  TEXT NOT NULL DEFAULT '',
            category            TEXT NOT NULL DEFAULT '',
            tags                TEXT[] NOT NULL DEFAULT '{}',
            status              TEXT NOT NULL DEFAULT 'draft',
            seo_title           TEXT NOT NULL DEFAULT '',
            meta_description    TEXT NOT NULL DEFAULT '',
            focus_keyword       TEXT NOT NULL DEFAULT '',
            author              TEXT NOT NULL DEFAULT '',
            published_at        TIMESTAMPTZ,
            created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
            updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
          )
        `,
      )
      .then(() => sql`CREATE INDEX IF NOT EXISTS posts_published ON posts (status, published_at DESC)`)
      .then(
        () => sql`
          CREATE TABLE IF NOT EXISTS media (
            id            BIGSERIAL PRIMARY KEY,
            url           TEXT NOT NULL,
            pathname      TEXT NOT NULL,
            filename      TEXT NOT NULL DEFAULT '',
            content_type  TEXT NOT NULL DEFAULT '',
            size          INTEGER NOT NULL DEFAULT 0,
            width         INTEGER,
            height        INTEGER,
            alt           TEXT NOT NULL DEFAULT '',
            created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
          )
        `,
      )
      .then(
        () => sql`
          CREATE TABLE IF NOT EXISTS events (
            id               BIGSERIAL PRIMARY KEY,
            slug             TEXT NOT NULL UNIQUE,
            title            TEXT NOT NULL,
            theme            TEXT NOT NULL DEFAULT '',
            summary          TEXT NOT NULL DEFAULT '',
            content_html     TEXT NOT NULL DEFAULT '',
            location         TEXT NOT NULL DEFAULT '',
            starts_at        TIMESTAMPTZ NOT NULL,
            ends_at          TIMESTAMPTZ,
            cover_image      TEXT NOT NULL DEFAULT '',
            cover_image_alt  TEXT NOT NULL DEFAULT '',
            gallery          JSONB NOT NULL DEFAULT '[]'::jsonb,
            registration_url TEXT NOT NULL DEFAULT '',
            featured         BOOLEAN NOT NULL DEFAULT false,
            status           TEXT NOT NULL DEFAULT 'draft',
            created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
            updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
          )
        `,
      )
      .then(() => sql`CREATE INDEX IF NOT EXISTS events_published ON events (status, starts_at)`)
      // Extra event fields: shown date, a highlighted photo set (e.g. awardees) and a downloadable file.
      .then(
        () => sql`
          ALTER TABLE events
            ADD COLUMN IF NOT EXISTS date_label TEXT NOT NULL DEFAULT '',
            ADD COLUMN IF NOT EXISTS highlights_title TEXT NOT NULL DEFAULT '',
            ADD COLUMN IF NOT EXISTS highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
            ADD COLUMN IF NOT EXISTS attachment_url TEXT NOT NULL DEFAULT '',
            ADD COLUMN IF NOT EXISTS attachment_label TEXT NOT NULL DEFAULT ''
        `,
      )
      .then(
        () => sql`
          CREATE TABLE IF NOT EXISTS site_content (
            key         TEXT PRIMARY KEY,
            data        JSONB NOT NULL,
            updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
          )
        `,
      )
      .then(() => undefined);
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

// ─── Form submissions (contact, volunteer, membership) ───

export type SubmissionType = "contact" | "volunteer" | "member";

export type SubmissionRow = {
  id: string;
  type: SubmissionType;
  name: string;
  email: string;
  date: string;
  details: Record<string, string>;
  status: "new" | "handled";
};

/** Recent submissions from the same IP or to the same email, for rate limiting. */
export async function countRecentSubmissions(ipHash: string | null, email: string) {
  await ensureSchema();
  const sql = getSql();
  const [row] = await sql`
    SELECT
      count(*) FILTER (WHERE ip_hash = ${ipHash} AND created_at > now() - interval '15 minutes') AS by_ip,
      count(*) FILTER (WHERE lower(email) = lower(${email}) AND created_at > now() - interval '1 hour') AS by_email
    FROM submissions
    WHERE created_at > now() - interval '1 hour'
  `;
  return { byIp: Number(row?.by_ip ?? 0), byEmail: Number(row?.by_email ?? 0) };
}

export async function recordSubmission(s: {
  type: SubmissionType;
  name: string;
  email: string;
  details: Record<string, string>;
  ipHash: string | null;
}): Promise<{ id: string; createdAt: string }> {
  await ensureSchema();
  const sql = getSql();
  const [row] = await sql`
    INSERT INTO submissions (type, name, email, details, ip_hash)
    VALUES (${s.type}, ${s.name}, ${s.email}, ${JSON.stringify(s.details)}::jsonb, ${s.ipHash})
    RETURNING id, created_at
  `;
  return { id: String(row.id), createdAt: new Date(row.created_at).toISOString() };
}

export async function listSubmissions(limit = 1000): Promise<SubmissionRow[]> {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    SELECT id, type, name, email, details, status, created_at
    FROM submissions
    ORDER BY created_at DESC
    LIMIT ${limit}
  `;
  return rows.map((r) => ({
    id: String(r.id),
    type: r.type,
    name: r.name,
    email: r.email,
    date: new Date(r.created_at).toISOString(),
    details: r.details ?? {},
    status: r.status === "handled" ? "handled" : "new",
  }));
}

export async function setSubmissionStatus(id: string, status: "new" | "handled") {
  await ensureSchema();
  const sql = getSql();
  await sql`UPDATE submissions SET status = ${status} WHERE id = ${id}`;
}
