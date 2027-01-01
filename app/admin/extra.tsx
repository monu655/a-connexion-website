import { query } from "../db";
import { getSettings, settingFields } from "../settings";
import { addPhoto, deletePhoto, saveSettings } from "./actions";
const panel = "rounded-xl bg-white p-5 shadow-sm", box = "mt-1 w-full rounded-lg border border-slate-300 p-2";
export default async function Extra({ tab }: { tab: string }) {
  if (tab === "backup") return <div className={`${panel} flex flex-wrap gap-3`}>{["jobs","applications","enquiries"].map(t => <a key={t} href={`/admin/export?type=${t}`} className="btn bg-navy text-white">Download {t}</a>)}</div>;
  if (tab === "settings") { const s = await getSettings(); return <form action={saveSettings} className={`${panel} grid max-w-2xl gap-3`}><p className="text-sm text-muted">Leave a box empty to use the original value.</p>
    {settingFields.map(([k,l]) => <label key={k}>{l}<input name={k} defaultValue={s[k]} maxLength={300} className={box} /></label>)}<button className="btn bg-navy text-white">Save</button></form>; }
  if (tab !== "photos") return null;
  const photos = await query("SELECT id, title FROM photos ORDER BY id DESC");
  return (<><form action={addPhoto} className={`${panel} mb-4 grid max-w-2xl gap-3`}><label>Caption<input name="title" required maxLength={100} className={box} /></label>
    <label>Photo (JPG, PNG or WebP, max 3 MB)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp" required className={box} /></label><button className="btn bg-navy text-white">Upload</button></form>
    <div className="grid gap-3 sm:grid-cols-3">{photos.map(p => <form key={p.id} action={deletePhoto} className={panel}><img src={`/photo/${p.id}`} alt={p.title} className="h-32 w-full object-cover" /><p className="my-2 font-semibold">{p.title}</p><input type="hidden" name="id" value={p.id} /><details><summary className="text-brand">Delete</summary><button className="btn bg-brand text-white">Yes, delete</button></details></form>)}</div></>);
}
