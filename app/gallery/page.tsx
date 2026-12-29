import { existsSync, readdirSync } from "node:fs";
import { Page } from "../ui";
import Grid, { Item } from "./grid";
export const dynamic = "force-dynamic";
const slots = [["Indian Corporate Office","Office"],["Recruitment Professionals","Recruitment"],["HR Interview Process","Recruitment"],["Indian Call Centre Team","BPO"],["Customer Support Operations","BPO"],["Software Development Team","IT"],["Corporate Business Meeting","Meetings"],["Professional Teamwork","Team"],["Modern Office Workspace","Office"],["Business Discussion and Planning","Meetings"]];
export default function Gallery() {
  const files = existsSync("public/gallery") ? readdirSync("public/gallery").filter(f => /\.(jpe?g|png|webp|avif)$/i.test(f)) : [];
  const used = new Set<string>();
  const items: Item[] = slots.map(([title, cat], n) => {
    const f = files.find(x => new RegExp(`^g${n+1}\\.`, "i").test(x));
    if (f) used.add(f);
    return { title, cat, src: f && `/gallery/${f}` };
  });
  files.filter(f => !used.has(f)).forEach(f => items.push({ title: f.replace(/\.\w+$/, "").replace(/[-_]+/g, " "), cat: "More", src: `/gallery/${encodeURIComponent(f)}` }));
  return (<Page title="Gallery" intro="Workplace, recruitment, customer operations and technology."><Grid items={items} /></Page>);
}
