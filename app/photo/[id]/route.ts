import { query } from "../../db";
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const [p] = await query("SELECT type, data FROM photos WHERE id=?", Number((await params).id));
  if (!p) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(p.data, "base64"), { headers: { "Content-Type": String(p.type), "X-Content-Type-Options": "nosniff", "Cache-Control": "public, max-age=3600" } });
}
