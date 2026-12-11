// Shared building blocks for PAWP emails: white theme, logo header, table
// layout and inline styles so they render well in Gmail, Outlook and Apple Mail.

export const BRAND = {
  navy: "#2A2A8C",
  gold: "#E8B923",
  text: "#1F2937",
  muted: "#6B7280",
  border: "#E5E7EB",
  soft: "#FAFAFC",
  whatsapp: "#25D366",
};

export const WHATSAPP_URL = "https://wa.me/2348189999299";
export const WHATSAPP_DISPLAY = "+234 818 999 9299";
export const INFO_EMAIL = "info@panafricanwomenprojects.org";

const FONT = "Arial,Helvetica,sans-serif";

export function escapeHtml(s: string) {
  return s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

/** First word of a name, capped, for greetings ("Dear Amaka"). */
export function greetingName(name: string, fallback = "Friend") {
  const first = name.trim().split(/\s+/)[0] ?? "";
  return escapeHtml(first.slice(0, 40) || fallback);
}

export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;
}

export function formatDate(iso: string, withTime = false) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
    timeZone: "Africa/Lagos",
  });
}

export function heading(text: string) {
  return `<h1 style="margin:0 0 16px 0;font-family:${FONT};font-size:26px;line-height:1.3;color:${BRAND.navy};font-weight:bold;text-align:center;">${text}</h1>`;
}

export function paragraph(html: string, align: "left" | "center" = "left") {
  return `<p style="margin:0 0 16px 0;font-family:${FONT};font-size:16px;line-height:1.6;color:${BRAND.text};text-align:${align};">${html}</p>`;
}

export function button(href: string, label: string, color = BRAND.navy) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:8px auto;">
  <tr>
    <td align="center" bgcolor="${color}" style="border-radius:999px;">
      <a href="${href}" target="_blank" style="display:inline-block;padding:15px 34px;font-family:${FONT};font-size:16px;font-weight:bold;color:#FFFFFF;text-decoration:none;border-radius:999px;">${label}</a>
    </td>
  </tr>
</table>`;
}

/** Light panel with label/value rows. Values are escaped here. */
export function detailsPanel(rows: [label: string, value: string][], highlight?: { label: string; value: string }) {
  const top = highlight
    ? `<tr><td align="center" colspan="2" style="padding:24px 20px 8px 20px;font-family:${FONT};">
        <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:${BRAND.muted};">${escapeHtml(highlight.label)}</div>
        <div style="font-size:34px;font-weight:bold;color:${BRAND.navy};margin-top:6px;">${escapeHtml(highlight.value)}</div>
      </td></tr>`
    : "";
  const body = rows
    .filter(([, v]) => v.trim() !== "")
    .map(
      ([label, value], i) => `<tr>
        <td valign="top" style="padding:10px 0;${i || highlight ? `border-top:1px solid ${BRAND.border};` : ""}color:${BRAND.muted};width:38%;">${escapeHtml(label)}</td>
        <td valign="top" align="right" style="padding:10px 0;${i || highlight ? `border-top:1px solid ${BRAND.border};` : ""}color:${BRAND.text};word-break:break-word;">${escapeHtml(value).replace(/\n/g, "<br>")}</td>
      </tr>`,
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${BRAND.soft};border:1px solid ${BRAND.border};border-radius:12px;margin:8px 0 16px 0;">
  ${top}
  <tr><td colspan="2" style="padding:${highlight ? "8px" : "14px"} 24px 14px 24px;font-family:${FONT};font-size:14px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${body}</table>
  </td></tr>
</table>`;
}

/** Block of free text (e.g. a contact message) for internal emails. */
export function quoteBlock(text: string) {
  return `<div style="margin:8px 0 16px 0;padding:16px 20px;border-left:4px solid ${BRAND.gold};background-color:${BRAND.soft};font-family:${FONT};font-size:15px;line-height:1.6;color:${BRAND.text};white-space:pre-wrap;word-break:break-word;">${escapeHtml(text)}</div>`;
}

export function whatsappInvite(intro: string) {
  return `${paragraph(intro, "center")}
${button(WHATSAPP_URL, "Join us on WhatsApp", BRAND.whatsapp)}
<p style="margin:12px 0 0 0;font-family:${FONT};font-size:13px;color:${BRAND.muted};text-align:center;">${WHATSAPP_DISPLAY}</p>`;
}

export function signOff() {
  return `<p style="margin:24px 0 0 0;font-family:${FONT};font-size:16px;line-height:1.6;color:${BRAND.text};">With gratitude,<br><strong style="color:${BRAND.navy};">Pan African Women Projects</strong></p>`;
}

export function renderLayout(opts: {
  title: string;
  preheader: string;
  content: string;
  siteUrl: string;
  footerNote?: string;
}) {
  const logoUrl = `${opts.siteUrl}/email/pawp-logo.png`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light">
<title>${escapeHtml(opts.title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F5F6FA;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(opts.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F5F6FA;">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background-color:#FFFFFF;border:1px solid ${BRAND.border};border-radius:16px;">
        <tr>
          <td style="height:6px;background-color:${BRAND.gold};border-radius:16px 16px 0 0;font-size:0;line-height:0;">&nbsp;</td>
        </tr>
        <tr>
          <td align="center" style="padding:36px 40px 8px 40px;">
            <a href="${opts.siteUrl}" style="text-decoration:none;">
              <img src="${logoUrl}" width="180" alt="Pan African Women Projects" style="display:block;width:180px;max-width:100%;height:auto;border:0;">
            </a>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 40px 36px 40px;">
${opts.content}
          </td>
        </tr>
        <tr>
          <td style="padding:20px 40px;border-top:1px solid ${BRAND.border};font-family:${FONT};font-size:12px;line-height:1.6;color:${BRAND.muted};text-align:center;">
            ${opts.footerNote ? `${opts.footerNote}<br>` : ""}
            <a href="${opts.siteUrl}" style="color:${BRAND.navy};text-decoration:none;">panafricanwomenprojects.org</a> &nbsp;·&nbsp;
            <a href="mailto:${INFO_EMAIL}" style="color:${BRAND.navy};text-decoration:none;">${INFO_EMAIL}</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}
