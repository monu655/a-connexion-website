import Link from "next/link";
import { services } from "../data";
import Icon from "../svg-icon";
const look: Record<string, ["people" | "globe" | "head" | "code", string]> = {
  recruitment: ["people", "Find the right talent for your business."],
  "offshore-staffing": ["globe", "Dedicated teams with workforce management."],
  bpo: ["head", "Customer support and back office operations."],
  "it-outsourcing": ["code", "Websites, software and IT resources."],
};
export default function Services() {
  return (<main>
    <section className="bg-navy py-12 text-center text-white"><div className="wrap">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/70">What we do</p>
      <h1 className="mt-3 text-4xl !text-white sm:text-5xl">Our <span className="text-[#8CC0EE]">Services</span></h1>
      <span className="mx-auto mt-4 block h-1 w-20 bg-brand" />
    </div></section>
    <div className="wrap grid gap-6 py-10 md:grid-cols-2">{services.map((s, n) => {
      const [icon, line] = look[s.slug];
      return (<article key={s.slug} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-slate-200">
        <div className="relative border-b-4 border-brand bg-gradient-to-br from-navy to-blue p-6 text-white">
          <span className="absolute right-4 top-2 text-6xl font-extrabold text-white/15">0{n + 1}</span>
          <span className="inline-block rounded-xl bg-white p-3 text-blue"><Icon n={icon} className="h-8 w-8" /></span>
          <h2 className="mt-4 text-2xl leading-snug !text-white">{s.title}</h2><p className="mt-2 text-white/85">{line}</p>
        </div>
        <ul className="grid flex-1 gap-2 p-6">{s.items.map(i => <li key={i} className="flex items-center gap-3 rounded-lg bg-pale px-3 py-2 text-sm font-semibold text-navy"><span className="text-brand" aria-hidden="true">✔</span>{i}</li>)}</ul>
        <div className="grid gap-3 px-6 pb-6 sm:grid-cols-2">
          <Link href={`/services/${s.slug}`} className="btn bg-navy text-center text-white">View Details →</Link>
          <Link href={`/services/${s.slug}?type=Requirement#enquiry`} className="btn bg-brand text-center text-white">Enquire Now</Link>
        </div>
      </article>);
    })}</div>
  </main>);
}
export const metadata = { title: "Services" };
