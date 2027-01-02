"use client";
import { useFormStatus } from "react-dom";
export default function Submit() {
  const { pending } = useFormStatus();
  return <button disabled={pending} className="btn bg-brand text-white disabled:opacity-60 sm:col-span-2">{pending ? "Sending..." : "Submit Application"}</button>;
}
