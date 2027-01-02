"use server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { query } from "../db";
import { isAdmin, makeToken } from "../auth";
import { fields } from "./fields";
import { settingFields, clearSettings } from "../settings";
import { notify } from "../mail";
async function guard() { if (!isAdmin((await cookies()).get("admin")?.value)) throw new Error("Unauthorized"); }
let fails = 0, until = 0;
export async function login(d: FormData) {
  const p = process.env.ADMIN_PASSWORD;
  if (Date.now() < until) redirect("/admin/login?e=wait");
  if (!p || d.get("username") !== "admin" || d.get("password") !== p) {
    if (++fails >= 5) { fails = 0; until = Date.now() + 60000; }
    redirect("/admin/login?e=1");
  }
  fails = 0;
  (await cookies()).set("admin", makeToken(), { httpOnly: true, sameSite: "strict", secure: process.env.COOKIE_SECURE === "true", path: "/", maxAge: 8 * 3600 });
  redirect("/admin");
}
export async function logout() { (await cookies()).delete("admin"); redirect("/admin/login"); }
export async function saveJob(d: FormData) {
  await guard();
  const cols = [...fields.map(f => f[0]), "category", "type", "status", "hot"];
  const vals = cols.map(c => c === "hot" ? (d.get(c) ? 1 : 0) : String(d.get(c) ?? "").trim());
  const id = Number(d.get("id"));
  if (!String(d.get("title") ?? "").trim()) redirect("/admin?tab=add");
  if (id) await query(`UPDATE jobs SET ${cols.map(c => c + "=?")} WHERE id=?`, ...vals, id);
  else await query(`INSERT INTO jobs(${cols}) VALUES(${cols.map(() => "?")})`, ...vals);
  revalidatePath("/careers"); redirect("/admin");
}
export async function deleteJob(d: FormData) { await guard(); await query("DELETE FROM jobs WHERE id=?", Number(d.get("id"))); revalidatePath("/admin"); }
export async function setStatus(d: FormData) { await guard(); if (!["New","Shortlisted","Rejected"].includes(String(d.get("status")))) return; await query("UPDATE applications SET status=? WHERE id=?", String(d.get("status")), Number(d.get("id"))); revalidatePath("/admin"); }
export async function testEmail() {
  await guard();
  const reason = await notify("Website test email", "noreply@aconnexion.org", "This is a test from the admin panel.", [{ filename: "test.txt", content: btoa("test") }]);
  redirect("/admin?mail=" + encodeURIComponent(reason.slice(0, 300) || "ok"));
}
export async function deleteApplication(d: FormData) {
  await guard();
  const id = Number(d.get("id"));
  await query("DELETE FROM cvs WHERE application=?", id);
  await query("DELETE FROM applications WHERE id=?", id);
  redirect("/admin?tab=applications");
}
export async function deleteEnquiry(d: FormData) {
  await guard();
  await query("DELETE FROM enquiries WHERE id=?", Number(d.get("id")));
  redirect("/admin?tab=enquiries");
}
export async function addPhoto(d: FormData) {
  await guard();
  const f = d.get("photo");
  if (f instanceof File && f.size && f.size <= 3 * 1024 * 1024 && ["image/jpeg","image/png","image/webp"].includes(f.type))
    await query("INSERT INTO photos(title,type,data) VALUES(?,?,?)", String(d.get("title")).trim().slice(0, 100), f.type, Buffer.from(await f.arrayBuffer()).toString("base64"));
  redirect("/admin?tab=photos");
}
export async function deletePhoto(d: FormData) { await guard(); await query("DELETE FROM photos WHERE id=?", Number(d.get("id"))); redirect("/admin?tab=photos"); }
export async function saveSettings(d: FormData) {
  await guard();
  for (const [k] of settingFields) await query("INSERT OR REPLACE INTO settings(key,value) VALUES(?,?)", k, String(d.get(k) ?? "").trim().slice(0, 300));
  clearSettings();
  redirect("/admin?tab=settings");
}
