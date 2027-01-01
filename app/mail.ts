import nodemailer from "nodemailer";
import { site } from "./site";
import { getSettings } from "./settings";
type File = { filename: string; content: string };
// Returns "" on success, otherwise the reason. Uses the mailbox (SMTP) if set, else Resend.
export async function notify(subject: string, replyTo: string, text: string, attachments?: File[], recipient?: string): Promise<string> {
  const { SMTP_USER: user, SMTP_PASS: pass, RESEND_API_KEY: key } = process.env;
  const to = recipient || process.env.MAIL_TO || (await getSettings()).email || site.email;
  try {
    if (user && pass) {
      const port = Number(process.env.SMTP_PORT || 465);
      const smtp = nodemailer.createTransport({ host: process.env.SMTP_HOST || "smtp.titan.email", port, secure: port === 465, auth: { user, pass }, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000 });
      await smtp.sendMail({ from: `"A-CONNEXION Website" <${user}>`, to, replyTo, subject, text, attachments: attachments?.map(a => ({ ...a, encoding: "base64" })) });
      return "";
    }
    if (!key) return fail("No email settings found. Add SMTP_USER and SMTP_PASS.");
    const r = await fetch("https://api.resend.com/emails", { method: "POST", signal: AbortSignal.timeout(10000),
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.MAIL_FROM || "Website <onboarding@resend.dev>", to: [to], reply_to: replyTo || undefined, subject, text, attachments }) });
    return r.ok ? "" : fail(`Resend ${r.status}: ${await r.text()}`);
  } catch (e) { return fail(e instanceof Error ? e.message : String(e)); }
}
function fail(reason: string) { console.error("Email failed:", reason); return reason; }
