import Link from "next/link";
import { notFound } from "next/navigation";
import { openJobs } from "../../db";
import { siteUrl } from "../../url";
import ApplyForm from "../apply-form";
type P = { params: Promise<{ id: string }>; searchParams: Promise<{ err?: string }> };
const find = async (p: P["params"]) => { const { id } = await p; return (await openJobs()).find(j => j.id === Number(id)); };
export async function generateMetadata({ params }: P) { const j = await find(params); return { title: j ? `${j.title} - ${j.location}` : "Job" }; }
export default async function Job({ params, searchParams }: P) {
  const j = await find(params);
  if (!j) notFound();
  const { err } = await searchParams;
  const share = `https://wa.me/?text=${encodeURIComponent(`${j.title} - ${j.location}\n${siteUrl}/careers/${j.id}`)}`;
  return (<main className="wrap max-w-3xl py-10"><Link href="/careers" className="text-blue underline">← All jobs</Link>
    <h1 className="mt-4 text-3xl">{j.title}</h1><p className="mt-2 font-semibold">{[j.category, j.location, j.type, j.experience, j.salary].filter(Boolean).join(" | ")}</p>
    <a href={share} target="_blank" rel="noreferrer" className="btn mt-4 bg-[#25D366] text-white">Share on WhatsApp</a>
    {[["Description",j.description],["Responsibilities",j.responsibilities],["Skills",j.skills],["Qualification",j.qualification],["Openings",j.openings],["Apply by",j.deadline]].map(([l,v]) => v && <section key={l} className="mt-5"><h2 className="text-lg">{l}</h2><p className="whitespace-pre-line">{v}</p></section>)}
    <section className="mt-8 rounded-xl bg-white p-5 shadow"><h2 className="text-xl">Apply Now</h2>
      {err && <p role="alert" className="mt-2 font-semibold text-brand">{err === "cv" ? "Please upload a PDF or Word CV under 3 MB." : "Wrong answer to the security question. Please try again."}</p>}
      <ApplyForm id={j.id} /></section></main>);
}
