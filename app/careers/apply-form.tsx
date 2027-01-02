import { apply } from "./apply";
import Captcha from "../captcha";
import Submit from "../submit";
import { Consent } from "../policy";
const box = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-normal text-ink focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/30";
export default function ApplyForm({ id }: { id: number }) {
  return (<form action={apply} className="mt-3 grid w-full max-w-xl gap-x-3 gap-y-2 rounded-xl border border-slate-200 bg-pale p-3 text-xs font-semibold text-navy sm:grid-cols-2"><input type="hidden" name="id" value={id} />
    <label>Full name<input name="name" required autoComplete="name" className={box} /></label>
    <label>Email<input name="email" type="email" required autoComplete="email" className={box} /></label>
    <label>Phone<input name="phone" type="tel" autoComplete="tel" className={box} /></label>
    <label>Experience<input name="message" placeholder="e.g. 2 years, React" className={box} /></label>
    <label className="sm:col-span-2">Upload CV (PDF or Word, max 3 MB)<input name="cv" type="file" accept=".pdf,.doc,.docx" required className="mt-1 block w-full rounded-lg border-2 border-dashed border-blue bg-white p-1.5 text-xs file:mr-3 file:rounded-full file:border-0 file:bg-navy file:px-3 file:py-1 file:text-white" /></label>
    <Captcha /><Consent />
    <Submit /></form>);
}
