"use client";
import { useActionState } from "react";
import { sendEnquiry } from "./enquiry-action";
import { services } from "./data";
export default function Enquiry({ type = "Enquiry", service = "" }: { type?: string; service?: string }) {
  const [res, action, busy] = useActionState(sendEnquiry, null);
  const f = "w-full rounded-lg border border-slate-300 bg-white p-3";
  if (res?.ok) return <p role="status" className="rounded-lg bg-pale p-4 font-semibold">Thank you. Your enquiry has been received.</p>;
  const v = res?.values ?? {};
  return (<form action={action} className="grid max-w-2xl gap-3 sm:grid-cols-2">
    <input type="hidden" name="type" value={type} /><input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
    {[["name","Name"],["company","Company name"],["email","Email"],["phone","Phone"],["country","Country"]].map(([n,l]) => (
      <label key={n}>{l}<input name={n} type={n==="email" ? "email" : "text"} required={n!=="company"} maxLength={120} defaultValue={v[n]} className={f} /></label>))}
    <label>Service requirement<select name="service" required defaultValue={v.service ?? service} className={f}><option value="">Select a service</option>{services.map(s => <option key={s.slug}>{s.title}</option>)}<option>General Enquiry</option></select></label>
    <label className="sm:col-span-2">Message<textarea name="message" required rows={4} maxLength={2000} defaultValue={v.message} className={f} /></label>
    {res?.error && <p role="alert" className="text-brand sm:col-span-2">{res.error}</p>}
    <button disabled={busy} className="btn bg-brand text-base text-white sm:col-span-2">{busy ? "Sending..." : `Send ${type}`}</button>
  </form>);
}
