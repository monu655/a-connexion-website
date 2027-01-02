"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "./site";
import { services } from "./data";
import Icon from "./svg-icon";
const nav = [["Home","/"],["About Us","/about"],["Services","/services"],["Careers","/careers"],["Gallery","/gallery"],["Contact Us","/contact"]];
export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [svc, setSvc] = useState(false);
  const on = (h: string) => (h === "/" ? path === h : path.startsWith(h));
  const close = () => setOpen(false);
  return (<>
    <div className="hidden bg-navy text-xs text-white md:block">
      <div className="wrap flex justify-between gap-4 py-2">
        <div className="flex gap-6"><a className="contact-hl" href={`mailto:${site.email}`}>{site.email}</a>{site.phone && <a className="contact-hl" href={`tel:${site.phone}`}>{site.phone}</a>}<span className="contact-hl">{site.city}</span></div>
        <div className="flex gap-6"><Link href="/careers">Careers</Link><Link href="/gallery">Gallery</Link><Link href="/contact">Contact Us</Link></div>
      </div>
    </div>
    <header className="sticky top-0 z-30 border-b-2 border-brand bg-white shadow-sm">
      <div className="wrap flex h-[4.5rem] items-center justify-between xl:h-28">
        <Link href="/" onClick={close}><img src="/img/logo.png" alt="A-CONNEXION Tech International" className="h-14 w-auto sm:h-16 xl:h-24" /></Link>
        <nav className="hidden gap-2 text-sm font-semibold text-navy xl:flex">
          {nav.map(([n,h]) => <div key={h} className="group relative">
            <Link href={h} className={`block rounded-full px-4 py-2 ${on(h) ? "bg-blue text-white" : "hover:bg-pale"}`}>{n}{h==="/services" && " ▾"}</Link>
            {h==="/services" && <div className="invisible absolute left-0 top-full w-72 rounded-xl bg-white p-2 shadow-lg group-hover:visible group-focus-within:visible">
              {services.map(s => <Link key={s.slug} href={`/services/${s.slug}`} className="block rounded-lg p-2 hover:bg-pale">{s.title}</Link>)}</div>}
          </div>)}
        </nav>
        <Link href="/proposal" className="btn hidden bg-brand text-white xl:inline-block">Request a Proposal →</Link>
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} className="grid h-11 w-11 place-items-center rounded-lg bg-navy text-white xl:hidden">
          <svg viewBox="0 0 24 24" className="h-6 w-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" aria-hidden="true"><path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
        </button>
      </div>
      {open && <nav className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-auto bg-white px-5 pb-6 shadow-2xl xl:hidden">
        {nav.map(([n,h]) => <div key={h} className="border-b border-pale">
          {h !== "/services" ? <Link href={h} onClick={close} className={`flex justify-between py-4 text-base font-semibold ${on(h) ? "text-brand" : "text-navy"}`}>{n}<span aria-hidden="true">›</span></Link> : <>
            <button onClick={() => setSvc(!svc)} aria-expanded={svc} className={`flex w-full justify-between py-4 text-base font-semibold ${on(h) ? "text-brand" : "text-navy"}`}>{n}<span aria-hidden="true" className={`text-xl transition ${svc ? "rotate-90" : ""}`}>›</span></button>
            {svc && <div className="grid gap-3 pb-4">
              {services.map((s, i) => <Link key={s.slug} href={`/services/${s.slug}`} onClick={close} className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-navy to-blue p-4 text-white shadow-md">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white text-blue"><Icon n={(["people","globe","head","code"] as const)[i]} className="h-6 w-6" /></span>
                <span className="flex-1 text-sm font-bold leading-snug">{s.title}</span><span aria-hidden="true" className="text-xl">›</span></Link>)}
              <Link href="/services" onClick={close} className="py-1 text-center text-sm font-bold text-blue underline">View all services</Link>
            </div>}
          </>}
        </div>)}
        <Link href="/proposal" onClick={close} className="btn mt-5 w-full bg-brand text-center text-white">Request a Proposal →</Link>
      </nav>}
    </header>
  </>);
}
