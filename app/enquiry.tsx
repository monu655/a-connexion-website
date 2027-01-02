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
  const f = "field";
  useEffect(() => {
    if (!res?.ok) return;
    const timer = setTimeout(done, 5000);
    return () => clearTimeout(timer);
  }, [res]);
  if (res?.ok) return <p role="status" className="rounded-xl border-l-4 border-blue bg-pale p-5 font-semibold">Thank you. Your enquiry has been received.</p>;
  const v = res?.values ?? {};
  return (<form action={action} className="grid w-full max-w-2xl gap-3 text-[13px] font-semibold text-navy sm:grid-cols-2">
    <input type="hidden" name="type" value={type} /><input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
    {[["name","Full name *","Your name","name"],["company","Company name","Your company","organization"],["email","Business email *","name@company.com","email"],["phone","Phone *","+91 98765 43210","tel"],["country","Country *","e.g. India","country-name"]].map(([n,l,ph,ac]) => (
      <label key={n}>{l}<input name={n} type={n==="email" ? "email" : n==="phone" ? "tel" : "text"} autoComplete={ac} placeholder={ph} required={n!=="company"} maxLength={120} defaultValue={v[n]} className={f} /></label>))}
    <label>Service required *<select key={v.service ?? service} name="service" required defaultValue={v.service ?? service} className={f}><option value="">Select a service</option>{services.map(s => <option key={s.slug}>{s.title}</option>)}<option>General Enquiry</option></select></label>
    <label className="sm:col-span-2">Your requirement *<textarea name="message" placeholder="Tell us what you need" required rows={3} maxLength={2000} defaultValue={v.message} className={f} /></label>
    {res?.error && <p role="alert" className="text-brand sm:col-span-2">{res.error}</p>}
    <Captcha round={res} />
    <Consent />
    <button disabled={busy} className="btn min-h-11 w-full bg-brand text-white disabled:opacity-60 sm:col-span-2">{busy ? "Sending..." : `Send ${type}`}</button>
  </form>);
}
