"use client";
import { useEffect, useRef } from "react";
import { land } from "./land";
const RAD = Math.PI / 180, TILT = 22 * RAD;
const vec = (lon: number, lat: number) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
const home = vec(78, 21);
const places: [string, number, number][] = [["USA",-98,39],["UK",-2,54],["Canada",-106,58],["Australia",134,-25],["UAE",54,24],["Europe",12,49],["Singapore",104,1],["Philippines",122,13]];
export default function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!, c = el.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, seen = true;
    const draw = (ms: number) => {
      const size = el.clientWidth, ratio = window.devicePixelRatio || 1;
      if (el.width !== Math.round(size * ratio)) el.width = el.height = Math.round(size * ratio);
      c.setTransform(ratio, 0, 0, ratio, 0, 0); c.clearRect(0, 0, size, size);
      const mid = size / 2, r = size * 0.39, spin = still ? -55 * RAD : -55 * RAD - ms * 0.00012;
      const view = ([x, y, z]: number[], lift = 1) => {
        const xr = x * Math.cos(spin) + z * Math.sin(spin), zr = z * Math.cos(spin) - x * Math.sin(spin);
        const yr = y * Math.cos(TILT) - zr * Math.sin(TILT), depth = y * Math.sin(TILT) + zr * Math.cos(TILT);
        return { x: mid + xr * r * lift, y: mid - yr * r * lift, z: depth, show: depth > 0 || Math.hypot(xr, yr) * lift > 1 };
      };
      const dot = (x: number, y: number, rad: number, color: string, glow = 0) => { c.beginPath(); c.arc(x, y, rad, 0, 7); c.fillStyle = color; c.shadowColor = color; c.shadowBlur = glow; c.fill(); c.shadowBlur = 0; };
      const halo = c.createRadialGradient(mid, mid, r * 0.9, mid, mid, r * 1.28);
      halo.addColorStop(0, "rgba(80,170,255,.55)"); halo.addColorStop(1, "rgba(80,170,255,0)"); dot(mid, mid, r * 1.28, "transparent");
      c.fillStyle = halo; c.fill();
      const sea = c.createRadialGradient(mid - r * 0.4, mid - r * 0.45, r * 0.1, mid, mid, r);
      sea.addColorStop(0, "#397CB5"); sea.addColorStop(1, "#0B1C33");
      c.beginPath(); c.arc(mid, mid, r, 0, 7); c.fillStyle = sea; c.fill();
      for (const [lon, lat] of land) { const p = view(vec(lon, lat)); if (p.z > 0) dot(p.x, p.y, size * 0.0042 * (0.5 + p.z * 0.7), `rgba(210,235,255,${0.25 + p.z * 0.7})`); }
      places.forEach(([name, lon, lat], n) => {
        const end = vec(lon, lat), angle = Math.acos(home[0] * end[0] + home[1] * end[1] + home[2] * end[2]);
        const at = (t: number) => view(home.map((h, i) => (Math.sin((1 - t) * angle) * h + Math.sin(t * angle) * end[i]) / Math.sin(angle)), 1 + Math.sin(Math.PI * t) * angle * 0.14);
        c.beginPath(); let pen = false;
        for (let i = 0; i <= 50; i++) { const p = at(i / 50); if (!p.show) { pen = false; continue; } if (pen) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); pen = true; }
        c.strokeStyle = "rgba(140,192,238,.85)"; c.lineWidth = 1.5; c.stroke();
        for (let k = 0; k < 6; k++) { const t = (((still ? 0.6 : ms * 0.00025) + n * 0.25 - k * 0.025) % 1 + 1) % 1, p = at(t); if (p.show) dot(p.x, p.y, 3.5 - k * 0.45, `rgba(255,255,255,${1 - k * 0.16})`, k ? 0 : 14); }
        const p = view(end);
        if (p.z > 0.1) { dot(p.x, p.y, 4, "#D71920", 12); c.font = "700 13px Inter, sans-serif"; c.fillStyle = "#fff"; c.fillText(name, p.x + 8, name === "Europe" || name === "Singapore" ? p.y + 16 : p.y - 6); }
      });
      const h = view(home);
      if (h.z > 0.1) { const pulse = still ? 0.5 : (ms % 1600) / 1600; c.beginPath(); c.arc(h.x, h.y, 5 + pulse * 16, 0, 7); c.strokeStyle = `rgba(215,25,32,${1 - pulse})`; c.lineWidth = 2; c.stroke(); dot(h.x, h.y, 5, "#D71920", 14); c.fillStyle = "#fff"; c.fillText("India", h.x + 9, h.y + 14); }
    };
    const loop = (ms: number) => { if (seen) draw(ms); frame = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; }); io.observe(el);
    if (still) draw(0); else frame = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(frame); io.disconnect(); };
  }, []);
  return (<figure className="rounded-2xl bg-[radial-gradient(circle_at_50%_45%,#1d4571,#0B1C33_75%)] p-3 text-center shadow-2xl">
    <canvas ref={ref} role="img" aria-label="Rotating globe with connections from India to USA, UK, Canada, Australia, UAE, Europe, Singapore and Philippines" className="mx-auto aspect-square w-full max-w-md" />
    <figcaption className="pb-2 text-white"><b className="block text-lg">International Connections</b><span className="text-xs text-white/70">Markets served, not office locations</span></figcaption>
  </figure>);
}
