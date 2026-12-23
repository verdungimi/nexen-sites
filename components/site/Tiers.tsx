import { Check } from "lucide-react";
import { CARE, IN_EVERY_PACKAGE, TIERS } from "@/lib/content";
import { CTA_HREF, CTA_LABEL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "./Button";

/* What the package is, drawn: one long page, a site of several pages, or the same site with landing pages for ads.
   The pages start in one pile and are dealt out when the row scrolls into view. */
function PageMap({ id, dark }: { id: string; dark?: boolean }) {
  const page = dark ? "#FFFFFF" : "#0B1E3F";
  const line = dark ? "#8CA2C8" : "#5EC2FF";
  const pages: { x: number; y: number; w: number; h: number; ad?: boolean }[] =
    id === "bemutatkozo-oldal"
      ? [{ x: 0, y: 0, w: 58, h: 118 }]
      : [
          { x: 0, y: 0, w: 58, h: 76 },
          ...[0, 1, 2, 3].map((i) => ({ x: 68 + (i % 2) * 40, y: Math.floor(i / 2) * 41, w: 32, h: 35 })),
          ...(id === "novekedesi-csomag" ? [0, 1, 2].map((i) => ({ x: i * 50, y: 90, w: 42, h: 28, ad: true })) : []),
        ];
  return (
    <svg aria-hidden="true" viewBox={`0 0 144 ${id === "ceges-weboldal" ? 76 : 118}`} className="page-map h-auto w-full max-w-[11rem]">
      {pages.map((item, index) => (
        <g key={index} className="page-map-item" style={{ "--x": `${-item.x}px`, "--y": `${-item.y}px`, "--n": index } as React.CSSProperties}>
          <rect x={item.x} y={item.y} width={item.w} height={item.h} rx="3.5" fill={item.ad ? (dark ? "#5EC2FF" : "#1B4C8C") : page} />
          <rect x={item.x + 5} y={item.y + 6} width={item.w * 0.55} height="3.5" rx="1.75" fill={item.ad ? "#FFFFFF" : line} />
          <rect x={item.x + 5} y={item.y + 13} width={item.w * 0.35} height="3" rx="1.5" fill={item.ad ? "#FFFFFF" : line} opacity="0.6" />
        </g>
      ))}
    </svg>
  );
}

/** The three packages, one under the other: what grows from one to the next is easier to see than in three equal boxes. No prices anywhere, by decision. */
export function TierList() {
  return (
    <div>
      {TIERS.map((tier) => (
        <article
          key={tier.id}
          id={tier.id}
          data-reveal-group
          className={cn(
            "grid scroll-mt-24 gap-x-8 gap-y-6 py-10 sm:py-12 lg:grid-cols-12 lg:items-start",
            tier.recommended && "on-navy -mx-5 bg-navy px-5 text-white sm:mx-0 sm:rounded-[1.75rem] sm:px-10 lg:-mx-10"
          )}
        >
          <div className="w-32 sm:w-40 lg:col-span-2 lg:w-auto lg:pt-1">
            <PageMap id={tier.id} dark={tier.recommended} />
          </div>
          <div className="lg:col-span-5 lg:pr-6">
            <h3 className="type-h2 !text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)]">{tier.name}</h3>
            {tier.recommended && <p className="mt-2 font-semibold text-sky">Ezt ajánljuk a legtöbb cégnek</p>}
            <p className="mt-3 text-lg font-semibold leading-snug">{tier.summary}</p>
            <p className={cn("mt-2", tier.recommended ? "text-cloud" : "text-muted")}>{tier.bestFor}</p>
          </div>
          <ul className="space-y-2.5 lg:col-span-5">
            {tier.features.map((feature) => (
              <li key={feature} className="flex gap-3">
                <Check aria-hidden="true" strokeWidth={2.6} className={cn("mt-1 h-5 w-5 flex-none", tier.recommended ? "text-sky" : "text-mid")} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
      <ButtonLink href={CTA_HREF} size="lg" className="w-full sm:w-auto">
        {CTA_LABEL}
      </ButtonLink>
    </div>
  );
}

export function CareBand() {
  return (
    <div className="mt-10 flex flex-col gap-5 rounded-3xl bg-mist p-7 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
      <div className="max-w-xl">
        <h3 className="type-h3">{CARE.name}</h3>
        <p className="mt-2 text-muted">{CARE.summary}</p>
      </div>
      <ul className="flex flex-wrap gap-2">
        {CARE.features.map((feature) => (
          <li key={feature} className="rounded-full border-[1.5px] border-line-strong bg-white px-4 py-2 text-[0.9375rem] font-semibold">
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function InEveryPackage() {
  return (
    <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
      {IN_EVERY_PACKAGE.map((item, index) => (
        <li key={item} className="flex gap-3" data-reveal style={{ "--i": index % 2 } as React.CSSProperties}>
          <Check aria-hidden="true" strokeWidth={2.6} className="mt-1 h-5 w-5 flex-none text-mid" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
