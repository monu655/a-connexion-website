"use client";
import { useEffect, useState } from "react";
import { challenge } from "./captcha-action";
export default function Captcha({ round }: { round?: unknown }) {
  const [c, setC] = useState({ q: "", token: "" });
  useEffect(() => { challenge().then(setC); }, [round]);
  return (<label className="col-span-full block text-sm font-semibold">Security question: what is {c.q || "..."} ?
    <input name="captcha" inputMode="numeric" required autoComplete="off" className="mt-1 block w-28 rounded-lg border border-slate-300 bg-white p-2 text-ink" />
    <input type="hidden" name="captchaToken" value={c.token} /></label>);
}
