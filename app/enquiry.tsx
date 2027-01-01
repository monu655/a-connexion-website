"use client";
import Captcha from "./captcha";
import { Consent } from "./policy";
import { useActionState, useEffect, useState } from "react";
import { sendEnquiry } from "./enquiry-action";
import { services } from "./data";
type Props = { type?: string; service?: string };
export default function Enquiry(props: Props) {
  const [round, setRound] = useState(0);
  return <Form key={round} {...props} done={() => setRound(n => n + 1)} />;
}
function Form({ type = "Enquiry", service = "", done }: Props & { done: () => void }) {
  const [res, action, busy] = useActionState(sendEnquiry, null);
  const f = "w-full rounded-lg border border-slate-300 bg-white p-3";
  useEffect(() => {
    if (!res?.ok) return;
    const timer = setTimeout(done, 5000);
    return () => clearTimeout(timer);
  }, [res]);
  if (res?.ok) return <p role="status" className="rounded-xl border-l-4 border-blue bg-pale p-5 font-semibold">Thank you. Your enquiry has been received.</p>;
  const v = res?.values ?? {};
  return (<form action={action} className="grid max-w-2xl gap-3 sm:grid-cols-2">
    <input type="hidden" name="type" value={type} /><input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
    {[["name","Name"],["company","Company name"],["email","Email"],["phone","Phone"],["country","Country"]].map(([n,l]) => (
      <label key={n}>{l}<input name={n} type={n==="email" ? "email" : "text"} required={n!=="company"} maxLength={120} defaultValue={v[n]} className={f} /></label>))}
    <label>Service requirement<select key={v.service ?? service} name="service" required defaultValue={v.service ?? service} className={f}><option value="">Select a service</option>{services.map(s => <option key={s.slug}>{s.title}</option>)}<option>General Enquiry</option></select></label>
    {type !== "Callback request" && <>
      <label>Team or project size (optional)<select name="size" className={f}><option value="">Select</option>{["1-5 people","6-20 people","21-50 people","More than 50","One-time project"].map(x => <option key={x}>{x}</option>)}</select></label>
      <label>Preferred time to contact (optional)<input name="time" maxLength={80} placeholder="e.g. 3 pm UK time" className={f} /></label></>}
    <label className="sm:col-span-2">Message<textarea name="message" required rows={4} maxLength={2000} defaultValue={v.message} className={f} /></label>
    {res?.error && <p role="alert" className="text-brand sm:col-span-2">{res.error}</p>}
    <Captcha round={res} />
    <Consent />
    <button disabled={busy} className="btn bg-brand text-base text-white sm:col-span-2">{busy ? "Sending..." : `Send ${type}`}</button>
  </form>);
}
