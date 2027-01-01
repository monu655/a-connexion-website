import { query } from "./db";
export const settingFields = [["phone","Phone number"],["whatsapp","WhatsApp number (with 91, digits only)"],["email","Contact email"],["city","Short address (top bar)"],["heroText","Home page description"]];
export async function getSettings(): Promise<Record<string, string>> {
  try { return Object.fromEntries((await query("SELECT key, value FROM settings WHERE value<>''")).map(r => [r.key, r.value])); }
  catch { return {}; }
}
