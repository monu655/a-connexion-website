"use server";
import { createHmac, randomInt } from "node:crypto";
const sign = (v: string) => createHmac("sha256", process.env.ADMIN_PASSWORD || "dev").update("form|" + v).digest("hex");
const used = new Set<string>();
export async function challenge() {
  const t = Date.now(), n = randomInt(1e9);
  return `${t}.${n}.${sign(`${t}.${n}`)}`;
}
// Invisible spam check: hidden field left empty, and form not sent within 3 seconds of loading.
export async function human(d: FormData) {
  const token = String(d.get("formToken")), [t, n, sig] = token.split("."), age = Date.now() - Number(t);
  if (d.get("company_site") || !sig || sig !== sign(`${t}.${n}`) || age < 3000 || age > 86400000 || used.has(token)) return false;
  used.add(token); return true;
}
