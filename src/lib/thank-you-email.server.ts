// Donation thank-you email (white theme, table layout + inline styles for
// broad email-client support, including Outlook and Gmail).

export const WHATSAPP_URL = "https://wa.me/2348189999299";
const WHATSAPP_DISPLAY = "+234 818 999 9299";

const NAVY = "#2A2A8C";
const GOLD = "#E8B923";
const TEXT = "#1F2937";
const MUTED = "#6B7280";
const BORDER = "#E5E7EB";

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  });
}

export function renderThankYouEmail(input: {
  donorName: string;
  amount: number;
  reference: string;
  paidAt: string;
  siteUrl: string;
}) {
  const firstName = escapeHtml(input.donorName.trim().split(/\s+/)[0] || "Friend");
  const amount = formatNaira(input.amount);
  const date = formatDate(input.paidAt);
  const reference = escapeHtml(input.reference);
  const logoUrl = `${input.siteUrl}/email/pawp-logo.png`;

  const subject = `Thank you for your donation of ${amount}`;

  const text = [
    `Dear ${firstName},`,
    "",
    `Thank you for your generous donation of ${amount} to Pan African Women Projects.`,
    "Your support helps us empower women and strengthen democratic participation across Africa.",
    "",
    `Amount: ${amount}`,
    `Date: ${date}`,
    `Reference: ${input.reference}`,
    "",
    `Join our community on WhatsApp: ${WHATSAPP_URL} (${WHATSAPP_DISPLAY})`,
    "",
    "With gratitude,",
    "Pan African Women Projects",
    input.siteUrl,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F5F6FA;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Your donation of ${amount} was received. Thank you for standing with women across Africa.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F5F6FA;">
  <tr>
    <td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background-color:#FFFFFF;border:1px solid ${BORDER};border-radius:16px;">
        <tr>
          <td style="height:6px;background-color:${GOLD};border-radius:16px 16px 0 0;font-size:0;line-height:0;">&nbsp;</td>
        </tr>
        <tr>
          <td align="center" style="padding:36px 40px 8px 40px;">
            <a href="${input.siteUrl}" style="text-decoration:none;">
              <img src="${logoUrl}" width="180" alt="Pan African Women Projects" style="display:block;width:180px;max-width:100%;height:auto;border:0;">
            </a>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 40px 0 40px;font-family:Arial,Helvetica,sans-serif;color:${TEXT};">
            <h1 style="margin:0 0 16px 0;font-size:26px;line-height:1.3;color:${NAVY};font-weight:bold;text-align:center;">Thank you, ${firstName}!</h1>
            <p style="margin:0 0 16px 0;font-size:16px;line-height:1.6;">
              Your generous donation has been received. Because of you, more women across Africa can lead, vote, and build stronger communities.
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding:8px 40px 8px 40px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#FAFAFC;border:1px solid ${BORDER};border-radius:12px;">
              <tr>
                <td align="center" style="padding:24px 20px 8px 20px;font-family:Arial,Helvetica,sans-serif;">
                  <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:${MUTED};">Donation amount</div>
                  <div style="font-size:34px;font-weight:bold;color:${NAVY};margin-top:6px;">${amount}</div>
                </td>
              </tr>
              <tr>
                <td style="padding:8px 24px 20px 24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:${TEXT};">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td style="padding:8px 0;border-top:1px solid ${BORDER};color:${MUTED};">Date</td>
                      <td align="right" style="padding:8px 0;border-top:1px solid ${BORDER};">${date}</td>
                    </tr>
                    <tr>
                      <td style="padding:8px 0;border-top:1px solid ${BORDER};color:${MUTED};">Reference</td>
                      <td align="right" style="padding:8px 0;border-top:1px solid ${BORDER};font-family:'Courier New',monospace;">${reference}</td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 40px 8px 40px;font-family:Arial,Helvetica,sans-serif;color:${TEXT};text-align:center;">
            <p style="margin:0 0 20px 0;font-size:16px;line-height:1.6;">
              Stay close to the work you're supporting. Join our community on WhatsApp for updates, events and stories from the field.
            </p>
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
              <tr>
                <td align="center" bgcolor="#25D366" style="border-radius:999px;">
                  <a href="${WHATSAPP_URL}" target="_blank" style="display:inline-block;padding:15px 34px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:#FFFFFF;text-decoration:none;border-radius:999px;">Join us on WhatsApp</a>
                </td>
              </tr>
            </table>
            <p style="margin:12px 0 0 0;font-size:13px;color:${MUTED};">${WHATSAPP_DISPLAY}</p>
          </td>
        </tr>
        <tr>
          <td style="padding:32px 40px 36px 40px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:${TEXT};">
            With gratitude,<br>
            <strong style="color:${NAVY};">Pan African Women Projects</strong>
          </td>
        </tr>
        <tr>
          <td style="padding:20px 40px;border-top:1px solid ${BORDER};font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${MUTED};text-align:center;">
            Please keep this email as a record of your donation.<br>
            <a href="${input.siteUrl}" style="color:${NAVY};text-decoration:none;">panafricanwomenprojects.org</a> &nbsp;·&nbsp;
            <a href="mailto:info@panafricanwomenprojects.org" style="color:${NAVY};text-decoration:none;">info@panafricanwomenprojects.org</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

  return { subject, html, text };
}
