import { site } from "./site";
export async function notify(subject: string, replyTo: string, text: string, attachments?: { filename: string; content: string }[]) {
  const key = process.env.RESEND_API_KEY;
  if (!key) { console.error("Email not sent: RESEND_API_KEY missing"); return; }
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", signal: AbortSignal.timeout(10000),
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.MAIL_FROM || "Website <onboarding@resend.dev>", to: [site.email], reply_to: replyTo, subject, text, attachments }) });
    if (!r.ok) console.error("Email failed", r.status, await r.text());
  } catch (e) { console.error("Email failed", e); }
}
