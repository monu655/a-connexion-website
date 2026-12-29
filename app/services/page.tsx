import Link from "next/link";
import { Page, card } from "../ui";
import { services } from "../data";
export default function Services() {
  return (<Page title="Services" intro="Talent, workforce, customer operations and technology support.">
    <div className="grid gap-4 md:grid-cols-2">{services.map(s => (
      <Link key={s.slug} href={`/services/${s.slug}`} className={card}><h2 className="text-xl">{s.title}</h2><p className="mt-2 text-sm">{s.items.join(", ")}</p></Link>))}</div>
  </Page>);
}
