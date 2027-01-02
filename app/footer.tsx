import Link from "next/link";
import { site } from "./site";
import { services } from "./data";
const cols: [string, string[][]][] = [
  ["Quick Links", [["About Us","/about"],["Services","/services"],["Careers","/careers"],["Gallery","/gallery"],["Contact Us","/contact"]]],
  ["Our Services", services.map(s => [s.title, `/services/${s.slug}`])],
];
const legal = [["Privacy Policy","/privacy"],["Terms & Conditions","/terms"],["Candidate Data Policy","/candidate-data"]];
const H = ({ children }: { children: string }) => <><h3 className="text-lg uppercase tracking-wider !text-white">{children}</h3><span className="mb-5 mt-2 block h-1 w-12 rounded bg-gradient-to-r from-brand to-[#FFC857]" /></>;
export default function Footer() {
  return (<footer className="border-t-4 border-brand bg-gradient-to-br from-navy via-[#102440] to-[#081425] text-[15px] text-white/85">
    <div className="border-b border-white/10 bg-white/5"><div className="wrap flex flex-col items-center justify-between gap-4 py-8 text-center md:flex-row md:text-left">
      <div><p className="text-2xl font-extrabold text-white md:text-3xl">Ready to build your <span className="text-[#FFC857]">next team?</span></p><p className="mt-1">Tell us your requirement and we will get back to you.</p></div>
      <Link href="/contact" className="btn shrink-0 bg-brand !px-8 text-base text-white">Talk to Us →</Link></div></div>
    <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_1.2fr_1.3fr]">
      <div><p className="font-extrabold uppercase leading-tight text-brand"><span className="block text-3xl">A-Connexion</span><span className="mt-1 block text-sm tracking-[0.2em]">Tech International</span></p>
        <p className="mt-5 border-l-4 border-[#FFC857] pl-3 text-lg font-extrabold leading-snug text-white">Building Better Teams.<br /><span className="text-[#8CC0EE]">Powering Better Businesses.</span></p>
        <p className="mt-3">Recruitment, offshore staffing, BPO and IT solutions since 2005.</p></div>
      {cols.map(([t, ls]) => <div key={t}><H>{t}</H><ul className="grid gap-3">{ls.map(([n,h]) => <li key={h}><Link href={h} className="group flex gap-2 transition hover:text-[#FFC857]"><span aria-hidden="true" className="font-bold text-brand transition group-hover:translate-x-1">›</span>{n}</Link></li>)}</ul></div>)}
      <div><H>Get In Touch</H>
        <p className="rounded-xl border border-white/10 bg-white/5 p-4 font-semibold leading-relaxed text-[#FFC857]">📍 Arenja Arcade Complex, Office No-112, Sec-17, Next to Kshir Sagar Hotel, Above Domino’s Pizza, Vashi, Navi Mumbai - 400704, India.</p>
        <p className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3">✉️ <a href={`mailto:${site.email}`} className="contact-hl break-all">{site.email}</a></p>
        {site.phone && <p className="mt-2 rounded-xl border border-white/10 bg-white/5 p-3">📞 <a href={`tel:${site.phone.replace(/ /g, "")}`} className="contact-hl">{site.phone}</a></p>}
        <Link href="/proposal" className="btn mt-5 bg-brand text-white">Request a Proposal →</Link></div>
    </div>
    <div className="border-t border-white/15"><div className="wrap flex flex-wrap justify-between gap-3 pb-24 pt-4 text-xs sm:pb-4 sm:pr-24">
      <span suppressHydrationWarning>© {new Date().getFullYear()} A-CONNEXION Tech International. All Rights Reserved.</span>
      <nav className="flex flex-wrap gap-5">{legal.map(([n,h]) => <Link key={h} href={h} className="hover:text-white">{n}</Link>)}</nav>
    </div></div>
  </footer>);
}
