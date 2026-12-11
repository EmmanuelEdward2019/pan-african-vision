import {
  WHATSAPP_URL,
  button,
  detailsPanel,
  formatDate,
  formatNaira,
  greetingName,
  heading,
  paragraph,
  quoteBlock,
  renderLayout,
  signOff,
  whatsappInvite,
} from "./layout.server";

export type RenderedEmail = { subject: string; html: string; text: string };

const SIGN_OFF_TEXT = "With gratitude,\nPan African Women Projects\nhttps://www.panafricanwomenprojects.org";

// ─── Donor-facing ───

export function donationThankYou(d: {
  donorName: string;
  amount: number;
  reference: string;
  paidAt: string;
  siteUrl: string;
}): RenderedEmail {
  const name = greetingName(d.donorName);
  const amount = formatNaira(d.amount);
  const subject = `Thank you for your donation of ${amount}`;
  const content = [
    heading(`Thank you, ${name}!`),
    paragraph(
      "Your generous donation has been received. Because of you, more women across Africa can lead, vote, and build stronger communities.",
    ),
    detailsPanel(
      [
        ["Date", formatDate(d.paidAt)],
        ["Reference", d.reference],
      ],
      { label: "Donation amount", value: amount },
    ),
    whatsappInvite(
      "Stay close to the work you're supporting. Join our community on WhatsApp for updates, events and stories from the field.",
    ),
    signOff(),
  ].join("\n");
  return {
    subject,
    html: renderLayout({
      title: subject,
      preheader: `Your donation of ${amount} was received. Thank you for standing with women across Africa.`,
      content,
      siteUrl: d.siteUrl,
      footerNote: "Please keep this email as a record of your donation.",
    }),
    text: `Dear ${name},\n\nThank you for your generous donation of ${amount} to Pan African Women Projects.\n\nAmount: ${amount}\nDate: ${formatDate(d.paidAt)}\nReference: ${d.reference}\n\nJoin our community on WhatsApp: ${WHATSAPP_URL}\n\n${SIGN_OFF_TEXT}`,
  };
}

// ─── Visitor-facing auto-replies (never echo submitted free text) ───

export function contactAutoReply(d: { name: string; siteUrl: string }): RenderedEmail {
  const name = greetingName(d.name);
  const subject = "We've received your message";
  const content = [
    heading(`Thank you for reaching out, ${name}`),
    paragraph(
      "This is a quick note to confirm that your message has reached the Pan African Women Projects team. We read every message and will get back to you as soon as possible.",
    ),
    paragraph(
      "If your enquiry is urgent, you can also reach us directly on WhatsApp.",
    ),
    button(WHATSAPP_URL, "Chat with us on WhatsApp", "#25D366"),
    signOff(),
  ].join("\n");
  return {
    subject,
    html: renderLayout({
      title: subject,
      preheader: "Your message has reached our team. We'll be in touch soon.",
      content,
      siteUrl: d.siteUrl,
      footerNote: "You're receiving this because you contacted us through our website.",
    }),
    text: `Dear ${name},\n\nThank you for reaching out. Your message has reached the Pan African Women Projects team and we will get back to you as soon as possible.\n\nFor urgent enquiries, chat with us on WhatsApp: ${WHATSAPP_URL}\n\n${SIGN_OFF_TEXT}`,
  };
}

export function volunteerWelcome(d: { name: string; siteUrl: string }): RenderedEmail {
  const name = greetingName(d.name);
  const subject = "Welcome to the PAWP volunteer network";
  const content = [
    heading(`Welcome aboard, ${name}!`),
    paragraph(
      "Thank you for registering to volunteer with Pan African Women Projects. Volunteers are at the heart of everything we do, from voter education and election observation to community programmes across the continent.",
    ),
    paragraph("<strong>What happens next?</strong>"),
    paragraph(
      "Our team will review your registration and reach out with opportunities that match your interests and location. In the meantime, join our WhatsApp community to hear about upcoming activities first.",
    ),
    whatsappInvite("Connect with fellow volunteers and our coordinators."),
    signOff(),
  ].join("\n");
  return {
    subject,
    html: renderLayout({
      title: subject,
      preheader: "Thank you for registering to volunteer with Pan African Women Projects.",
      content,
      siteUrl: d.siteUrl,
      footerNote: "You're receiving this because you registered as a volunteer on our website.",
    }),
    text: `Dear ${name},\n\nThank you for registering to volunteer with Pan African Women Projects. Our team will review your registration and reach out with opportunities that match your interests and location.\n\nJoin our WhatsApp community: ${WHATSAPP_URL}\n\n${SIGN_OFF_TEXT}`,
  };
}

export function membershipReceived(d: { name: string; siteUrl: string }): RenderedEmail {
  const name = greetingName(d.name);
  const subject = "Your PAWP membership application has been received";
  const content = [
    heading(`Thank you, ${name}`),
    paragraph(
      "We've received your application to become an official member of Pan African Women Projects. We're delighted that you want to join a network of women and allies working for a more equitable Africa.",
    ),
    paragraph("<strong>What happens next?</strong>"),
    paragraph(
      "Our membership team will review your application and contact you with the next steps. While you wait, join our WhatsApp community to stay connected.",
    ),
    whatsappInvite("Meet other members and stay up to date."),
    signOff(),
  ].join("\n");
  return {
    subject,
    html: renderLayout({
      title: subject,
      preheader: "We've received your membership application. Our team will be in touch.",
      content,
      siteUrl: d.siteUrl,
      footerNote: "You're receiving this because you applied for membership on our website.",
    }),
    text: `Dear ${name},\n\nWe've received your application to become an official member of Pan African Women Projects. Our membership team will review it and contact you with next steps.\n\nJoin our WhatsApp community: ${WHATSAPP_URL}\n\n${SIGN_OFF_TEXT}`,
  };
}

// ─── Internal team notifications ───

function teamEmail(opts: {
  subject: string;
  title: string;
  intro: string;
  rows: [string, string][];
  message?: string;
  siteUrl: string;
}): RenderedEmail {
  const content = [
    heading(opts.title),
    paragraph(opts.intro, "center"),
    detailsPanel(opts.rows),
    opts.message ? paragraph("<strong>Message</strong>") + quoteBlock(opts.message) : "",
    button(`${opts.siteUrl}/admin`, "Open admin dashboard"),
  ].join("\n");
  const text = [
    opts.title,
    "",
    ...opts.rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    ...(opts.message ? ["", "Message:", opts.message] : []),
    "",
    `Admin dashboard: ${opts.siteUrl}/admin`,
  ].join("\n");
  return {
    subject: opts.subject,
    html: renderLayout({
      title: opts.subject,
      preheader: opts.intro,
      content,
      siteUrl: opts.siteUrl,
      footerNote: "Internal notification from the PAWP website.",
    }),
    text,
  };
}

export function donationTeamAlert(d: {
  donorName: string;
  email: string;
  amount: number;
  reference: string;
  channel: string | null;
  paidAt: string;
  siteUrl: string;
}): RenderedEmail {
  const amount = formatNaira(d.amount);
  return teamEmail({
    subject: `New donation: ${amount} from ${d.donorName || d.email}`,
    title: "New donation received",
    intro: `A donation of ${amount} has been confirmed by Paystack.`,
    rows: [
      ["Amount", amount],
      ["Donor", d.donorName],
      ["Email", d.email],
      ["Method", d.channel?.replace(/_/g, " ") ?? ""],
      ["Date", formatDate(d.paidAt, true)],
      ["Reference", d.reference],
    ],
    siteUrl: d.siteUrl,
  });
}

export function contactTeamAlert(d: {
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
  submittedAt: string;
  siteUrl: string;
}): RenderedEmail {
  return teamEmail({
    subject: `New message: ${d.subject || "Website enquiry"} (${d.name})`,
    title: "New contact form message",
    intro: "Reply to this email to respond directly to the sender.",
    rows: [
      ["Name", d.name],
      ["Email", d.email],
      ["Organization", d.organization],
      ["Subject", d.subject],
      ["Received", formatDate(d.submittedAt, true)],
    ],
    message: d.message,
    siteUrl: d.siteUrl,
  });
}

export function registrationTeamAlert(d: {
  type: "volunteer" | "member";
  name: string;
  email: string;
  phone: string;
  region: string;
  country: string;
  interests: string;
  submittedAt: string;
  siteUrl: string;
}): RenderedEmail {
  const label = d.type === "volunteer" ? "volunteer" : "membership application";
  return teamEmail({
    subject: `New ${label}: ${d.name} (${d.country})`,
    title: d.type === "volunteer" ? "New volunteer registration" : "New membership application",
    intro: "Reply to this email to respond directly to the applicant.",
    rows: [
      ["Name", d.name],
      ["Email", d.email],
      ["Phone", d.phone],
      ["Region", d.region],
      ["Country", d.country],
      ["Received", formatDate(d.submittedAt, true)],
    ],
    message: d.interests
      ? `${d.type === "volunteer" ? "Areas of interest / skills" : "Why they want to join"}:\n${d.interests}`
      : undefined,
    siteUrl: d.siteUrl,
  });
}
