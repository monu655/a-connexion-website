"use client";
import Link from "next/link";
import { site } from "./site";
import { services } from "./data";
import { usePathname } from "next/navigation";
const nav = [["Home","/"],["About Us","/about"],["Services","/services"],["Careers","/careers"],["Gallery","/gallery"],["Contact Us","/contact"]];
const socials = [["LinkedIn",site.linkedin],["YouTube",site.youtube],["X",site.x]].filter(s => s[1]);
export default function Header() {
  const path = usePathname();
  return (<>
      <div className="bg-deep text-white text-xs">
        <div className="wrap flex flex-wrap justify-between gap-2 py-2">
          <div className="flex flex-wrap gap-6">
            {site.phone && <a href={`tel:${site.phone}`}>{site.phone}</a>}
            <a href={`mailto:${site.email}`}>{site.email}</a><span>{site.city}</span>
          </div>
          <div className="flex gap-6"><Link href="/careers">Careers</Link><Link href="/gallery">Gallery</Link><Link href="/contact">Contact Us</Link>
            {socials.map(([n,u]) => <a key={n} href={u}>{n}</a>)}</div>
        </div>
      </div>

      <header key={path} className="sticky top-0 z-20 bg-white shadow-sm">
        <div className="wrap flex items-center justify-between py-2">
          <Link href="/"><img src="/img/logo.png" alt="A-CONNEXION Tech International" className="h-20 w-auto" /></Link>
          <nav className="hidden xl:flex gap-2 text-sm font-semibold text-navy">
            {nav.map(([n,h]) => <div key={n} className="group relative">
              <Link href={h} className={`block rounded-full px-4 py-2 ${(h==="/" ? path===h : path.startsWith(h)) ? "bg-blue text-white" : "hover:bg-pale"}`}>{n}{h==="/services" && " ▾"}</Link>
              {h==="/services" && <div className="invisible absolute left-0 top-full w-72 rounded-xl bg-white p-2 shadow-lg group-hover:visible group-focus-within:visible">
                {services.map(s => <Link key={s.slug} href={`/services/${s.slug}`} className="block rounded-lg p-2 hover:bg-pale">{s.title}</Link>)}
              </div>}
            </div>)}
          </nav>
          <Link href="/proposal" className="btn bg-brand text-white hidden sm:inline-block">Request a Proposal →</Link>
          <details className="xl:hidden">
            <summary className="cursor-pointer font-semibold text-navy">Menu</summary>
            <div className="absolute inset-x-0 top-full grid gap-3 bg-white p-5 shadow-lg">
              {nav.map(([n,h]) => <Link key={n} href={h}>{n}</Link>)}
              <Link href="/proposal" className="text-brand font-semibold">Request a Proposal</Link>
            </div>
          </details>
        </div>
      </header>

  </>);
}
