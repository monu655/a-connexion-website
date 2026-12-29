"use client";
import { useRef, useState } from "react";
export type Item = { title: string; cat: string; src?: string };
export default function Grid({ items }: { items: Item[] }) {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<Item | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  return (<>
    <div className="mb-8 flex flex-wrap gap-2">{["All", ...new Set(items.map(i => i.cat))].map(c => <button key={c} onClick={() => setCat(c)} aria-pressed={c===cat} className={`rounded-full border px-5 py-2 text-sm font-semibold ${c===cat ? "border-navy bg-navy text-white" : "border-slate-300 bg-white hover:border-blue"}`}>{c}</button>)}</div>
    <div className="grid auto-rows-[15rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.filter(i => cat==="All" || i.cat===cat).map((i,n) => (
      <button key={i.title} disabled={!i.src} onClick={() => { setOpen(i); ref.current?.showModal(); }} className={`group relative overflow-hidden bg-gradient-to-br from-blue to-navy text-left text-white ${n%5===0 ? "lg:col-span-2" : ""}`}>
        {i.src ? <img src={i.src} alt={i.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" /> : <span className="absolute inset-0 grid place-items-center text-sm text-white/50">Photo coming soon</span>}
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy to-transparent p-4 pt-12"><span className="mb-2 block h-0.5 w-8 bg-brand transition-all group-hover:w-20" /><b>{i.title}</b></span>
      </button>))}</div>
    <dialog ref={ref} className="m-auto max-w-[92vw] bg-navy p-3 text-white backdrop:bg-black/80">
      {open?.src && <img src={open.src} alt={open.title} className="max-h-[75vh] w-auto" />}
      <div className="flex justify-between gap-6 pt-3"><b>{open?.title}</b><button onClick={() => ref.current?.close()}>Close ✕</button></div>
    </dialog>
  </>);
}
