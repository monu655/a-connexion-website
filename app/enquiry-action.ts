"use server";
import { notify } from "./mail";
import { human } from "./captcha-action";
import { query } from "./db";
import { tooMany } from "./limit";
import { services } from "./data";
import { site } from "./site";
export type Result = { ok?: boolean; error?: string; values?: Record<string, string> } | null;
export async function sendEnquiry(_: Result, d: FormData): Promise<Result> {
  if (d.get("website")) return { ok: true };
  const keys = ["type","service","name","company","email","phone","country","message"];
  const values = Object.fromEntries(keys.map(k => [k, String(d.get(k) ?? "").trim().slice(0, 2000)]));
  const bad = !values.name ? "Please enter your name."
    : !/^\S+@\S+\.\S+$/.test(values.email) ? "Please enter a valid email address."
    : !/^\+?[\d\s().-]{7,20}$/.test(values.phone) ? "Please enter a valid phone number (digits only, at least 7)."
    : !values.country ? "Please enter your country."
    : ![...services.map(s => s.title), "General Enquiry"].includes(values.service) ? "Please select a service."
    : !values.message ? "Please write your message." : "";
  if (bad) return { error: bad, values };
  if (!(await human(d))) return { error: "Wrong answer to the security question.", values };
  for (const [k, label] of [["size","Team or project size"],["time","Preferred contact time"]]) {
    const x = String(d.get(k) ?? "").trim().slice(0, 80);
    if (x) values.message += `\n${label}: ${x}`;
  }
  if (await tooMany("enquiry", 10)) return { error: "Too many submissions. Please try again later.", values };
  await query(`INSERT INTO enquiries(${keys}) VALUES(${keys.map(() => "?")})`, ...keys.map(k => values[k]));
  await notify(`New ${values.type}: ${values.service}`, values.email, keys.map(k => `${k}: ${values[k]}`).join("\n"));
  return { ok: true };
}

export async function sendChat(_: Result, d: FormData): Promise<Result> {
  if (d.get("website")) return { ok: true };
  const [name, email, message, phone] = ["name","email","message","phone"].map(k => String(d.get(k) ?? "").trim().slice(0, 1000));
  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) return { error: "Please enter your name, a valid email and a message.", values: { name, email, message } };
  if (!(await human(d))) return { error: "Wrong answer to the security question.", values: { name, email, message } };
  if (await tooMany("chat")) return { error: "Too many messages. Please try again later.", values: { name, email, message } };
  await query("INSERT INTO enquiries(type,service,name,company,email,phone,country,message) VALUES('Chat message','General',?,'',?,?,'',?)", name, email, phone, message);
  await notify("New chat message", email, `${name}\n${email}\n${phone}\n${message}`);
  return { ok: true };
}
