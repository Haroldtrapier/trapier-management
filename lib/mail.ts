import nodemailer from "nodemailer";
import { SITE } from "./site";

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Sends a notification email to the site inbox. Returns false (and logs) when mail isn't configured. */
export async function notify(subject: string, fields: Record<string, unknown>, replyTo?: string): Promise<boolean> {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.CONTACT_EMAIL_TO || SITE.email;

  if (!user || !pass) {
    console.log(`[lead] ${subject}`, { ...fields, timestamp: new Date().toISOString() });
    return false;
  }

  const rows = Object.entries(fields)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;font-weight:600;vertical-align:top">${escapeHtml(k)}</td><td style="padding:4px 0">${escapeHtml(v || "Not provided").replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
  await transporter.sendMail({
    from: `"${SITE.shortName} Website" <${user}>`,
    to,
    replyTo,
    subject,
    html: `<h2>${escapeHtml(subject)}</h2><table>${rows}</table><hr><p><small>Submitted ${new Date().toISOString()}</small></p>`,
  });
  return true;
}

/** Optional: forward leads to an n8n / CRM webhook. */
export async function forwardToWebhook(payload: Record<string, unknown>) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return;
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (!res.ok) console.error(`Lead webhook returned ${res.status} ${res.statusText}`);
  } catch (err) {
    console.error("Lead webhook failed:", err);
  }
}
