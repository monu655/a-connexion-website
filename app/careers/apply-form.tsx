import { apply } from "./apply";
import Captcha from "../captcha";
import Submit from "../submit";
import { Consent } from "../policy";
const box = "field";
export default function ApplyForm({ id }: { id: number }) {
  return (<form action={apply} className="mt-3 grid w-full max-w-xl gap-3 rounded-xl border border-slate-200 bg-pale p-4 text-[13px] font-semibold text-navy sm:grid-cols-2"><input type="hidden" name="id" value={id} />
    <label>Full name *<input name="name" required autoComplete="name" className={box} /></label>
    <label>Email *<input name="email" type="email" required autoComplete="email" className={box} /></label>
    <label>Phone<input name="phone" type="tel" autoComplete="tel" className={box} /></label>
    <label>Experience<input name="message" placeholder="e.g. 2 years, React" className={box} /></label>
    <label className="sm:col-span-2">Upload CV * (PDF or Word, max 3 MB)<input name="cv" type="file" accept=".pdf,.doc,.docx" required className="mt-1 block w-full rounded-lg border-2 border-dashed border-blue bg-white p-1.5 text-xs file:mr-3 file:rounded-full file:border-0 file:bg-navy file:px-3 file:py-1 file:text-white" /></label>
    <Captcha /><Consent />
    <Submit /></form>);
}
