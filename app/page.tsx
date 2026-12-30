import Link from "next/link";
import { site } from "./site";
import { openJobs } from "./db";
import Icon, { IconName } from "./svg-icon";
const hi: IconName[] = ["globe","people","shield","chart"];
const si: IconName[] = ["people","people","head","code"];
const bi: IconName[] = ["shield","gear","head","globe","gem","people"];
const services = [
  ["Global Recruitment & Talent Acquisition","Find the right talent for your global business.","/services/recruitment"],
  ["Offshore Staffing & Workforce Management","Build dedicated teams with flexible workforce solutions.","/services/offshore-staffing"],
  ["Call Centre & BPO Services","Deliver exceptional customer experiences.","/services/bpo"],
  ["IT Outsourcing & Software Development","Innovative technology solutions for growth.","/services/it-outsourcing"],
];
const highlights = ["Global Reach","Skilled Talent","Trusted Partner","Business Growth"];
const benefits = ["Professional Approach","Flexible Solutions","Dedicated Support","Global Perspective","Commitment to Quality","Long-Term Partnership"];
export const dynamic = "force-dynamic";
export default async function Home() {
  const jobs = (await openJobs()).slice(0, 3);
  return (
      <main>
        <section className="relative bg-white">
          <div aria-hidden="true" className="h-44 bg-navy bg-cover bg-center sm:h-64 lg:absolute lg:right-0 lg:top-0 lg:h-full lg:w-[48%] lg:[mask-image:linear-gradient(to_right,transparent,black_18%)]" style={{ backgroundImage: "url(/photos/hero.jpg), url(/img/world.svg), linear-gradient(135deg,#397CB5,#142D4E 75%)" }} />
          <div className="wrap relative py-10">
            <h1 className="text-3xl sm:text-4xl xl:text-[2.75rem] leading-tight">Building Better Teams.<br />
              <span className="text-blue">Powering Better Businesses.</span></h1>
            <div className="mt-1 h-1 w-28 rounded bg-brand" />
            <p className="mt-4 max-w-lg text-base font-medium text-navy">Connecting businesses with global talent, workforce solutions, customer operations and technology expertise.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/proposal" className="btn bg-blue text-white">Discuss Your Requirements →</Link>
              <Link href="/services" className="btn border border-navy text-navy">Explore Our Services</Link>
            </div>
            <ul className="mt-8 flex flex-wrap divide-x divide-slate-300 text-sm font-semibold">
              {highlights.map((t,i) => <li key={t} className="flex items-center gap-2 px-4 first:pl-0"><span className="text-blue"><Icon n={hi[i]} /></span><span className="w-16 leading-tight">{t}</span></li>)}
            </ul>
          </div>
        </section>

        <section id="services" className="wrap relative grid gap-4 py-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map(([t,d,h],i) => (
            <article key={t} className="relative min-h-44 overflow-hidden rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1">
              <img src={`/img/${h.split("/").pop()}.svg`} alt="" loading="lazy" className="absolute inset-y-0 right-0 h-full w-1/2 object-cover [mask-image:linear-gradient(to_right,transparent,black_35%)]" />
              <div className="relative w-3/5"><span className="mb-2 grid h-12 w-12 place-items-center rounded-full bg-pale text-blue"><Icon n={si[i]} /></span><h3 className="text-base leading-snug">{t}</h3>
                <p className="my-2 text-sm">{d}</p>
                <Link href={h} className="text-sm font-semibold text-blue underline">Learn More →</Link></div>
            </article>))}
        </section>

        <section className="wrap grid items-center gap-6 py-6 lg:grid-cols-[1.2fr_1.3fr_1fr]">
          <div>
            <h2 className="text-3xl">Why Choose <span className="text-brand">A-CONNEXION?</span></h2>
            <p className="mt-2 text-sm">With over two decades of experience, we are a trusted partner for recruitment, staffing, BPO and IT solutions.</p>
            <ul className="my-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm font-semibold">
              {benefits.map((b,i) => <li key={b} className="flex items-center gap-2"><span className="text-blue"><Icon n={bi[i]} /></span>{b}</li>)}
            </ul>
            <Link href="/about" className="btn bg-blue text-white">About Us →</Link>
          </div>
          <img src="/img/map.webp" alt="Illustration of worldwide connections" loading="lazy" className="w-full mix-blend-multiply" />
          <div className="rounded-2xl bg-white p-5 shadow-md">
            <h2 className="text-lg">Latest Job Opportunities</h2>
            {jobs.length === 0 && <p className="py-3 text-sm text-muted">No openings right now.</p>}
            {jobs.map(j => (
              <div key={j.id} className="flex items-center justify-between border-b border-pale py-2">
                <div><h3 className="text-sm">{j.title}</h3><p className="text-xs text-muted">{j.location}, {j.type}</p></div>
                {!!j.hot && <span className="rounded-full bg-brand px-3 py-1 text-xs text-white">Hot Job</span>}
              </div>))}
            <Link href="/careers" className="mt-3 inline-block text-sm font-semibold text-blue underline">View All Jobs →</Link>
          </div>
        </section>
      </main>

  );
}
