"use server";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { query, openJobs } from "../db";
import { tooMany } from "../limit";
import { notify } from "../mail";
import { human } from "../captcha-action";
export async function apply(d: FormData) {
  const job = (await openJobs()).find(j => j.id === Number(d.get("id")));
  const v = ["name","email","phone","message"].map(k => String(d.get(k) ?? "").trim().slice(0, 2000));
  if (!job || !v[0] || !/^\S+@\S+\.\S+$/.test(v[1])) redirect("/careers");
  if (!(await human(d))) redirect(`/careers/${job.id}?err=captcha`);
  const cv = d.get("cv");
  if (!(cv instanceof File) || !cv.size || cv.size > 3 * 1024 * 1024 || !/\.(pdf|docx?)$/i.test(cv.name)) redirect(`/careers/${job.id}?err=cv`);
  if (await tooMany("apply")) redirect("/careers");
  if ((await query("SELECT 1 FROM applications WHERE job=? AND lower(email)=lower(?)", job.title, v[1])).length) redirect("/careers?sent=1");
  const file = { filename: cv.name.replace(/[^\w. -]/g, "_").slice(-80), content: Buffer.from(await cv.arrayBuffer()).toString("base64") };
  await query("INSERT INTO applications(job,name,email,phone,message) VALUES(?,?,?,?,?)", job.title, ...v);
  const [row] = await query("SELECT max(id) AS id FROM applications WHERE job=? AND email=?", job.title, v[1]);
  await query("INSERT OR REPLACE INTO cvs(application,name,data) VALUES(?,?,?)", row.id, file.filename, file.content);
  after(async () => {
    await notify(`New job application: ${job.title} - ${v[0]}`, v[1], `Job: ${job.title} (${job.category}), ${job.location}\n\nName: ${v[0]}\nEmail: ${v[1]}\nPhone: ${v[2] || "Not given"}\n\nMessage:\n${v[3] || "Not given"}\n\nCV attached: ${file.filename}`, [file]);
    await notify("We have received your application", "", `Thank you for applying for ${job.title} at A-CONNEXION Tech International.\n\nWe have received your application. Our team will contact you if your profile matches the role.\n\nA-CONNEXION Tech International`, undefined, v[1]);
  });
  redirect("/careers?sent=1");
}
