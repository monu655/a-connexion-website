const paths = {
  globe: "M12 2a10 10 0 100 20 10 10 0 000-20zM2 12h20M12 2c6 6 6 14 0 20M12 2c-6 6-6 14 0 20",
  people: "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2 20c0-8 14-8 14 0M16 4a3.5 3.5 0 010 7M18 14c3 1 4 3 4 6",
  shield: "M12 2l8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5zM8 12l3 3 5-6",
  chart: "M4 20v-6M10 20V9M16 20v-8M3 9l6-5 4 3 7-5",
  head: "M4 14v-3a8 8 0 0116 0v3M4 13h3v6H4zM17 13h3v6h-3zM18 19c0 2-3 3-6 3",
  code: "M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16",
  gem: "M6 3h12l4 6-10 12L2 9zM2 9h20",
  gear: "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3",
};
export type IconName = keyof typeof paths;
export default function Icon({ n, className = "h-7 w-7" }: { n: IconName; className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true"><path d={paths[n]} /></svg>;
}
