import { headers } from "next/headers";
const hits = new Map<string, number[]>();
export async function tooMany(form: string, max = 5) {
  const h = await headers();
  const key = form + (h.get("x-forwarded-for")?.split(",")[0] ?? "local");
  const recent = (hits.get(key) ?? []).filter(t => Date.now() - t < 600000);
  hits.set(key, [...recent, Date.now()]);
  return recent.length >= max;
}
