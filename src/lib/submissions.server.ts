import { createHash } from "node:crypto";

import { countRecentSubmissions, recordSubmission, type SubmissionType } from "./db.server";
import { getSiteUrl } from "./donations.server";
import { getTeamRecipients, SENDERS, sendEmail } from "./email.server";
import {
  contactAutoReply,
  contactTeamAlert,
  membershipReceived,
  registrationTeamAlert,
  volunteerWelcome,
} from "./emails/templates.server";

// Limits for public forms, so they can't be used to flood inboxes.
const MAX_PER_IP_15_MIN = 5;
const MAX_PER_EMAIL_HOUR = 3;

export type SubmitResult = { ok: true } | { ok: false; message: string };

function hashIp(ip: string | undefined) {
  return ip ? createHash("sha256").update(`pawp:${ip}`).digest("hex") : null;
}

async function guard(ip: string | undefined, email: string) {
  const ipHash = hashIp(ip);
  const { byIp, byEmail } = await countRecentSubmissions(ipHash, email);
  const limited = byIp >= MAX_PER_IP_15_MIN || byEmail >= MAX_PER_EMAIL_HOUR;
  return { ipHash, limited };
}

const RATE_LIMITED: SubmitResult = {
  ok: false,
  message: "We've received several submissions from you recently. Please try again a little later.",
};

export async function handleContact(
  d: { name: string; email: string; organization: string; subject: string; message: string },
  ip: string | undefined,
): Promise<SubmitResult> {
  const { ipHash, limited } = await guard(ip, d.email);
  if (limited) return RATE_LIMITED;

  const { id, createdAt } = await recordSubmission({
    type: "contact",
    name: d.name,
    email: d.email,
    details: { organization: d.organization, subject: d.subject, message: d.message },
    ipHash,
  });

  const siteUrl = getSiteUrl();
  await Promise.all([
    sendEmail({
      from: SENDERS.general,
      to: [d.email],
      email: contactAutoReply({ name: d.name, siteUrl }),
      idempotencyKey: `contact-reply/${id}`,
    }),
    sendEmail({
      from: SENDERS.general,
      to: getTeamRecipients(),
      replyTo: d.email,
      email: contactTeamAlert({ ...d, submittedAt: createdAt, siteUrl }),
      idempotencyKey: `contact-team/${id}`,
    }),
  ]);
  return { ok: true };
}

export async function handleRegistration(
  d: {
    type: Extract<SubmissionType, "volunteer" | "member">;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    region: string;
    country: string;
    interests: string;
  },
  ip: string | undefined,
): Promise<SubmitResult> {
  const { ipHash, limited } = await guard(ip, d.email);
  if (limited) return RATE_LIMITED;

  const name = `${d.firstName} ${d.lastName}`.trim();
  const { id, createdAt } = await recordSubmission({
    type: d.type,
    name,
    email: d.email,
    details: { phone: d.phone, region: d.region, country: d.country, interests: d.interests },
    ipHash,
  });

  const siteUrl = getSiteUrl();
  const confirmation =
    d.type === "volunteer" ? volunteerWelcome({ name, siteUrl }) : membershipReceived({ name, siteUrl });

  await Promise.all([
    sendEmail({
      from: SENDERS.general,
      to: [d.email],
      email: confirmation,
      idempotencyKey: `${d.type}-confirm/${id}`,
    }),
    sendEmail({
      from: SENDERS.general,
      to: getTeamRecipients(),
      replyTo: d.email,
      email: registrationTeamAlert({
        type: d.type,
        name,
        email: d.email,
        phone: d.phone,
        region: d.region,
        country: d.country,
        interests: d.interests,
        submittedAt: createdAt,
        siteUrl,
      }),
      idempotencyKey: `${d.type}-team/${id}`,
    }),
  ]);
  return { ok: true };
}
