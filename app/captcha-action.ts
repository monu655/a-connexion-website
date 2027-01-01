"use server";
import { createHmac, randomInt } from "node:crypto";
const sign = (v: string) => createHmac("sha256", process.env.ADMIN_PASSWORD || "dev").update("captcha|" + v).digest("hex");
const used = new Set<string>();
export async function challenge() {
  const a = randomInt(1, 10), b = randomInt(1, 10), exp = Date.now() + 1800000, n = randomInt(1e9);
  return { q: `${a} + ${b}`, token: `${exp}.${n}.${sign(`${exp}.${n}.${a + b}`)}` };
}
export async function human(d: FormData) {
  const token = String(d.get("captchaToken")), [exp, n, sig] = token.split(".");
  if (!sig || Number(exp) < Date.now() || used.has(token) || sig !== sign(`${exp}.${n}.${String(d.get("captcha")).trim()}`)) return false;
  used.add(token); return true;
}
