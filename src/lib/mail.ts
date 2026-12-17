import nodemailer from "nodemailer";
import { after } from "next/server";
import { isLive, serviceLabels, site } from "@/content/site";
import { welcomeEmail } from "./welcome-email";

type Mail = { to: string; fromName: string; subject: string; text: string; html?: string; replyTo?: string };

// Runs after the visitor gets their answer, and a mail problem is only logged: what they sent is already saved,
// so nothing is lost and the visitor never sees an error.
function send({ to, fromName, subject, text, html, replyTo }: Mail) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  if (!host || !user || !pass) return console.warn("email skipped: SMTP_HOST, SMTP_USER or SMTP_PASSWORD is not set");

  after(async () => {
    try {
      await nodemailer
        .createTransport({ host, port: 465, secure: true, auth: { user, pass }, connectionTimeout: 10_000, socketTimeout: 20_000 })
        .sendMail({
          from: { name: fromName, address: user },
          to,
          replyTo: replyTo || undefined,
          subject,
          text,
          html,
        });
    } catch (error) {
      console.error("email failed", error);
    }
  });
}

type Alert = { subject: string; fields: Record<string, string | null | undefined>; adminPath: string; replyTo?: string };

// Tells the office (site.email) about something a visitor sent.
export function notify({ subject, fields, adminPath, replyTo }: Alert) {
  const lines = Object.entries(fields).filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
  lines.push("", `Open in admin: ${site.url}${adminPath}`);
  send({ to: site.email, fromName: `${site.name} website`, subject: `${isLive ? "" : "[Test site] "}${subject}`, text: lines.join("\n"), replyTo });
}

// Replies arrive at the sending mailbox. "Unsubscribe" replies are removed by hand under Admin > Subscribers.
export function welcomeSubscriber(to: string) {
  send({ to, fromName: site.name, ...welcomeEmail });
}

// "tax-advisory, ipo" -> "Tax Advisory, IPO Readiness"
export const serviceNames = (value: string) => value.split(", ").map((s) => serviceLabels[s] ?? s).join(", ");
