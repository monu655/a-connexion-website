"use client";
import Captcha from "./captcha";
import { Consent } from "./policy";
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { sendChat } from "./enquiry-action";
import { site } from "./site";
import { whatsappPath, gmailPath } from "./brand-icons";
const Fill = ({ d, c = "h-7 w-7" }: { d: string; c?: string }) => <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden="true"><path d={d} /></svg>;
const round = "grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-full text-white shadow-xl transition hover:scale-110";
const Svg = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const box = "w-full rounded-lg border border-slate-300 p-2 text-sm";
function ChatForm({ done }: { done: () => void }) {
  const [res, action, busy] = useActionState(sendChat, null);
  const v = res?.values ?? {};
  useEffect(() => {
    if (!res?.ok) return;
    const timer = setTimeout(done, 5000);
    return () => clearTimeout(timer);
  }, [res]);
  return res?.ok ? <p role="status" className="font-semibold text-blue">Thank you. Your message has been received.</p> : <form action={action} className="grid gap-2">
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
          <input name="name" required placeholder="Your name" aria-label="Your name" defaultValue={v.name} className={box} />
          <input name="email" type="email" required placeholder="Your email" aria-label="Your email" defaultValue={v.email} className={box} />
          <input name="phone" type="tel" placeholder="Your contact number" aria-label="Your contact number" className={box} />
          <textarea name="message" required rows={2} placeholder="Your message" aria-label="Your message" defaultValue={v.message} className={box} />
          {res?.error && <p role="alert" className="text-sm text-brand">{res.error}</p>}
          <Captcha round={res} />
    <Consent />
          <button disabled={busy} className="btn bg-[#0084FF] text-white">{busy ? "Sending..." : "Send"}</button></form>;
}
export default function Widgets() {
  const [open, setOpen] = useState(false);
  const [chatKey, setChatKey] = useState(0);
  const [fab, setFab] = useState(false);
  return (<div className="fixed bottom-4 right-3 z-40 flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
    {open && <div role="dialog" aria-label="Chat box" className="fixed inset-x-3 bottom-3 z-50 flex max-h-[calc(100dvh-5rem)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200 sm:inset-x-auto sm:bottom-5 sm:right-24 sm:w-96 sm:max-h-[calc(100dvh-2.5rem)]">
      <div className="flex shrink-0 items-center justify-between bg-[#0084FF] px-4 py-3 text-white"><b>Send us a message</b><button onClick={() => setOpen(false)} aria-label="Close chat">✕</button></div>
      <div className="grid min-h-0 gap-2 overflow-y-auto p-3">
        <p className="rounded-lg bg-pale p-3 text-sm">Hello! Tell us what you need. Our team will reply by email. Call us: <a href={`tel:${site.phone.replace(/ /g,"")}`} className="font-bold">{site.phone}</a></p>
        <div className="flex flex-wrap gap-2 text-xs">{[["Services","/services"],["Careers","/careers"],["Request a Proposal","/proposal"]].map(([n,h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="rounded-full border border-blue px-3 py-1 text-blue">{n}</Link>)}</div>
        <ChatForm key={chatKey} done={() => setChatKey(n => n + 1)} />
      </div></div>}
    <div className="hidden flex-col items-end gap-3 sm:flex">
    {site.whatsapp && <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={`${round} bg-[#25D366]`}><Fill d={whatsappPath} /></a>}
    <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}&su=Website%20enquiry`} target="_blank" rel="noreferrer" aria-label="Email us" className={`${round} border border-slate-200 bg-white text-[#EA4335]`}><Fill d={gmailPath} c="h-7 w-7 text-[#EA4335]" /></a>
    <button onClick={() => setOpen(!open)} aria-label="Open chat box" aria-expanded={open} className={`${round} bg-[#0084FF]`}><Svg d="M4 4h16v12H9l-5 4zM8 9h8M8 12h5" /></button>
    </div>
    {!open && <div className="flex flex-col items-end gap-3 sm:hidden">
      {fab && <>
        {[["WhatsApp", `https://wa.me/${site.whatsapp}`, "bg-[#25D366] text-white", whatsappPath],
          ["Email", `mailto:${site.email}`, "bg-white text-[#EA4335] border border-slate-200", gmailPath]].map(([n, h, k, d]) => (
          <a key={n} href={h} onClick={() => setFab(false)} className="flex items-center gap-3"><span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-navy shadow-lg">{n}</span><span className={`${round} ${k}`}><Fill d={d} c={n === "Email" ? "h-6 w-6 text-[#EA4335]" : "h-7 w-7"} /></span></a>))}
        <button onClick={() => { setFab(false); setOpen(true); }} className="flex items-center gap-3"><span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-navy shadow-lg">Chat</span><span className={`${round} bg-[#0084FF]`}><Svg d="M4 4h16v12H9l-5 4zM8 9h8M8 12h5" /></span></button>
      </>}
      <button onClick={() => setFab(!fab)} aria-expanded={fab} aria-label="Contact options" className={`${round} bg-brand`}><Svg d={fab ? "M6 6l12 12M18 6L6 18" : "M4 4h16v12H9l-5 4zM8 10h.01M12 10h.01M16 10h.01"} /></button>
    </div>}
  </div>);
}
