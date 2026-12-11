import process from "node:process";

import type { RenderedEmail } from "./emails/templates.server";

// Sends email through Resend's REST API using RESEND_API_KEY (set in Vercel).
// The domain panafricanwomenprojects.org is verified in Resend, so any
// address on it can be used as the sender.

export const SENDERS = {
  donations: "Pan African Women Projects <donations@panafricanwomenprojects.org>",
  general: "Pan African Women Projects <info@panafricanwomenprojects.org>",
} as const;

export const REPLY_TO_DEFAULT = "info@panafricanwomenprojects.org";

/** Where internal notifications go. Override with TEAM_NOTIFY_EMAIL (comma-separated). */
export function getTeamRecipients(): string[] {
  const raw = process.env.TEAM_NOTIFY_EMAIL ?? "info@panafricanwomenprojects.org";
  return raw.split(",").map((s) => s.trim()).filter(Boolean);
}

export async function sendEmail(opts: {
  from: string;
  to: string[];
  email: RenderedEmail;
  replyTo?: string;
  idempotencyKey?: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY is not set; skipping email:", opts.email.subject);
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        ...(opts.idempotencyKey ? { "Idempotency-Key": opts.idempotencyKey } : {}),
      },
      body: JSON.stringify({
        from: opts.from,
        to: opts.to,
        reply_to: opts.replyTo ?? REPLY_TO_DEFAULT,
        subject: opts.email.subject,
        html: opts.email.html,
        text: opts.email.text,
      }),
    });
    if (!res.ok) {
      console.error(`Resend responded ${res.status}:`, await res.text());
      return false;
    }
    return true;
  } catch (error) {
    console.error("Email send failed:", error);
    return false;
  }
}
