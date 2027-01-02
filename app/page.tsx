import Enquiry from "./enquiry";
import HeroMap from "./hero-map";
import Link from "next/link";
import { site } from "./site";
import Globe from "./globe";
import { openJobs } from "./db";
import Icon, { IconName } from "./svg-icon";
const si: IconName[] = ["people","people","head","code"];
const bi: IconName[] = ["shield","gear","head","globe","gem","people"];
const services = [
  ["Global Recruitment & Talent Acquisition","Find the right talent for your global business.","/services/recruitment"],
  ["Offshore Staffing & Workforce Management","Build dedicated teams with flexible workforce solutions.","/services/offshore-staffing"],
  ["Call Centre & BPO Services","Deliver exceptional customer experiences.","/services/bpo"],
  ["IT Outsourcing & Software Development","Innovative technology solutions for growth.","/services/it-outsourcing"],
];
const benefits = ["Professional Approach","Flexible Solutions","Dedicated Support","Global Perspective","Commitment to Quality","Long-Term Partnership"];
export const dynamic = "force-dynamic";
export default async function Home() {
  const jobs = (await openJobs()).slice(0, 3);
  return (
      <main>
        <section className="relative isolate overflow-hidden bg-navy text-white">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(90deg,rgba(20,45,78,.92),rgba(20,45,78,.6)), url(/photos/hero.jpg), linear-gradient(135deg,#397CB5,#142D4E 75%)" }} />
          <HeroMap />
          <div className="wrap relative py-8 text-center lg:py-24 lg:text-left">
            <p className="inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest">Since 2005</p>
            <h1 className="my-5 text-[2rem] leading-tight !text-white sm:text-5xl">Recruitment, Offshore Staffing,<br /><span className="text-[#8CC0EE]">BPO &amp; IT Solutions From India.</span></h1>
            <p className="mb-3 text-lg font-bold text-white">Building Better Teams. Powering Better Businesses.</p>
            <p className="mx-auto max-w-xl text-white/85 lg:mx-0">{site.heroText}</p>
            <div className="mt-7 grid gap-3 sm:flex sm:justify-center lg:justify-start">
              <Link href="/proposal" className="btn bg-brand text-center">Discuss Your Requirements →</Link>
              <Link href="/services" className="btn border border-white/60 text-center">Explore Our Services</Link>
            </div>
          </div>
        </section>
        <section aria-label="Company highlights" className="wrap relative -mt-5">
          <dl className="grid grid-cols-3 divide-x divide-pale rounded-xl bg-white py-5 text-center shadow-xl">
            {[["2005","Established"],["350+","Workforce"],["4","Service areas"]].map(([n,l]) => <div key={l} className="flex flex-col-reverse px-2"><dt className="text-[11px] font-semibold uppercase text-muted sm:text-xs">{l}</dt><dd className="text-2xl font-extrabold text-blue sm:text-4xl">{n}</dd></div>)}
          </dl>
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
          <Globe />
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
        <section className="bg-pale py-14" aria-labelledby="process">
          <div className="wrap"><h2 id="process" className="text-3xl">How We Work<span className="mt-2 block h-1 w-16 bg-brand" /></h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{[["Understand","We learn your business requirement."],["Propose","We discuss suitable solutions."],["Plan","We plan resources and delivery."],["Execute","We coordinate the work."],["Support","We keep communication and support going."]].map(([t,d],i) => (
              <li key={t} className="rounded-xl border-t-4 border-blue bg-white p-5 shadow-md"><b className="text-3xl text-brand">0{i+1}</b><h3 className="my-2 text-lg">{t}</h3><p className="text-sm">{d}</p></li>))}</ol></div>
        </section>
        <section className="bg-navy py-8 text-white" aria-labelledby="talk">
          <div className="wrap grid items-center gap-8 lg:grid-cols-2">
            <div><h2 id="talk" className="text-3xl !text-white sm:text-4xl">Let’s Discuss Your Business Requirement</h2><span className="mt-3 block h-1 w-16 bg-brand" />
              <p className="mt-4 text-white/85">Tell us the service you need, your country and the size of your team or project. We will get back to you.</p>
              <h3 className="mt-6 text-sm uppercase tracking-widest !text-[#8CC0EE]">What happens next</h3>
              <ol className="mt-3 grid gap-3">{[["We review your requirement","Service, location and team or project size."],["We get in touch","To understand the details and answer questions."],["We discuss a suitable solution","Scope and terms are agreed before work starts."]].map(([t,d],i) => (
                <li key={t} className="flex gap-3 rounded-xl border border-white/15 bg-white/5 p-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold">{i+1}</span><span><b className="block">{t}</b><span className="text-sm text-white/75">{d}</span></span></li>))}</ol>
              <ul className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">{["Recruitment","Offshore Staffing","BPO Services","IT Outsourcing"].map(x => <li key={x} className="rounded-full border border-white/30 px-3 py-1">{x}</li>)}</ul>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a href={`mailto:${site.email}`} className="rounded-xl bg-white/10 p-3"><span className="block text-xs uppercase text-white/70">Email</span><b className="contact-hl break-all text-sm">{site.email}</b></a>
                <a href={`tel:${site.phone.replace(/ /g, "")}`} className="rounded-xl bg-white/10 p-3"><span className="block text-xs uppercase text-white/70">Phone</span><b className="contact-hl text-sm">{site.phone}</b></a>
              </div>
            </div>
            <div className="w-full max-w-xl justify-self-end rounded-2xl bg-white p-4 text-ink shadow-2xl sm:p-5"><Enquiry type="Business enquiry" service="General Enquiry" /></div>
          </div>
        </section>
      </main>

  );
}
