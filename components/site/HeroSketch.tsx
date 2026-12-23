"use client";

import Link from "next/link";
import { useRef } from "react";
import { CTA_HREF } from "@/lib/site";
import { SKETCHES, sketchFor } from "@/lib/sketch";
import { cn } from "@/lib/utils";
import { readAnswers, storeAnswers, storeCompany } from "@/lib/visitor";
import SketchFrame from "./SketchFrame";
import { useVisitorSketch } from "./useVisitorSketch";

/**
 * "Előbb megnézed", taken literally: the visitor types the company's name, picks a trade, and a sketch of the
 * site puts itself together. What they give here is carried into the quiz and the form.
 */
export default function HeroSketch() {
  const { company, industry } = useVisitorSketch();
  const touched = useRef(false);
  const sketch = sketchFor(industry);

  return (
    <div>
      <label htmlFor="vazlat-ceg" className="block font-semibold">
        Írd be a céged nevét, és nézd, mi lesz belőle
      </label>
      <input
        id="vazlat-ceg"
        type="text"
        autoComplete="organization"
        maxLength={60}
        value={company}
        placeholder="Például: Kovács Burkolás"
        onChange={(event) => storeCompany(event.target.value)}
        className="mt-2 block min-h-[3.25rem] w-full rounded-[0.875rem] border-[1.5px] border-[#5B7FB8] bg-navy-raised px-4 text-lg text-white placeholder:text-cloud/80 hover:border-cloud focus:border-sky focus:outline-none focus:ring-[3px] focus:ring-sky/50"
      />

      {/* Tapping the sketch goes where a curious visitor wants to go: to the real demo */}
      <Link href={CTA_HREF} tabIndex={-1} aria-hidden="true" className="mt-4 block">
        <SketchFrame sketch={sketch} company={company} mode="intro" first={!touched.current} />
      </Link>

      <fieldset className="mt-4 min-w-0">
        <legend className="sr-only">Mivel foglalkozik a céged?</legend>
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {SKETCHES.map((item) => {
            const selected = item.industry === sketch.industry;
            return (
              <button
                key={item.industry}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  touched.current = true;
                  storeAnswers({ ...readAnswers(), industry: item.industry });
                }}
                className={cn(
                  "min-h-11 flex-none rounded-full border-[1.5px] px-4 text-[0.9375rem] font-semibold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97]",
                  selected ? "border-white bg-white text-navy" : "border-[#5B7FB8] text-white hover:border-white"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </fieldset>
      <p className="mt-3 text-[0.9375rem] leading-snug text-cloud">Ez csak egy gyors vázlat. A valódi demót a cégedre tervezzük, saját szövegekkel.</p>
    </div>
  );
}
