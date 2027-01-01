import Link from "next/link";
import { query, Job } from "../db";
import { saveJob, deleteJob, setStatus, logout, testEmail, deleteApplication, deleteEnquiry } from "./actions";
import { fields, types } from "./fields";
import Extra from "./extra";
export const dynamic = "force-dynamic";
const box = "mt-1 w-full rounded-lg border border-slate-300 bg-white p-2";
const panel = "rounded-xl bg-white p-5 shadow-sm";
const rows = (t: string) => query(`SELECT * FROM ${t} ORDER BY id DESC`);
const menu = [["dashboard","Dashboard"],["jobs","All Jobs"],["add","Add New Job"],["it","IT Jobs"],["nonit","Non-IT Jobs"],["applications","Applications"],["enquiries","Enquiries"],["photos","Gallery Photos"],["settings","Website Settings"],["backup","Backup"]];
export default async function Admin({ searchParams }: { searchParams: Promise<{ tab?: string; edit?: string; mail?: string }> }) {
  const { tab = "dashboard", edit, mail } = await searchParams;
  const [jobs, apps, enq] = await Promise.all([rows("jobs"), rows("applications"), rows("enquiries")]);
  const today = new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);
  const job = jobs.find(j => j.id === Number(edit));
  const list = jobs.filter(j => tab === "it" ? j.category === "IT" : tab === "nonit" ? j.category === "Non-IT" : true);
  const title = menu.find(m => m[0] === tab)?.[1] ?? "Dashboard";
  const select = (name: string, label: string, opts: string[]) => <label>{label}<select name={name} defaultValue={job?.[name]} className={box}>{opts.map(o => <option key={o}>{o}</option>)}</select></label>;
  const empty = (t: string) => <p className={`${panel} text-muted`}>{t}</p>;
  return (<main className="fixed inset-0 z-50 overflow-auto bg-ivory lg:flex lg:overflow-hidden">
    <aside className="flex flex-col gap-1 bg-navy p-4 text-white lg:w-64 lg:overflow-auto">
      <p className="mb-4 border-b-2 border-brand pb-3 text-xl font-extrabold">A-CONNEXION<span className="block text-xs font-normal opacity-70">Admin Panel</span></p>
      <nav className="flex flex-wrap gap-1 lg:flex-col">{menu.map(([k,l]) => <Link key={k} href={`/admin?tab=${k}`} className={`rounded-lg px-4 py-2 ${tab===k ? "bg-blue font-semibold" : "hover:bg-white/10"}`}>{l}</Link>)}</nav>
      <div className="mt-4 flex gap-4 text-sm lg:mt-auto"><Link href="/" className="underline">View website</Link><form action={logout}><button className="underline">Logout</button></form></div>
    </aside>
    <div className="flex-1 p-5 lg:overflow-auto lg:p-8">
      <h1 className="mb-6 text-3xl">{title}</h1>
      <Extra tab={tab} />
      {tab === "dashboard" && <div className={`${panel} mb-4`}><form action={testEmail}><button className="btn bg-navy text-white">Send Test Email</button></form>
        {mail && <p role="status" className="mt-3 break-words font-semibold">{mail === "ok" ? "Test email sent. Check the inbox and spam folder." : `Email failed: ${mail}`}</p>}</div>}
      {tab === "dashboard" && <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[["Published jobs",jobs.filter(j => j.status==="Published").length,"jobs"],["Total applications",apps.length,"applications"],["New applications",apps.filter(a => a.status==="New").length,"applications"],["Enquiries",enq.length,"enquiries"]].map(([l,n,k]) => (
        <Link key={l} href={`/admin?tab=${k}`} className={`${panel} border-t-4 border-blue`}><p className="text-4xl font-extrabold text-navy">{n}</p><p className="text-sm text-muted">{l}</p></Link>))}</div>}
      {["jobs","it","nonit"].includes(tab) && (list.length === 0 ? empty("No jobs yet. Use Add New Job.") : <div className="grid gap-3">{list.map(j => (
        <div key={j.id} className={`${panel} flex flex-wrap items-center gap-3`}>
          <div className="mr-auto"><b>{j.title}</b><p className="text-sm text-muted">{j.category} | {j.location} | {j.type}</p>
            {j.status !== "Published" ? <p className="text-sm font-semibold text-brand">Not on website: status is {j.status}. Edit and set Published.</p>
              : j.deadline && j.deadline < today ? <p className="text-sm font-semibold text-brand">Not on website: deadline {j.deadline} has passed. Edit the date.</p>
              : <p className="text-sm font-semibold text-blue">Live on Careers page</p>}</div>
          {!!j.hot && <span className="rounded-full bg-brand px-3 py-1 text-xs text-white">Hot</span>}
          <span className="rounded-full bg-pale px-3 py-1 text-xs font-semibold">{j.status}</span>
          <Link href={`/admin?tab=add&edit=${j.id}`} className="font-semibold text-blue">Edit</Link>
          <details><summary className="cursor-pointer text-brand">Delete</summary><form action={deleteJob}><input type="hidden" name="id" value={j.id} /><button className="btn bg-brand text-white">Confirm</button></form></details>
        </div>))}</div>)}
      {tab === "add" && <form key={job?.id ?? 0} action={saveJob} className={`${panel} grid max-w-4xl gap-4 sm:grid-cols-2`}>
        <input type="hidden" name="id" value={job?.id ?? ""} />
        {fields.map(([n,l]) => { const long = ["description","responsibilities","skills"].includes(n); return <label key={n} className={long ? "sm:col-span-2" : ""}>{l}{long
          ? <textarea name={n} rows={3} defaultValue={job?.[n]} className={box} />
          : <input name={n} type={n==="deadline" ? "date" : "text"} required={n==="title" || n==="location"} defaultValue={job?.[n]} className={box} />}</label>; })}
        {select("category","Job Category",["IT","Non-IT"])}{select("type","Employment Type",types)}{select("status","Job Status",["Published","Unpublished","Hidden"])}
        <label className="self-end"><input type="checkbox" name="hot" defaultChecked={!!job?.hot} /> Hot Job</label>
        <p className="text-sm text-muted sm:col-span-2">A job appears on the Careers page when its status is Published and the deadline is empty, today or later.</p>
        <button className="btn bg-navy text-white sm:col-span-2">{job ? "Update Job" : "Save Job"}</button>
      </form>}
      {tab === "applications" && (apps.length === 0 ? empty("No applications yet.") : <div className="grid gap-3">{apps.map(a => (
        <div key={a.id} className={panel}><form action={setStatus}><b>{a.name}</b> for {a.job}<p className="text-sm">{a.email} | {a.phone}</p><p className="my-2">{a.message}</p><a href={`/admin/cv/${a.id}`} className="mb-2 block font-semibold text-blue underline">Download CV</a>
          <input type="hidden" name="id" value={a.id} /><select name="status" defaultValue={a.status} className="rounded border p-1">{["New","Shortlisted","Rejected"].map(s => <option key={s}>{s}</option>)}</select> <button className="ml-2 font-semibold text-blue">Update</button></form>
          <details className="mt-3"><summary className="cursor-pointer font-semibold text-brand">Delete application and CV</summary>
            <form action={deleteApplication} className="mt-2"><input type="hidden" name="id" value={a.id} /><p className="mb-2 text-sm">This cannot be undone.</p><button className="btn bg-brand text-white">Yes, delete</button></form></details></div>))}</div>)}
      {tab === "enquiries" && (enq.length === 0 ? empty("No enquiries yet.") : <div className="grid gap-3">{enq.map(e => (
        <div key={e.id} className={panel}><b>{e.type}: {e.service}</b><p className="text-sm">{e.name} | {e.company} | {e.email} | {e.phone} | {e.country}</p><p className="my-2">{e.message}</p><p className="text-xs text-muted">{e.created} UTC</p>
          <details className="mt-3"><summary className="cursor-pointer font-semibold text-brand">Delete enquiry</summary>
            <form action={deleteEnquiry} className="mt-2"><input type="hidden" name="id" value={e.id} /><p className="mb-2 text-sm">This cannot be undone.</p><button className="btn bg-brand text-white">Yes, delete</button></form></details></div>))}</div>)}
    </div>
  </main>);
}
