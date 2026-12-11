import process from "node:process";

import { claimThankYouEmail, recordDonation, releaseThankYouEmail } from "./db.server";
import { verifyTransaction } from "./paystack.server";
import { getTeamRecipients, SENDERS, sendEmail } from "./email.server";
import { donationTeamAlert, donationThankYou } from "./emails/templates.server";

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
  channel: string | null;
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
    channel: tx.channel ?? null,
  };

  await sendThankYouOnce(donation);
  return { ok: true, donation };
}

async function sendThankYouOnce(d: VerifiedDonation) {
  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY is not set; skipping donation emails for", d.reference);
    return;
  }
  if (!(await claimThankYouEmail(d.reference))) return;

  const siteUrl = getSiteUrl();
  const sent = await sendEmail({
    from: SENDERS.donations,
    to: [d.email],
    email: donationThankYou({
      donorName: d.name,
      amount: d.amount,
      reference: d.reference,
      paidAt: d.paidAt,
      siteUrl,
    }),
    idempotencyKey: `donation-thank-you/${d.reference}`,
  });
  if (!sent) {
    // Let a later webhook retry try again.
    await releaseThankYouEmail(d.reference);
    return;
  }

  // Team alert is best-effort and only sent alongside the first thank-you.
  await sendEmail({
    from: SENDERS.donations,
    to: getTeamRecipients(),
    replyTo: d.email,
    email: donationTeamAlert({
      donorName: d.name,
      email: d.email,
      amount: d.amount,
      reference: d.reference,
      channel: d.channel,
      paidAt: d.paidAt,
      siteUrl,
    }),
    idempotencyKey: `donation-team-alert/${d.reference}`,
  });
}
