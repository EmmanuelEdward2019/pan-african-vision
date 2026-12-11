import process from "node:process";

import { claimThankYouEmail, recordDonation, releaseThankYouEmail } from "./db.server";
import { verifyTransaction } from "./paystack.server";
import { renderThankYouEmail } from "./thank-you-email.server";

const FROM_ADDRESS = "Pan African Women Projects <donations@panafricanwomenprojects.org>";
const REPLY_TO = "info@panafricanwomenprojects.org";

export function getSiteUrl(fallbackOrigin?: string) {
  return (
    process.env.SITE_URL?.replace(/\/$/, "") ??
    fallbackOrigin ??
    "https://www.panafricanwomenprojects.org"
  );
}

type VerifiedDonation = {
  reference: string;
  amount: number;
  currency: string;
  email: string;
  name: string;
  paidAt: string;
};

/**
 * Re-verifies a transaction with Paystack, records it (idempotently) and sends
 * the thank-you email once. Used by both the webhook and the redirect callback,
 * so a donation is captured even if one of the two paths fails.
 */
export async function processDonation(
  reference: string,
  source: "webhook" | "callback",
): Promise<{ ok: true; donation: VerifiedDonation } | { ok: false; reason: string }> {
  const tx = await verifyTransaction(reference);
  if (tx.status !== "success") {
    return { ok: false, reason: `Transaction status is ${tx.status}` };
  }

  const meta = typeof tx.metadata === "object" && tx.metadata ? tx.metadata : {};
  const name =
    meta.donor_name?.trim() ||
    [tx.customer.first_name, tx.customer.last_name].filter(Boolean).join(" ");
  const paidAt = tx.paid_at ?? new Date().toISOString();

  await recordDonation({
    reference: tx.reference,
    amountKobo: tx.amount,
    currency: tx.currency,
    email: tx.customer.email,
    donorName: name,
    channel: tx.channel ?? null,
    source,
    paidAt,
  });

  const donation = {
    reference: tx.reference,
    amount: tx.amount / 100,
    currency: tx.currency,
    email: tx.customer.email,
    name,
    paidAt,
  };

  await sendThankYouOnce(donation);
  return { ok: true, donation };
}

async function sendThankYouOnce(d: VerifiedDonation) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY is not set; skipping thank-you email for", d.reference);
    return;
  }
  if (!(await claimThankYouEmail(d.reference))) return;

  const { subject, html, text } = renderThankYouEmail({
    donorName: d.name,
    amount: d.amount,
    reference: d.reference,
    paidAt: d.paidAt,
    siteUrl: getSiteUrl(),
  });

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `donation-thank-you/${d.reference}`,
      },
      body: JSON.stringify({
        from: FROM_ADDRESS,
        to: [d.email],
        reply_to: REPLY_TO,
        subject,
        html,
        text,
      }),
    });
    if (!res.ok) {
      throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
    }
  } catch (error) {
    console.error("Thank-you email failed for", d.reference, error);
    await releaseThankYouEmail(d.reference);
  }
}
