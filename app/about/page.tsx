import Link from "next/link";
import Fx from "./fx";
import HeroMap from "../hero-map";
import Icon, { IconName } from "../svg-icon";
import { site } from "../site";
export const metadata = { title: "About Us" };
const stats = [[2005,"","Established"],[350,"+","Professionals"],[4,"","International markets mentioned"],[4,"","Core business verticals"]] as const;
const journey = [["2005","The Beginning","A-CONNEXION was founded with a vision to deliver professional recruitment solutions."],["Growth","Growing Across India","Expanded recruitment operations and partnerships with Indian organisations."],["Global","Beyond Borders","Extended business relationships into the USA, UK, Canada and Australia."],["Today","Workforce & Business Solutions","Recruitment, staffing, payroll management, BPO and IT-related business support."]];
const expertise: [string,string,string,IconName][] = [["Recruitment & Talent Acquisition","Sourcing, screening and shortlisting.","recruitment","people"],["Offshore Staffing & Workforce Management","Teams on our payroll, working on your projects.","offshore-staffing","globe"],["Payroll Management","Salary processing and records.","offshore-staffing","chart"],["Employee Background Verification","Checks that support hiring decisions.","recruitment","shield"],["Customer Service & BPO","Customer support and back office work.","bpo","head"],["IT Infrastructure & Software Development","Technology support and development.","it-outsourcing","code"]];
const pillars: [string,string,IconName][] = [["Quality","We focus on delivering professional recruitment and business support solutions.","gem"],["Commitment","We remain focused on understanding client requirements.","shield"],["Reliability","We value dependable business relationships and consistent support.","gear"],["Client Satisfaction","We aim to build long-term relationships through service and communication.","people"]];
const at = (lon: number, lat: number) => [(lon + 180) / 0.36, (90 - lat) / 0.36];
const india = at(78, 21);
const places = [["USA",-98,39],["UK",-2,54],["Canada",-105,57],["Australia",134,-25],["UAE",54,24],["Europe",12,49],["Singapore",104,1],["Philippines",122,13]] as const;
const label = "text-xs font-bold uppercase tracking-[0.25em] text-brand";
const big = "text-3xl md:text-5xl leading-tight";
export default function About() {
  const years = new Date().getFullYear() - 2005;
  return (<main className="overflow-hidden bg-white">
    <Fx />
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <HeroMap />
      <div className="wrap relative flex flex-col justify-center py-10 lg:min-h-[max(27rem,calc(100vh-13rem))]">
        <div className="max-w-2xl" data-reveal><p className="text-xs font-bold uppercase tracking-[0.25em] text-white/70"><span className="mr-3 inline-block h-0.5 w-10 bg-brand align-middle" />About A-CONNEXION | Established 2005</p>
          <h1 className="my-5 text-4xl leading-[1.08] !text-white sm:text-5xl xl:text-6xl">Building Connections.<br /><span className="text-[#8CC0EE]">Beyond Borders.</span></h1>
          <p className="max-w-lg text-white/85">From a recruitment agency to an international workforce and business solutions partner, our journey is driven by people, expertise and meaningful business connections.</p>
          <div className="mt-6 flex flex-wrap gap-3"><a href="#journey" className="btn bg-brand">Explore Our Journey</a><Link href="/proposal" className="btn border border-white/60">Discuss Your Requirements</Link></div></div>
        <div className="mt-8 max-w-xs self-start border border-white/30 bg-white/10 p-4 backdrop-blur-md"><p className="text-2xl font-extrabold">350+ Professionals</p><p className="text-xs text-white/80">Across Customer Service, Sales, Back Office, HR &amp; IT</p></div>
      </div>
    </section>

    <section className="wrap grid gap-12 py-20 lg:grid-cols-2">
      <div data-reveal><h2 className={big}>More Than Two Decades of Building Connections.</h2>
        <div className="relative mt-8 overflow-hidden bg-navy p-8 text-white shadow-2xl">
          <svg viewBox="0 0 200 200" className="absolute -right-16 -top-16 h-72 w-72" fill="none" aria-hidden="true">
            {[95,72,49].map(r => <circle key={r} cx="100" cy="100" r={r} stroke="#397CB5" strokeOpacity=".5" />)}
            <g className="orbit"><circle cx="100" cy="5" r="5" fill="#D71920" /><circle cx="28" cy="100" r="3" fill="#fff" /></g>
          </svg>
          <p className="relative text-xs font-bold uppercase tracking-[0.3em] text-white/70">Since 2005</p>
          <p className="relative mt-3 flex items-end gap-4"><span data-count={years} className="text-[7rem] font-extrabold leading-none md:text-[9rem]">{years}</span><span className="pb-3 text-xl font-bold leading-tight">Years of<br />Connections</span></p>
          <div className="relative mt-8 flex items-center gap-3 text-sm font-bold"><span>2005</span><span className="h-3 w-3 rounded-full bg-brand" /><span className="h-0.5 flex-1 bg-gradient-to-r from-brand to-sky" /><span className="h-3 w-3 rounded-full border-2 border-white" /><span>Today</span></div>
          <div className="relative mt-3 flex justify-between text-xs text-white/70"><span>Recruitment agency</span><span className="text-right">Workforce &amp; business solutions</span></div>
        </div></div>
      <div data-reveal className="grid gap-5 text-lg leading-relaxed">
        <p><b className="text-navy">Founded in 2005</b> by Akshay Arun Naik, A-CONNEXION set out to deliver professional <b className="text-blue">Recruitment &amp; Business Outsourcing</b> solutions.</p>
        <p>Starting as a small recruitment agency, we gradually expanded our operations, partnering with leading Indian organisations and serving recruitment requirements across the country.</p>
        <p>Our journey further extended into <b className="text-blue">International Markets</b>, working with clients across the USA, UK, Canada and Australia, successfully managing business operations with a workforce of over <b className="text-navy">350+ Professionals</b> across customer service, sales, back-office operations, HR, IT infrastructure and software development.</p>
        <p>Our expertise also includes international outsourcing, staffing, payroll management and employee background verification services.</p>
        <p className="border-l-4 border-brand pl-5">Today we continue to deliver recruitment and business support solutions with a strong focus on <b className="text-navy">Quality, Commitment &amp; Reliability</b>, and client satisfaction.</p>
      </div>
    </section>

    <section className="wrap pb-20" aria-labelledby="founder">
      <div data-reveal className="relative overflow-hidden border-t-4 border-brand bg-navy p-8 text-white shadow-2xl md:p-14">
        <span aria-hidden="true" className="absolute -right-4 -top-10 text-[10rem] font-extrabold leading-none text-white/5">2005</span>
        <p className="relative text-xs font-bold uppercase tracking-[0.35em] text-[#8CC0EE]">Our Founder</p>
        <h2 id="founder" className="relative mt-3 text-4xl !text-white md:text-6xl">Akshay Arun Naik</h2>
        <span className="mt-4 block h-1 w-20 bg-brand" />
        <p className="relative mt-6 max-w-3xl text-lg leading-relaxed md:text-xl">Founded <b className="text-[#8CC0EE]">A-CONNEXION in 2005</b> with a vision to deliver professional <b className="text-[#8CC0EE]">recruitment and business outsourcing solutions</b>.</p>
        <ul className="relative mt-8 flex flex-wrap gap-3 text-sm font-bold">{["Founder","Since 2005","Recruitment","Business Outsourcing"].map(x => <li key={x} className="rounded-full border border-white/30 bg-white/10 px-4 py-2">{x}</li>)}</ul>
      </div>
    </section>

    <section className="wrap grid gap-px pb-20 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([n,s,l]) => (
      <div key={l} className="border border-pale p-8 transition hover:-translate-y-1 hover:border-blue hover:shadow-xl"><p data-count={n} data-suffix={s} className="text-6xl font-extrabold text-navy">{n}{s}</p><p className="mt-3 text-xs font-bold uppercase tracking-widest text-muted">{l}</p></div>))}</section>

    <section id="journey" className="scroll-mt-28 bg-pale py-20"><div className="wrap"><p className={label}>Our journey</p><h2 className={big}>From 2005 to today</h2>
      <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-0">{journey.map(([y,t,d]) => (
        <li key={t} data-reveal className="relative border-l-2 border-blue pl-6 md:border-l-0 md:border-t-2 md:pl-0 md:pr-6 md:pt-8"><span className="absolute -left-[7px] top-0 h-3 w-3 rounded-full bg-brand md:-top-[7px] md:left-0" /><p className="text-3xl font-extrabold text-blue">{y}</p><h3 className="my-2 text-lg">{t}</h3><p>{d}</p></li>))}</ol></div></section>

    <section className="bg-navy py-20 text-white"><div className="wrap"><h2 className={`${big} !text-white`}>Local Expertise. International Connections.</h2>
      <p className="mt-4 max-w-xl">Supporting recruitment and business requirements across domestic and international markets.</p>
      <svg viewBox="0 40 1000 360" className="mt-8 w-full" role="img" aria-label="Map showing India, USA, UK, Canada, Australia, UAE, Europe, Singapore and Philippines">
        <image href="/img/world.svg" x="0" y="40" width="1000" height="360" />
        {places.map(([n,lon,lat]) => { const [x,y] = at(lon,lat); return <path key={n} className="route" fill="none" stroke="#fff" strokeOpacity=".7" d={`M${india} Q${(x+india[0])/2} ${Math.min(y,india[1])-70} ${x},${y}`} />; })}
        {[["India",78,21] as const, ...places].map(([n,lon,lat]) => { const [x,y] = at(lon,lat); return <g key={n}><circle className="pulse" cx={x} cy={y} r="11" fill="#D71920" opacity=".4" /><circle cx={x} cy={y} r="4" fill="#D71920" /><text x={x+10} y={y-8} fill="#fff" fontSize="15" fontWeight="700">{n}</text></g>; })}
      </svg>
      <p className="text-xs opacity-70">Markers show markets served, not office locations.</p></div></section>

    <section className="wrap py-20"><p className={label}>What we do</p><h2 className={big}>Our Expertise</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{expertise.map(([t,d,slug,i],n) => (
        <article key={t} data-reveal><Link href={`/services/${slug}`} className="group relative flex h-96 flex-col justify-end overflow-hidden bg-navy text-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
          <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110" style={{ backgroundImage: `url(/photos/card${n+1}.jpg), radial-gradient(rgba(255,255,255,.14) 1px, transparent 1.5px), linear-gradient(135deg,#245B91,#142D4E 70%)`, backgroundSize: "cover, 18px 18px, cover" }} />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent" />
          <span className="absolute right-5 top-2 text-7xl font-extrabold text-white/15">0{n+1}</span>
          <span className="absolute left-6 top-6 border border-white/30 bg-white/10 p-3 backdrop-blur"><Icon n={i} className="h-10 w-10" /></span>
          <div className="relative p-6"><span className="mb-3 block h-1 w-10 bg-brand transition-all group-hover:w-24" /><h3 className="text-2xl !text-white">{t}</h3><p className="my-3 text-white/80">{d}</p><span className="font-semibold">Explore Service →</span></div></Link></article>))}</div></section>

    <section className="bg-navy py-20 text-white"><div className="wrap"><h2 className={`${big} !text-white`}>Our Commitment</h2>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{pillars.map(([t,d,i]) => (
        <div key={t} data-reveal className="border-t-2 border-brand pt-6"><Icon n={i} className="h-10 w-10" /><h3 className="my-3 text-xl uppercase !text-white">{t}</h3><p className="opacity-80">{d}</p></div>))}</div></div></section>

    <section className="wrap py-20" aria-labelledby="working"><h2 id="working" className={big}>Working With Us</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{[["Clear scope","We discuss your requirement and agree what is included before work starts."],["Written terms","Roles, responsibilities, timelines and charges are set out in an agreement."],["Data handling","Enquiry and candidate data is used only for the purpose it was shared. Specific security requirements can be set in your contract."]].map(([t,d]) => (
        <div key={t} className="border-t-4 border-blue bg-pale p-6"><h3 className="text-xl">{t}</h3><p className="mt-2">{d}</p></div>))}</div>
      <div className="mt-6 flex flex-wrap gap-5 font-semibold text-blue underline"><Link href="/privacy">Privacy Policy</Link><Link href="/candidate-data">Candidate Data Policy</Link><Link href="/terms">Terms</Link></div></section>

    <section className="bg-pale py-24 text-center"><div className="wrap" data-reveal><h2 className={big}>Let’s Build Something Great Together.</h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg">Looking for recruitment, offshore staffing, BPO or IT outsourcing support? Let’s discuss your business requirements.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4"><Link href="/proposal" className="btn bg-brand text-white">Discuss Your Requirements</Link><Link href="/contact" className="btn bg-navy text-white">Contact Our Team</Link></div>
      <a href={`mailto:${site.email}`} className="mt-6 inline-block font-semibold text-blue underline">{site.email}</a></div></section>
  </main>);
}
