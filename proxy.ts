import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "./app/auth";
export function proxy(req: NextRequest) {
  if (req.nextUrl.pathname !== "/admin/login" && !isAdmin(req.cookies.get("admin")?.value)) return NextResponse.redirect(new URL("/admin/login", req.url));
}
export const config = { matcher: "/admin/:path*" };
