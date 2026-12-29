import Enquiry from "../enquiry";
import { site } from "../site";
const address = "Arenja Arcade Complex, Office No-112, Sec-17, Next to Kshir Sagar Hotel, Above Domino’s Pizza, Vashi, Navi Mumbai - 400704, India.";
const map = encodeURIComponent("Arenja Arcade, Sector 17, Vashi, Navi Mumbai 400704");
const card = "border-t-4 border-blue bg-white p-6 shadow-xl transition hover:-translate-y-1";
export default function Contact() {
  return (<main>
    <section className="bg-navy pb-28 pt-14 text-white"><div className="wrap"><p className="text-xs font-bold uppercase tracking-[0.3em] text-white/70">Contact Us</p>
      <h1 className="mt-3 text-4xl !text-white sm:text-5xl">Let’s Talk About<br /><span className="text-[#8CC0EE]">Your Requirements.</span></h1><span className="mt-4 block h-1 w-20 bg-brand" /></div></section>
    <div className="wrap relative -mt-16 grid gap-4 md:grid-cols-3">
      <div className={card}><h2 className="text-lg">Email Us</h2><a href={`mailto:${site.email}`} className="mt-2 block break-all font-semibold text-blue underline">{site.email}</a></div>
      <div className={card}><h2 className="text-lg">Visit Our Office</h2><p className="mt-2 text-sm">{address}</p></div>
      <div className={card}><h2 className="text-lg">{site.phone ? "Call Us" : "Request a Callback"}</h2>{site.phone ? <a href={`tel:${site.phone}`} className="mt-2 block font-semibold text-blue">{site.phone}</a> : <p className="mt-2 text-sm">Send your number with the form and ask for a callback.</p>}</div>
    </div>
    <div className="wrap grid gap-8 py-14 lg:grid-cols-[1.2fr_1fr]">
      <div className="bg-white p-6 shadow-md"><h2 className="mb-5 text-2xl">Send an Enquiry</h2><Enquiry type="Contact enquiry" service="General Enquiry" /></div>
      <div className="flex min-h-96 flex-col shadow-md"><iframe title="Office location map" src={`https://www.google.com/maps?q=${map}&output=embed`} className="w-full flex-1" loading="lazy" />
        <a href={`https://www.google.com/maps/search/?api=1&query=${map}`} target="_blank" rel="noreferrer" className="bg-navy p-4 text-center font-semibold text-white">Get Directions →</a></div>
    </div>
  </main>);
}
