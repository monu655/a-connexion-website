import { apply } from "./apply";
import Captcha from "../captcha";
import { Consent } from "../policy";
const box = "rounded-lg border border-slate-300 bg-white p-2";
export default function ApplyForm({ id }: { id: number }) {
  return (<form action={apply} className="mt-3 grid gap-2"><input type="hidden" name="id" value={id} />
    <input name="name" required placeholder="Name" aria-label="Name" className={box} /><input name="email" type="email" required placeholder="Email" aria-label="Email" className={box} />
    <input name="phone" placeholder="Phone" aria-label="Phone" className={box} /><textarea name="message" placeholder="Your experience" aria-label="Your experience" className={box} />
    <label className="text-sm font-semibold">Upload CV (PDF or Word, max 3 MB)<input name="cv" type="file" accept=".pdf,.doc,.docx" required className={box + " mt-1 w-full"} /></label>
    <Captcha /><Consent /><button className="btn bg-blue text-white">Submit</button></form>);
}
