import { query } from "../db";
import { existsSync, readdirSync } from "node:fs";
import Grid, { Item } from "./grid";
export const dynamic = "force-dynamic";
const slots = [["Indian Corporate Office","Office"],["Recruitment Professionals","Recruitment"],["HR Interview Process","Recruitment"],["Indian Call Centre Team","BPO"],["Customer Support Operations","BPO"],["Software Development Team","IT"],["Corporate Business Meeting","Meetings"],["Professional Teamwork","Team"],["Modern Office Workspace","Office"],["Business Discussion and Planning","Meetings"]];
export default async function Gallery() {
  const uploaded = await query("SELECT id, title FROM photos ORDER BY id DESC");
  const files = existsSync("public/gallery") ? readdirSync("public/gallery").filter(f => /\.(jpe?g|png|webp|avif)$/i.test(f)) : [];
  const used = new Set<string>();
  const items: Item[] = slots.map(([title, cat], n) => {
    const f = files.find(x => new RegExp(`^g${n+1}\\.`, "i").test(x));
    if (f) used.add(f);
    return { title, cat, src: f ? `/gallery/${f}` : `/img/gallery/g${n+1}.svg` };
  });
  files.filter(f => !used.has(f)).forEach(f => items.push({ title: f.replace(/\.\w+$/, "").replace(/[-_]+/g, " "), cat: "More", src: `/gallery/${encodeURIComponent(f)}` }));
  items.unshift(...uploaded.map(p => ({ title: String(p.title), cat: "Photos", src: `/photo/${p.id}` })));
  return (<main className="bg-[#0B1C33] pb-20 text-white">
    <section className="wrap py-14 text-center"><p className="text-xs font-bold uppercase tracking-[0.35em] text-[#8CC0EE]">A-CONNEXION in focus</p>
      <h1 className="mt-4 text-5xl !text-white sm:text-7xl">Our <span className="bg-gradient-to-r from-[#8CC0EE] to-white bg-clip-text text-transparent">Gallery</span></h1>
      <span className="mx-auto mt-5 block h-1 w-24 bg-brand" /><p className="mt-5 text-white/75">Workplace, recruitment, customer operations and technology.</p></section>
    <div className="wrap"><Grid items={items} /></div>
  </main>);
}
export const metadata = { title: "Gallery" };
