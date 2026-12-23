import { DEFAULT_COMPANY, sketchDomain, type Sketch } from "@/lib/sketch";
import { cn } from "@/lib/utils";

/* Flat shapes only, in the site's own blues. Each one says something about the trade: a wall being laid,
   air spreading, a cross, stacked papers, a way forward. */
function Art({ layout }: { layout: Sketch["layout"] }) {
  if (layout === "wall") {
    const rows = [5, 5, 4, 4, 3, 2];
    const tones = ["#1B4C8C", "#0B1E3F", "#5EC2FF", "#1B4C8C", "#C4D9EE"];
    return (
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMaxYMax slice">
        {rows.map((count, row) =>
          Array.from({ length: count }, (_, i) => (
            <rect
              key={`${row}-${i}`}
              className="art-part"
              style={{ "--p": row + i * 0.4 } as React.CSSProperties}
              x={200 - (i + 1) * 48 + (row % 2 ? 24 : 0)}
              y={200 - (row + 1) * 32}
              width="45"
              height="29"
              rx="2"
              fill={tones[(row * 2 + i * 3) % tones.length]}
            />
          ))
        )}
      </svg>
    );
  }
  if (layout === "air") {
    return (
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMaxYMid slice">
        {[132, 108, 84].map((r, i) => (
          <circle key={r} className="art-part" style={{ "--p": 4 - i } as React.CSSProperties} cx="200" cy="100" r={r} fill="none" stroke={i % 2 ? "#0B1E3F" : "#FFFFFF"} strokeWidth="12" />
        ))}
        <circle className="art-part" cx="200" cy="100" r="56" fill="#0B1E3F" />
      </svg>
    );
  }
  if (layout === "care") {
    return (
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMaxYMid slice">
        <circle className="art-part" cx="130" cy="96" r="88" fill="#5EC2FF" />
        <path className="art-part" style={{ "--p": 2 } as React.CSSProperties} d="M108 40h44v34h34v44h-34v34h-44v-34H74V74h34z" fill="#FFFFFF" />
      </svg>
    );
  }
  if (layout === "office") {
    return (
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMaxYMid slice">
        <rect className="art-part" x="96" y="26" width="96" height="136" rx="4" fill="#5EC2FF" transform="rotate(9 144 94)" />
        <rect className="art-part" style={{ "--p": 1.5 } as React.CSSProperties} x="74" y="34" width="96" height="136" rx="4" fill="#0B1E3F" transform="rotate(-5 122 102)" />
        <g className="art-part" style={{ "--p": 3 } as React.CSSProperties}>
          <rect x="84" y="40" width="96" height="136" rx="4" fill="#FFFFFF" />
          {[62, 76, 90, 104, 118].map((y, i) => (
            <rect key={y} x="96" y={y} width={[52, 72, 66, 72, 40][i]} height="5" rx="2.5" fill={i ? "#C4D9EE" : "#0B1E3F"} />
          ))}
          <path d="M98 154c8-14 12-14 14-2s8 4 12-4 6 6 16 2" fill="none" stroke="#1B4C8C" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMaxYMax slice">
      <path className="art-part" d="M0 200V168h52v-38h50V88h50V40h48v160z" fill="#0B1E3F" />
      {[
        [26, 150],
        [77, 112],
        [127, 70],
        [176, 22],
      ].map(([cx, cy], i) => (
        <circle key={cx} className="art-part" style={{ "--p": 2 + i } as React.CSSProperties} cx={cx} cy={cy} r={i === 3 ? 14 : 9} fill={i === 3 ? "#5EC2FF" : "#1B4C8C"} />
      ))}
    </svg>
  );
}

interface SketchFrameProps {
  sketch: Sketch;
  company: string;
  /** "intro": bars wipe off on mount. "stage": a parent's data-step decides (see ProcessScene). */
  mode: "intro" | "stage";
  /** The very first assembly waits for the visitor to read the headline; later ones answer a tap at once */
  first?: boolean;
  className?: string;
}

/**
 * A browser window with a sketch of the visitor's own future website. Every size is in container units, so the
 * same markup works at 240 px and at 640 px. Decorative: hidden from assistive technology, the text beside it says it all.
 */
export default function SketchFrame({ sketch, company, mode, first, className }: SketchFrameProps) {
  const name = company.trim() || DEFAULT_COMPANY;
  let order = 0;
  const bar = (text: string, extra?: string) => (
    <span className={cn("sk-bar", extra)} style={{ "--b": order++ } as React.CSSProperties}>
      <span>{text}</span>
    </span>
  );
  return (
    <div aria-hidden="true" className={cn("sk-cq", className)}>
      <div className="sk-window">
        <div className="sk-address">
          <i />
          <i />
          <i />
          <span>{sketchDomain(company)}</span>
        </div>
        <div key={sketch.industry} className={cn("sk", `sk-${sketch.layout}`, `sk-mode-${mode}`)} style={{ "--start": first ? "0.75s" : "0.05s" } as React.CSSProperties}>
          <div className="sk-top">
            <span className="sk-name">{name}</span>
            <span className="sk-nav">Szolgáltatások</span>
            <span className="sk-nav">Rólunk</span>
            <span className="sk-nav">Kapcsolat</span>
          </div>
          <div className="sk-main">
            <div className="sk-head">{sketch.headline.map((line) => <div key={line}>{bar(line)}</div>)}</div>
            <div className="sk-action">{bar(sketch.action, "sk-button")}</div>
          </div>
          <div className="sk-art">
            <Art layout={sketch.layout} />
          </div>
          <div className="sk-ask">
            <span className="sk-ask-title">{sketch.ask}</span>
            {sketch.options.map((option, index) => (
              <b key={option} className={index === 1 ? "is-on" : undefined}>
                {option}
              </b>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
