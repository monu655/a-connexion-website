import { Consent } from "../policy";
import { redirect } from "next/navigation";
import Icon from "../svg-icon";
import { site } from "../site";
import { query, openJobs, Job } from "../db";
import { types } from "../admin/fields";
import { tooMany } from "../limit";
import { notify } from "../mail";
export const dynamic = "force-dynamic";
async function apply(d: FormData) {
  "use server";
  const job = (await openJobs()).find(j => j.id === Number(d.get("id")));
  const v = ["name","email","phone","message"].map(k => String(d.get(k) ?? "").trim().slice(0, 2000));
  if (!job || !v[0] || !/^\S+@\S+\.\S+$/.test(v[1])) redirect("/careers");
  if (await tooMany("apply")) redirect("/careers");
  if ((await query("SELECT 1 FROM applications WHERE job=? AND lower(email)=lower(?)", job.title, v[1])).length) redirect("/careers?sent=1");
  const cv = d.get("cv");
  if (!(cv instanceof File) || !cv.size || cv.size > 3 * 1024 * 1024 || !/\.(pdf|docx?)$/i.test(cv.name)) redirect("/careers?cv=bad");
  const file = { filename: cv.name.replace(/[^\w. -]/g, "_").slice(-80), content: Buffer.from(await cv.arrayBuffer()).toString("base64") };
  await query("INSERT INTO applications(job,name,email,phone,message) VALUES(?,?,?,?,?)", job.title, ...v);
  const [row] = await query("SELECT max(id) AS id FROM applications WHERE job=? AND email=?", job.title, v[1]);
  await query("INSERT OR REPLACE INTO cvs(application,name,data) VALUES(?,?,?)", row.id, file.filename, file.content);
  await notify(`New job application: ${job.title} - ${v[0]}`, v[1], [
    "A new job application has been received on the website.", "",
    `Job title: ${job.title} (${job.category})`, `Job location: ${job.location}`, "",
    "CANDIDATE DETAILS", `Name: ${v[0]}`, `Email: ${v[1]}`, `Phone: ${v[2] || "Not given"}`, "",
    "Message:", v[3] || "Not given", "",
    `CV attached: ${file.filename}`, "Reply to this email to contact the candidate.",
  ].join("\n"), [file]);
  redirect("/careers?sent=1");
}
const box = "rounded-lg border border-slate-300 bg-white p-2";
export default async function Careers({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { q = "", loc = "", type = "", sent, cv } = await searchParams;
  const all = await openJobs();
  const list = all.filter(j => `${j.title} ${j.skills}`.toLowerCase().includes(q.toLowerCase()) && (!loc || j.location === loc) && (!type || j.type === type));
  const jobCard = (j: Job) => (<article key={j.id} className="border-l-4 border-blue bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
    <div className="flex items-start justify-between gap-3"><h3 className="text-xl">{j.title}</h3>{!!j.hot && <span className="shrink-0 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">Hot Job</span>}</div>
    <div className="my-3 flex flex-wrap gap-2 text-xs font-semibold">{[j.location,j.type,j.experience,j.salary].map((x,n) => x && <span key={n} className="rounded-full bg-pale px-3 py-1">{x}</span>)}</div>
    <p className="whitespace-pre-line text-sm">{j.description}</p>
    {[["Responsibilities",j.responsibilities],["Skills",j.skills],["Qualification",j.qualification],["Openings",j.openings]].map(([l,v]) => v && <p key={l} className="mt-2 whitespace-pre-line text-sm"><b>{l}:</b> {v}</p>)}
    {j.deadline && <p className="mt-2 text-sm font-semibold text-brand">Apply by {j.deadline}</p>}
    <details className="mt-4"><summary className="btn cursor-pointer list-none bg-navy text-white">Apply Now →</summary>
      <form action={apply} className="mt-3 grid gap-2"><input type="hidden" name="id" value={j.id} />
        <input name="name" required placeholder="Name" aria-label="Name" className={box} /><input name="email" type="email" required placeholder="Email" aria-label="Email" className={box} />
        <input name="phone" placeholder="Phone" aria-label="Phone" className={box} /><textarea name="message" placeholder="Your experience" aria-label="Your experience" className={box} />
        <label className="text-sm font-semibold">Upload CV (PDF or Word, max 3 MB)<input name="cv" type="file" accept=".pdf,.doc,.docx" required className={box + " mt-1 w-full"} /></label>
        <Consent />
        <button className="btn bg-blue text-white">Submit</button></form></details>
  </article>);
  const sections = [["IT","IT Jobs","Software, web and technical support roles.","code","bg-gradient-to-r from-navy to-blue"],["Non-IT","Non-IT Jobs","HR, recruitment, BPO, sales and operations roles.","people","bg-navy border-b-4 border-brand"]] as const;
  return (<main>
    <section className="bg-navy pb-24 pt-14 text-white"><div className="wrap"><p className="text-xs font-bold uppercase tracking-[0.3em] text-white/70">Careers at A-CONNEXION</p>
      <h1 className="mt-3 text-4xl !text-white sm:text-5xl">Find Your <span className="text-[#8CC0EE]">Next Opportunity.</span></h1><p className="mt-4 text-white/80">Explore current IT and Non-IT openings.</p></div></section>
    <div className="wrap relative -mt-12">
      <form className="grid gap-3 bg-white p-5 shadow-xl md:grid-cols-[2fr_1fr_1fr_auto]">
        <input name="q" defaultValue={q} placeholder="Search job title or skill" aria-label="Search" className={box} />
        <select name="loc" defaultValue={loc} aria-label="Location" className={box}><option value="">All locations</option>{[...new Set(all.map(j => j.location))].map(l => <option key={l}>{l}</option>)}</select>
        <select name="type" defaultValue={type} aria-label="Employment type" className={box}><option value="">All types</option>{types.map(t => <option key={t}>{t}</option>)}</select>
        <button className="btn bg-brand text-white">Search Jobs</button></form>
      {cv && <p role="alert" className="mt-4 bg-white p-4 font-semibold text-brand">Please upload a PDF or Word CV under 3 MB.</p>}
      {sent && <p role="status" className="mt-4 bg-pale p-4 font-semibold">Your application has been received.</p>}
    </div>
    <div className="wrap py-12">
      <div className="mb-10 grid gap-4 md:grid-cols-2">{sections.map(([c,h,d,icon,bg]) => (
        <a key={c} href={`#${c}`} className={`flex items-center gap-5 p-6 text-white shadow-lg transition hover:-translate-y-1 ${bg}`}><span className="border border-white/30 bg-white/10 p-3"><Icon n={icon} className="h-9 w-9" /></span>
          <span className="mr-auto"><b className="block text-2xl">{h}</b><span className="text-sm text-white/80">{d}</span></span><b className="text-4xl">{list.filter(j => j.category === c).length}</b></a>))}</div>
      {sections.map(([c,h]) => { const rows = list.filter(j => j.category === c); return (
        <section key={c} id={c} className="mb-12 scroll-mt-32"><h2 className="mb-5 text-3xl">{h}<span className="mt-2 block h-1 w-16 bg-brand" /></h2>
          {rows.length ? <div className="grid items-start gap-5 md:grid-cols-2">{rows.map(jobCard)}</div>
          : <div className="border-2 border-dashed border-slate-300 bg-white p-8 text-center"><h3 className="text-xl">No matching {h} right now</h3><p className="mt-2 text-muted">Send us your CV and tell us the role you are looking for.</p>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent(`CV for ${h}`)}`} className="btn mt-4 bg-blue text-white">Email Your CV</a></div>}
        </section>); })}
    </div>
  </main>);
}
export const metadata = { title: "Careers" };
