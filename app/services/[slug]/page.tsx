import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "../../data";
import { content } from "../../content";
import { site } from "../../site";
import { card } from "../../ui";
import Icon from "../../svg-icon";
import Enquiry from "../../enquiry";
import { depth } from "../../depth";
import Offshore from "../../offshore";
const icons = { recruitment: "people", "offshore-staffing": "people", bpo: "head", "it-outsourcing": "code" } as const;
const H = ({ children }: { children: React.ReactNode }) => <h2 className="mb-4 mt-10 text-2xl">{children}<span className="mt-2 block h-1 w-16 bg-brand" /></h2>;
export default async function Service({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ type?: string }> }) {
  const { slug } = await params;
  const { type } = await searchParams;
  const s = services.find(x => x.slug === slug), c = content[slug];
  if (!s || !c) notFound();
  const d = depth[slug];
  const t = type === "Callback request" ? type : type === "Team contact" ? type : "Requirement";
  const buttons = (<div className="mt-5 flex flex-wrap gap-3">{[["Discuss Your Requirements","Requirement","bg-brand text-white"],["Request a Callback","Callback request","bg-blue text-white"],["Contact Our Team","Team contact","border border-navy bg-white text-navy"]].map(([l,v,k]) =>
    <Link key={v} href={`?type=${encodeURIComponent(v)}#enquiry`} className={`btn ${k}`}>{l}</Link>)}</div>);
  const list = (items: string[]) => <ul className="grid gap-3 sm:grid-cols-3">{items.map(x => <li key={x} className={`${card} font-semibold`}>✔ {x}</li>)}</ul>;
  return (<main>
    <section className="bg-pale"><div className="wrap grid items-center gap-6 py-10 lg:grid-cols-2">
      <div><span className="text-blue"><Icon n={icons[slug as keyof typeof icons]} className="h-12 w-12" /></span><h1 className="my-3 text-4xl">{s.title}</h1><p className="text-lg">{c.intro}</p>{buttons}</div>
      <img src={`/img/${slug}.svg`} alt="" className="w-full max-w-lg justify-self-center rounded-2xl shadow-lg" /></div></section>
    <div className="wrap pb-10">
      {slug === "offshore-staffing" && <Offshore />}
      <H>Challenges We Help With</H><ul className="grid gap-3 md:grid-cols-3">{d.challenges.map(x => <li key={x} className="rounded-xl border-l-4 border-brand bg-white p-5 font-semibold shadow">{x}</li>)}</ul>
      <H>Capabilities</H><div className="grid gap-4 md:grid-cols-2">{d.areas.map(([a,b]) => <div key={a} className={card}><h3 className="text-lg">{a}</h3><p className="mt-1">{b}</p></div>)}</div>
      <H>What We Offer</H><p>Choose <b>one service</b> or combine several. The final <b>scope</b> is confirmed with you before work starts.</p>
      <ul className="mt-4 grid list-disc gap-2 pl-5 sm:grid-cols-2">{s.items.map(x => <li key={x}><b>{x}</b></li>)}</ul>
      {c.note && <><H>Understand the Models</H><dl className="grid gap-3 md:grid-cols-2">{c.note.map(([a,b]) => <div key={a} className={card}><dt className="font-bold text-navy">{a}</dt><dd>{b}</dd></div>)}</dl>
        <p className="mt-3 text-sm">Employment, payroll, tax and benefit responsibilities depend on the contract and the law of the country concerned.</p></>}
      <H>How Our Service Works</H><ol className="grid gap-3 md:grid-cols-5">{c.steps.map((x,n) => <li key={x} className={card}><b className="text-2xl text-brand">{n+1}</b><p className="font-semibold">{x}</p></li>)}</ol>
      {slug !== "offshore-staffing" && <><H>Business Benefits</H>{list(c.benefits)}</>}
      <H>Who Can Benefit?</H>{list(c.who)}
      <H>Example Requirements</H><div className="grid gap-4 md:grid-cols-3">{d.uses.map(([a,b]) => <div key={a} className="rounded-xl bg-navy p-5 text-white"><h3 className="text-lg !text-white">{a}</h3><p className="mt-1 text-white/85">{b}</p></div>)}</div>
      <H>What to Share With Us</H><ul className="grid gap-2 sm:grid-cols-2">{d.share.map(x => <li key={x} className="rounded-lg bg-pale px-4 py-3 font-semibold">✔ {x}</li>)}</ul>
      <H>Related Services</H><div className="flex flex-wrap gap-3">{services.filter(x => x.slug !== slug).map(x => <Link key={x.slug} href={`/services/${x.slug}`} className="btn border border-navy bg-white text-navy">{x.title} →</Link>)}</div>
      <H>Frequently Asked Questions</H>{c.faq.map(([q,a]) => <details key={q} className={`${card} mb-2`}><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-2">{a}</p></details>)}
      <section id="enquiry" className="mt-12 scroll-mt-24 overflow-hidden rounded-2xl border-t-4 border-brand bg-white shadow-2xl lg:grid lg:grid-cols-[1fr_1.5fr]">
        <div className="bg-navy p-6 text-white sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/70">Contact and Enquiry</p>
          <h2 className="mt-3 text-3xl !text-white">Let’s Discuss Your Requirement</h2><span className="mt-3 block h-1 w-16 bg-brand" />
          <p className="mt-4 text-white/85">You are enquiring about <b className="text-[#8CC0EE]">{s.title}</b>.</p>
          <a href={`mailto:${site.email}`} className="mt-6 block rounded-xl border border-white/20 bg-white/10 p-4"><span className="block text-xs font-bold uppercase text-white/70">Email us</span><b className="contact-hl break-all">{site.email}</b></a>
          {site.phone && <a href={`tel:${site.phone}`} className="mt-3 block rounded-xl border border-white/20 bg-white/10 p-4"><span className="block text-xs font-bold uppercase text-white/70">Call us</span><b className="contact-hl">{site.phone}</b></a>}
          <div className="mt-3 rounded-xl border border-white/20 bg-white/10 p-4"><span className="block text-xs font-bold uppercase text-white/70">Office</span>Vashi, Navi Mumbai - 400704, India</div>
        </div>
        <div className="p-5 sm:p-8"><h3 className="mb-4 text-xl">Send your details</h3><Enquiry key={t+slug} type={t} service={s.title} /></div>
      </section>
    </div>
    <section className="border-t-4 border-brand bg-navy py-14 text-center text-white">
      <div className="wrap">
        <h2 className="text-2xl uppercase !text-white sm:text-4xl">Let’s Build a Successful Partnership</h2>
        <span className="mx-auto mt-3 block h-1 w-20 bg-brand" />
        <p className="mx-auto mt-6 max-w-3xl text-lg font-semibold">Whether you need dedicated IT professionals on our payroll or a complete software development solution, A-CONNEXION is ready to deliver.</p>
        <p className="mx-auto mt-4 max-w-3xl text-white/85">We invite international businesses to share their requirements with us and explore the advantages of outsourcing to India through a reliable, experienced and cost-effective partner.</p>
        <p className="mx-auto mt-6 max-w-3xl border-y border-white/20 py-4 text-xl font-extrabold text-[#8CC0EE] sm:text-2xl">A-CONNEXION – Your Extended Workforce. Your Technology Partner.</p>
        <Link href="?type=Requirement#enquiry" className="btn mt-6 bg-brand">Share Your Requirements →</Link>
      </div>
    </section>
  </main>);
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: services.find(x => x.slug === slug)?.title, description: content[slug]?.intro };
}
