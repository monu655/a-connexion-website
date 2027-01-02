"use client";
import { useEffect, useState } from "react";
import { challenge } from "./captcha-action";
export default function Captcha({ round }: { round?: unknown }) {
  const [token, setToken] = useState("");
  useEffect(() => { challenge().then(setToken); }, [round]);
  return (<><input type="hidden" name="formToken" value={token} /><input name="company_site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" /></>);
}
