import { cookies } from "next/headers";
import { query } from "../../db";
import { isAdmin } from "../../auth";
export async function GET(req: Request) {
  if (!isAdmin((await cookies()).get("admin")?.value)) return new Response("Unauthorized", { status: 401 });
  const t = new URL(req.url).searchParams.get("type") ?? "";
  if (!["jobs","applications","enquiries"].includes(t)) return new Response("Not found", { status: 404 });
  const rows = await query(`SELECT * FROM ${t} ORDER BY id`);
  const cell = (v: unknown) => { const s = String(v ?? ""); return `"${(/^[=+\-@\t\r]/.test(s) ? "'" + s : s).replace(/"/g, '""')}"`; };
  const csv = rows.length ? [Object.keys(rows[0]).map(cell), ...rows.map(r => Object.values(r).map(cell))].map(r => r.join(",")).join("\r\n") : "No data";
  return new Response("\uFEFF" + csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${t}.csv"`, "Cache-Control": "no-store" } });
}
