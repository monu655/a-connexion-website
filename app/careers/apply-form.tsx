import { apply } from "./apply";
import Captcha from "../captcha";
import Submit from "../submit";
import { Consent } from "../policy";
const box = "mt-1 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm font-normal text-ink focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/30";
export default function ApplyForm({ id }: { id: number }) {
  return (<form action={apply} className="mt-3 grid gap-3 rounded-xl bg-pale p-4 text-sm font-semibold text-navy sm:grid-cols-2"><input type="hidden" name="id" value={id} />
    <label>Full name<input name="name" required autoComplete="name" className={box} /></label>
    <label>Email<input name="email" type="email" required autoComplete="email" className={box} /></label>
    <label className="sm:col-span-2">Phone<input name="phone" type="tel" autoComplete="tel" className={box} /></label>
    <label className="sm:col-span-2">Your experience<textarea name="message" rows={3} className={box} /></label>
    <label className="sm:col-span-2">Upload CV (PDF or Word, max 3 MB)<input name="cv" type="file" accept=".pdf,.doc,.docx" required className="mt-1 block w-full rounded-lg border-2 border-dashed border-blue bg-white p-3 text-sm file:mr-3 file:rounded-full file:border-0 file:bg-navy file:px-4 file:py-2 file:text-white" /></label>
    <Captcha /><Consent />
    <Submit /></form>);
}
