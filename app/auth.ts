import { createHmac, timingSafeEqual } from "node:crypto";
const sign = (exp: string) => createHmac("sha256", process.env.ADMIN_PASSWORD!).update("admin|" + exp).digest("hex");
export const makeToken = () => { const exp = String(Date.now() + 8 * 3600e3); return `${exp}.${sign(exp)}`; };
export function isAdmin(token?: string) {
  const [exp, sig] = (token ?? "").split(".");
  if (!process.env.ADMIN_PASSWORD || !sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(exp));
  return a.length === b.length && timingSafeEqual(a, b);
}
