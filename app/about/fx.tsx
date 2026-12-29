"use client";
import { useEffect } from "react";
export default function Fx() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement; io.unobserve(el); el.classList.add("in");
      const end = Number(el.dataset.count); if (!end) return;
      const from = end > 1000 ? end - 40 : 0, suf = el.dataset.suffix ?? "", t0 = performance.now();
      const tick = (t: number) => { const p = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(from + (end - from) * p) + suf; if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), { threshold: 0.15 });
    document.querySelectorAll<HTMLElement>("[data-reveal],[data-count]").forEach(el => { if (el.dataset.reveal !== undefined) el.classList.add("reveal"); io.observe(el); });
    return () => io.disconnect();
  }, []);
  return null;
}
