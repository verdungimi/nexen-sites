import type { Benefit } from "@/lib/content";

const WHITE = "#FFFFFF";
const SKY = "#5EC2FF";
const NAVY = "#0B1E3F";
const PALE = "#C4D9EE";
const MID = "#2C5E9F";

/** Order in which a part arrives when the row scrolls into view, and the way it arrives (see .ba-* in site.css) */
const part = (order: number, from: "rise" | "pop" | "draw" | "grow" = "rise") => ({
  className: `ba ba-${from}`,
  style: { "--p": order } as React.CSSProperties,
});

/* Flat shapes in the same language as the sketch website in the hero. Each picture says what its row says. */
const PICTURES: Record<NonNullable<Benefit["art"]>, React.ReactNode> = {
  // One page laid out like no other
  own: (
    <>
      <rect {...part(0)} x="6" y="12" width="100" height="88" rx="7" fill={WHITE} />
      <path {...part(1, "pop")} d="M58 28h48v44a48 44 0 0 1-48-44z" fill={SKY} />
      <circle {...part(2, "pop")} cx="30" cy="80" r="11" fill={MID} />
      <rect {...part(3, "draw")} x="16" y="24" width="32" height="8" rx="2" fill={NAVY} />
      <rect {...part(4, "draw")} x="16" y="38" width="24" height="8" rx="2" fill={NAVY} />
      <rect {...part(5, "draw")} x="50" y="80" width="46" height="6" rx="3" fill={PALE} />
    </>
  ),
  // A page of text writing itself
  text: (
    <>
      <rect {...part(0)} x="16" y="6" width="80" height="100" rx="6" fill={WHITE} />
      <rect {...part(1, "draw")} x="27" y="19" width="42" height="9" rx="2" fill={NAVY} />
      {[40, 52, 64, 76].map((y, i) => (
        <rect key={y} {...part(2 + i, "draw")} x="27" y={y} width={[58, 52, 58, 30][i]} height="5" rx="2.5" fill={PALE} />
      ))}
      <rect {...part(6, "pop")} x="61" y="71" width="4" height="15" rx="2" fill={SKY} />
    </>
  ),
  // A phone with a call button that cannot be missed
  phone: (
    <>
      <rect {...part(0)} x="27" y="4" width="58" height="104" rx="11" fill={WHITE} />
      <rect {...part(1, "draw")} x="36" y="18" width="34" height="8" rx="2" fill={NAVY} />
      <rect {...part(2, "draw")} x="36" y="33" width="40" height="5" rx="2.5" fill={PALE} />
      <rect {...part(3, "draw")} x="36" y="43" width="28" height="5" rx="2.5" fill={PALE} />
      <circle {...part(4, "pop")} cx="56" cy="76" r="20" fill={SKY} />
      <path
        {...part(5, "pop")}
        d="M49 67.5c1.3-1.3 3-.9 3.7.3l1.7 3c.6 1 .3 2.1-.5 2.9l-1 1c1 2.2 2.9 4.1 5.1 5.1l1-1c.8-.8 1.9-1.1 2.9-.5l3 1.7c1.2.7 1.6 2.4.3 3.7-1.5 1.6-3.3 2.2-5.3 1.7-5.8-1.5-11.1-6.8-12.6-12.6-.5-2 .1-3.8 1.7-5.3z"
        fill={NAVY}
      />
    </>
  ),
  // The search box on top, the answer that names you below
  found: (
    <>
      <rect {...part(0)} x="4" y="12" width="104" height="28" rx="14" fill={WHITE} />
      <circle {...part(1, "pop")} cx="20" cy="25" r="5.5" fill="none" stroke={NAVY} strokeWidth="3" />
      <path {...part(1, "pop")} d="M24.5 29.5l4 4" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
      <rect {...part(2, "draw")} x="36" y="23" width="50" height="6" rx="3" fill={PALE} />
      <path {...part(3)} d="M24 52h74a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10H44l-14 10V98h-6a10 10 0 0 1-10-10V62a10 10 0 0 1 10-10z" fill={SKY} />
      <rect {...part(4, "draw")} x="27" y="64" width="40" height="7" rx="2" fill={NAVY} />
      <rect {...part(5, "draw")} x="27" y="78" width="66" height="5" rx="2.5" fill={WHITE} />
    </>
  ),
  // Where they come from, joining up at your door
  measure: (
    <>
      {[20, 56, 92].map((y, i) => (
        <g key={y}>
          <path {...part(1 + i, "draw")} d={`M20 ${y}C52 ${y} 52 56 84 56`} fill="none" stroke={i === 1 ? SKY : PALE} strokeWidth={i === 1 ? 7 : 4} strokeLinecap="round" />
          <circle {...part(i, "pop")} cx="16" cy={y} r="10" fill={i === 1 ? SKY : WHITE} />
        </g>
      ))}
      <circle {...part(4, "pop")} cx="86" cy="56" r="21" fill={WHITE} />
      <path {...part(5, "pop")} d="M77 56.5l6.5 6.5 12-13" fill="none" stroke={NAVY} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // The fourteen days after the handover
  after: (
    <>
      <rect {...part(0)} x="8" y="16" width="96" height="88" rx="7" fill={WHITE} />
      <path {...part(1, "draw")} d="M8 23a7 7 0 0 1 7-7h82a7 7 0 0 1 7 7v13H8z" fill={SKY} />
      <rect {...part(2, "grow")} x="28" y="6" width="7" height="19" rx="3.5" fill={PALE} />
      <rect {...part(2, "grow")} x="77" y="6" width="7" height="19" rx="3.5" fill={PALE} />
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} {...part(3 + i * 0.35, "pop")} x={17 + (i % 5) * 16.5} y={47 + Math.floor(i / 5) * 17} width="12" height="12" rx="2.5" fill={i === 13 ? NAVY : PALE} />
      ))}
    </>
  ),
};

export default function BenefitArt({ art }: { art: NonNullable<Benefit["art"]> }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 112 112" className="h-auto w-full overflow-visible">
      {PICTURES[art]}
    </svg>
  );
}
