import { liveUrl, site } from "@/content/site";

// Subscribers always get links to the real site, even from a staging copy. Only the logo file loads from this copy.
const guides = `${liveUrl}/insights`;
const subject = `Thank you for subscribing to ${site.name}`;
const about =
  "We are financial advisors in Kathmandu. Once a month, we'll send you short notes on tax deadlines, compliance changes and growing a business in Nepal.";
const why =
  "You received this email because this address was used to subscribe on our website. If that wasn't you, or you'd like to stop, reply with \"Unsubscribe\" and we'll remove you.";

const text = `Hello,

Thank you for subscribing to ${site.name}.

${about}

In the meantime, you can read our guides here:
${guides}

Have a question about your business? Just reply to this email or call us on ${site.phone}.

Warm regards,
The ${site.name} team
${site.address}
${liveUrl}

${why}
`;

// Email apps ignore stylesheets and modern layout, so this is tables and inline styles in the site's colours.
const font = "font-family:Inter,'Segoe UI',Helvetica,Arial,sans-serif";
const p = `margin:0 0 18px;${font};font-size:16px;line-height:1.6;color:#414651`;
const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"><title>${subject}</title></head>
<body style="margin:0;padding:0;background:#e6f1fc">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#e6f1fc"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:600px;background:#ffffff">
  <tr><td style="padding:22px 32px">
    <a href="${liveUrl}" style="text-decoration:none;color:#1f2655"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
      <td style="padding-right:10px"><img src="${site.url}/email-logo.png" width="36" alt="" style="display:block;border:0;width:36px;height:auto"></td>
      <td style="${font};font-size:16px;font-weight:800;letter-spacing:0.04em;color:#1f2655">SAFARI ADVISOR</td>
    </tr></table></a>
  </td></tr>
  <tr><td bgcolor="#1f2655" style="background:#1f2655;padding:40px 32px;border-top:4px solid #2f6fdb">
    <h1 style="margin:0;${font};font-size:28px;line-height:1.25;font-weight:700;color:#ffffff">Thank you for <span style="color:#5b9bf0">subscribing</span></h1>
  </td></tr>
  <tr><td style="padding:36px 32px 18px">
    <p style="${p}">Hello,</p>
    <p style="${p}">Thank you for subscribing to ${site.name}.</p>
    <p style="${p}">${about}</p>
    <p style="${p}">In the meantime, have a look at our guides.</p>
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 28px"><tr><td bgcolor="#2f6fdb" style="background:#2f6fdb;border-radius:2px">
      <a href="${guides}" style="display:inline-block;padding:14px 28px;${font};font-size:15px;font-weight:500;color:#ffffff;text-decoration:none">Read our guides</a>
    </td></tr></table>
    <p style="${p}">Have a question about your business? Just reply to this email or call us on <a href="tel:${site.phone.replace(/\s/g, "")}" style="color:#1f56b8;white-space:nowrap">${site.phone}</a>.</p>
    <p style="${p}">Warm regards,<br><strong style="color:#1f2655">The ${site.name} team</strong></p>
  </td></tr>
  <tr><td bgcolor="#1f2655" style="background:#1f2655;padding:26px 32px;${font};font-size:13px;line-height:1.7;color:#c9d6f5">
    ${site.address}<br>
    <a href="${liveUrl}" style="color:#ffffff">${new URL(liveUrl).hostname}</a> &nbsp;·&nbsp; <a href="${site.facebook}" style="color:#ffffff">Facebook</a> &nbsp;·&nbsp; <a href="${site.instagram}" style="color:#ffffff">Instagram</a>
  </td></tr>
</table>
<p style="max-width:536px;margin:20px auto 0;${font};font-size:12px;line-height:1.6;color:#5f6472">${why}</p>
</td></tr></table>
</body>
</html>`;

export const welcomeEmail = { subject, text, html };
