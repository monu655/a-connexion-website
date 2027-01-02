import { query } from "./db";
export const settingFields = [["phone","Phone number"],["whatsapp","WhatsApp number (with 91, digits only)"],["email","Contact email"],["city","Short address (top bar)"],["heroText","Home page description"]];
let cache: { at: number; data: Record<string, string> } | undefined;
export const clearSettings = () => { cache = undefined; };
export async function getSettings(): Promise<Record<string, string>> {
  if (cache && Date.now() - cache.at < 60000) return cache.data;
  try {
    const data = Object.fromEntries((await query("SELECT key, value FROM settings WHERE value<>''")).map(r => [r.key, r.value]));
    cache = { at: Date.now(), data };
    return data;
  } catch { return cache?.data ?? {}; }
}
