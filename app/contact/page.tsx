import Enquiry from "../enquiry";
import { site } from "../site";
import { whatsappPath, gmailPath } from "../brand-icons";
const address = "Arenja Arcade Complex, Office No-112, Sec-17, Next to Kshir Sagar Hotel, Above Domino’s Pizza, Vashi, Navi Mumbai - 400704, India.";
const map = encodeURIComponent("Arenja Arcade, Sector 17, Vashi, Navi Mumbai 400704");
const card = "border-t-4 border-blue bg-white p-6 shadow-xl transition hover:-translate-y-1";
export default function Contact() {
  return (<main>
    <section className="bg-navy pb-28 pt-14 text-white"><div className="wrap"><p className="text-xs font-bold uppercase tracking-[0.3em] text-white/70">Contact Us</p>
      <h1 className="mt-3 text-4xl !text-white sm:text-5xl">Let’s Talk About<br /><span className="text-[#8CC0EE]">Your Requirements.</span></h1><span className="mt-4 block h-1 w-20 bg-brand" /></div></section>
    <div className="wrap relative -mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[["Call Us", site.phone, `tel:${site.phone.replace(/ /g, "")}`, "Call now", "#1A73E8", "M6.600 10.800a15 15 0 006.600 6.600l2.200-2.200c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.600 0 1 .4 1 1V20c0 .600-.4 1-1 1A17 17 0 013 4c0-.600.4-1 1-1h3.500c.600 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.3 0 .7-.2 1z"],
        ["WhatsApp", "Chat with us", `https://wa.me/${site.whatsapp}`, "Open WhatsApp", "#25D366", whatsappPath],
        ["Email Us", site.email, `mailto:${site.email}`, "Send email", "#EA4335", gmailPath],
        ["Visit Our Office", "Vashi, Navi Mumbai - 400704", `https://www.google.com/maps/search/?api=1&query=${map}`, "Get directions", "#F97316", "M12 2a7 7 0 00-7 7c0 5.200 7 13 7 13s7-7.800 7-13a7 7 0 00-7-7zm0 9.500a2.500 2.500 0 110-5 2.500 2.500 0 010 5z"]].map(([title, text, href, action, color, d]) => (
        <a key={title} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={`${card} flex flex-col`} style={{ borderTopColor: color }}>
          <span className="mb-4 grid h-14 w-14 place-items-center rounded-full text-white" style={{ background: color }}><svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true"><path d={d} /></svg></span>
          <h2 className="text-lg">{title}</h2><p className="mt-2 break-all text-sm">{text}</p><span className="mt-auto pt-4 font-bold text-navy underline decoration-2 underline-offset-4" style={{ textDecorationColor: color }}>{action} →</span></a>))}
    </div>
    <div className="wrap grid gap-8 py-14 lg:grid-cols-[1.2fr_1fr]">
      <div className="bg-white p-6 shadow-md"><h2 className="text-2xl">Send an Enquiry</h2><p className="mb-5 mt-1 text-sm text-muted">{address}</p><Enquiry type="Contact enquiry" service="General Enquiry" /></div>
      <div className="flex min-h-96 flex-col shadow-md"><iframe title="Office location map" src={`https://www.google.com/maps?q=${map}&output=embed`} className="w-full flex-1" loading="lazy" />
        <a href={`https://www.google.com/maps/search/?api=1&query=${map}`} target="_blank" rel="noreferrer" className="bg-navy p-4 text-center font-semibold text-white">Get Directions →</a></div>
    </div>
  </main>);
}
export const metadata = { title: "Contact Us" };
