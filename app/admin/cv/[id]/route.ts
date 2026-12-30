import { cookies } from "next/headers";
import { query } from "../../../db";
import { isAdmin } from "../../../auth";
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isAdmin((await cookies()).get("admin")?.value)) return new Response("Unauthorized", { status: 401 });
  const [f] = await query("SELECT name, data FROM cvs WHERE application=?", Number((await params).id));
  if (!f) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(f.data, "base64"), { headers: { "Content-Type": "application/octet-stream", "Content-Disposition": `attachment; filename="${f.name}"`, "Cache-Control": "no-store" } });
}
