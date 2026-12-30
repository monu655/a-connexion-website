"use server";
import { query } from "./db";
import { tooMany } from "./limit";
import { services } from "./data";
import { site } from "./site";
export type Result = { ok?: boolean; error?: string; values?: Record<string, string> } | null;
export async function sendEnquiry(_: Result, d: FormData): Promise<Result> {
  if (d.get("website")) return { ok: true };
  const keys = ["type","service","name","company","email","phone","country","message"];
  const values = Object.fromEntries(keys.map(k => [k, String(d.get(k) ?? "").trim().slice(0, 2000)]));
  if (["name","email","phone","country","message"].some(k => !values[k]) || !/^\S+@\S+\.\S+$/.test(values.email) || !/^[+\d][\d\s()-]{6,19}$/.test(values.phone) || ![...services.map(s => s.title), "General Enquiry"].includes(values.service))
    return { error: "Please check all fields, including email and phone number.", values };
  if (await tooMany("enquiry")) return { error: "Too many submissions. Please try again later.", values };
  await query(`INSERT INTO enquiries(${keys}) VALUES(${keys.map(() => "?")})`, ...keys.map(k => values[k]));
  await notify(`New ${values.type}: ${values.service}`, values.email, keys.map(k => `${k}: ${values[k]}`).join("\n"));
  return { ok: true };
}

export async function sendChat(_: Result, d: FormData): Promise<Result> {
  if (d.get("website")) return { ok: true };
  const [name, email, message] = ["name","email","message"].map(k => String(d.get(k) ?? "").trim().slice(0, 1000));
  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) return { error: "Please enter your name, a valid email and a message.", values: { name, email, message } };
  if (await tooMany("chat")) return { error: "Too many messages. Please try again later.", values: { name, email, message } };
  await query("INSERT INTO enquiries(type,service,name,company,email,phone,country,message) VALUES('Chat message','General',?,'',?,'','',?)", name, email, message);
  await notify("New chat message", email, `${name}\n${email}\n${message}`);
  return { ok: true };
}
async function notify(subject: string, replyTo: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "Website <onboarding@resend.dev>", to: [site.email], reply_to: replyTo, subject, text }) });
    if (!r.ok) console.error("Email failed", r.status);
  } catch (e) { console.error("Email failed", e); }
}
