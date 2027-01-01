import { Page } from "./ui";
import { site } from "./site";
export default function Policy({ title, sections }: { title: string; sections: [string, string[]][] }) {
  return (<Page title={title} intro="A-CONNEXION Tech International. Last updated: January 2027.">
    <div className="max-w-3xl">{sections.map(([h, ps]) => <section key={h} className="mb-8"><h2 className="mb-2 text-xl">{h}</h2>{ps.map(p => <p key={p} className="mb-2 leading-relaxed">{p}</p>)}</section>)}
      <h2 className="mb-2 text-xl">Contact and grievances</h2>
      <p>Email <a className="text-blue underline" href={`mailto:${site.email}`}>{site.email}</a>, call {site.phone}, or write to Arenja Arcade Complex, Office No-112, Sec-17, Vashi, Navi Mumbai - 400704, India.</p></div>
  </Page>);
}
export function Consent() {
  return <p className="col-span-full text-xs opacity-80">By submitting, you agree that we may use these details to respond to you, as described in our <a href="/privacy" target="_blank" className="underline">Privacy Policy</a>.</p>;
}
