import Link from "next/link";
import { site } from "./site";
import { services } from "./data";
const cols: [string, string[][]][] = [
  ["Quick Links", [["About Us","/about"],["Services","/services"],["Careers","/careers"],["Gallery","/gallery"],["Contact Us","/contact"]]],
  ["Our Services", services.map(s => [s.title, `/services/${s.slug}`])],
];
const legal = [["Privacy Policy","/privacy"],["Terms & Conditions","/terms"],["Candidate Data Policy","/candidate-data"]];
const H = ({ children }: { children: string }) => <><h3 className="text-lg !text-white">{children}</h3><span className="mb-4 mt-2 block h-0.5 w-8 bg-brand" /></>;
export default function Footer() {
  return (<footer className="border-t-4 border-brand bg-navy text-sm text-white/80">
    <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_1.2fr_1.3fr]">
      <div><p className="font-extrabold uppercase leading-tight text-brand"><span className="block text-3xl">A-Connexion</span><span className="mt-1 block text-sm tracking-[0.2em]">Tech International</span></p>
        <p className="mt-5 text-base font-bold text-white">Building Better Teams.<br />Powering Better Businesses.</p>
        <p className="mt-3">Recruitment, offshore staffing, BPO and IT solutions since 2005.</p></div>
      {cols.map(([t, ls]) => <div key={t}><H>{t}</H><ul className="grid gap-3">{ls.map(([n,h]) => <li key={h}><Link href={h} className="inline-block transition hover:translate-x-1 hover:text-white">{n}</Link></li>)}</ul></div>)}
      <div><H>Get In Touch</H>
        <p>Arenja Arcade Complex, Office No-112, Sec-17, Next to Kshir Sagar Hotel, Above Domino’s Pizza, Vashi, Navi Mumbai - 400704, India.</p>
        <p className="mt-3"><a href={`mailto:${site.email}`} className="contact-hl font-semibold text-white underline">{site.email}</a></p>
        {site.phone && <p className="mt-2"><a className="contact-hl" href={`tel:${site.phone}`}>{site.phone}</a></p>}
        <Link href="/proposal" className="btn mt-5 bg-brand text-white">Request a Proposal →</Link></div>
    </div>
    <div className="border-t border-white/15"><div className="wrap flex flex-wrap justify-between gap-3 pb-24 pt-4 text-xs sm:pb-4 sm:pr-24">
      <span suppressHydrationWarning>© {new Date().getFullYear()} A-CONNEXION Tech International. All Rights Reserved.</span>
      <nav className="flex flex-wrap gap-5">{legal.map(([n,h]) => <Link key={h} href={h} className="hover:text-white">{n}</Link>)}</nav>
    </div></div>
  </footer>);
}
