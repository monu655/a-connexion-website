import { land } from "./land";
const at = (lon: number, lat: number) => [Math.round((lon + 180) / 0.36), Math.round((90 - lat) / 0.36)];
const dots = land.map(([lon, lat]) => `M${at(lon, lat)}h0`).join("");
const [ix, iy] = at(78, 21);
const places: [string, number, number][] = [["USA",-98,39],["UK",-2,54],["Canada",-106,58],["Australia",134,-25],["UAE",54,24],["Europe",12,49],["Singapore",104,1],["Philippines",122,13]];
export default function HeroMap() {
  return (<svg viewBox="0 40 1000 360" role="img" aria-label="World map with connections from India to USA, UK, Canada, Australia, UAE, Europe, Singapore and Philippines" className="relative mt-4 w-full lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:w-[58%] lg:-translate-y-1/2">
    <path d={dots} stroke="#7CC4FF" strokeWidth="6" strokeLinecap="round" fill="none" style={{ filter: "drop-shadow(0 0 4px #3FA9FF)" }} />
    {places.map(([name, lon, lat], n) => { const [x, y] = at(lon, lat), d = `M${ix} ${iy} Q${(x + ix) / 2} ${Math.min(y, iy) - 80} ${x} ${y}`;
      return (<g key={name}>
        <path d={d} className="route" fill="none" stroke="#fff" strokeWidth="2" />
        <circle r="6" fill="#fff" className="motion-reduce:hidden" style={{ filter: "drop-shadow(0 0 6px #fff)" }}><animateMotion dur="3s" begin={`${n * 0.6}s`} repeatCount="indefinite" path={d} /></circle>
      </g>); })}
    {[["India",78,21] as [string, number, number], ...places].map(([name, lon, lat]) => { const [x, y] = at(lon, lat);
      return (<g key={name}>
        <circle cx={x} cy={y} r="16" fill="#D71920" className="pulse" opacity=".5" />
        <circle cx={x} cy={y} r="6" fill="#D71920" stroke="#fff" strokeWidth="2" />
        <text x={x + 12} y={y - 10} fill="#fff" fontSize="20" fontWeight="800" style={{ paintOrder: "stroke" }} stroke="#142D4E" strokeWidth="4">{name}</text>
      </g>); })}
  </svg>);
}
