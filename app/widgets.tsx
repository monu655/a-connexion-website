"use client";
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { sendChat } from "./enquiry-action";
import { site } from "./site";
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
          <button disabled={busy} className="btn bg-[#0084FF] text-white">{busy ? "Sending..." : "Send"}</button></form>;
}
export default function Widgets() {
  const [open, setOpen] = useState(false);
  const [round, setRound] = useState(0);
  return (<div className="fixed bottom-20 right-3 z-40 flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
    {open && <div role="dialog" aria-label="Chat box" className="fixed inset-x-3 bottom-16 z-50 flex max-h-[calc(100dvh-5rem)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200 sm:inset-x-auto sm:bottom-5 sm:right-24 sm:w-96 sm:max-h-[calc(100dvh-2.5rem)]">
      <div className="flex shrink-0 items-center justify-between bg-[#0084FF] px-4 py-3 text-white"><b>Send us a message</b><button onClick={() => setOpen(false)} aria-label="Close chat">✕</button></div>
      <div className="grid min-h-0 gap-2 overflow-y-auto p-3">
        <p className="rounded-lg bg-pale p-3 text-sm">Hello! Tell us what you need. Our team will reply by email. Call us: <a href={`tel:${site.phone.replace(/ /g,"")}`} className="font-bold">{site.phone}</a></p>
        <div className="flex flex-wrap gap-2 text-xs">{[["Services","/services"],["Careers","/careers"],["Request a Proposal","/proposal"]].map(([n,h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="rounded-full border border-blue px-3 py-1 text-blue">{n}</Link>)}</div>
        <ChatForm key={round} done={() => setRound(n => n + 1)} />
      </div></div>}
    <div className="hidden flex-col items-end gap-3 sm:flex">
    {site.whatsapp && <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={`${round} bg-[#25D366]`}><Svg d="M3 21l1.6-4.8A9 9 0 1 1 8 19.500zM9 8c0 4 3 7 7 7l1-2-2.500-1-1 1c-1.500-.500-2.500-1.500-3-3l1-1-1-2.500z" /></a>}
    <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}&su=Website%20enquiry`} target="_blank" rel="noreferrer" aria-label="Email us" className={`${round} bg-[#EA4335]`}><Svg d="M3 6h18v12H3zM3 7l9 7 9-7" /></a>
    <button onClick={() => setOpen(!open)} aria-label="Open chat box" aria-expanded={open} className={`${round} bg-[#0084FF]`}><Svg d="M4 4h16v12H9l-5 4zM8 9h8M8 12h5" /></button>
    </div>
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 flex divide-x divide-white/20 bg-navy pb-[env(safe-area-inset-bottom)] text-center text-sm font-bold text-white shadow-2xl sm:hidden">
      <a href={`mailto:${site.email}`} className="flex flex-1 items-center justify-center gap-2 bg-[#EA4335] py-4">Email</a>
      {site.whatsapp && <a href={`https://wa.me/${site.whatsapp}`} className="flex-1 bg-[#25D366] py-4">WhatsApp</a>}
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex-1 bg-[#0084FF] py-4">Chat</button>
      <Link href="/proposal" className="flex-1 bg-brand py-4">Enquire</Link>
    </nav>
  </div>);
}
