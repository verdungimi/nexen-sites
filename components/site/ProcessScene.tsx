"use client";

import { useEffect, useRef } from "react";
import { Check, Lock, Phone } from "lucide-react";
import type { ProcessStep } from "@/lib/content";
import { sketchFor } from "@/lib/sketch";
import SketchFrame from "./SketchFrame";
import { useVisitorSketch } from "./useVisitorSketch";

/**
 * The six steps with one sticky picture beside them. The same sketch goes through the whole process as the visitor
 * scrolls: question, demo, call, signature, live, care. The active step is written to data-step on the root and
 * CSS does the rest, so scrolling causes no React work. All the text is ordinary HTML.
 */
export default function ProcessScene({ steps }: { steps: ProcessStep[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { company, industry } = useVisitorSketch();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-scene-step]"));
    // On phones the picture covers the top third, so the reading line sits lower
    const phone = window.matchMedia("(max-width: 1023px)").matches;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          root.dataset.step = (entry.target as HTMLElement).dataset.sceneStep;
          items.forEach((item) => item.classList.toggle("is-active", item === entry.target));
        }
      },
      { rootMargin: phone ? "-58% 0px -41% 0px" : "-46% 0px -53% 0px" }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} data-step="1" className="scene lg:grid lg:grid-cols-12 lg:gap-8">
      <div className="scene-picture lg:col-span-6">
        <div className="scene-stage" aria-hidden="true">
          <SketchFrame sketch={sketchFor(industry)} company={company} mode="stage" />

          <div className="scene-layer scene-quiz">
            <span className="scene-quiz-title">Van most weboldalad?</span>
            <span>Nincs</span>
            <span className="is-on">
              Van, de elavult <Check strokeWidth={3} />
            </span>
          </div>

          <div className="scene-layer scene-call">
            <Phone strokeWidth={2.4} />
            <span>Megmutatjuk, te kérdezel</span>
          </div>

          <div className="scene-layer scene-contract">
            <span className="scene-contract-title">Szerződés</span>
            <i style={{ width: "88%" }} />
            <i style={{ width: "94%" }} />
            <i style={{ width: "72%" }} />
            <svg viewBox="0 0 120 40" fill="none">
              <path pathLength={1} d="M6 30C18 4 26 2 24 20s4 14 12 0 10-10 10 0 8 8 14-2 8-8 8 0 10 6 18-2 12-4 22-4" stroke="#1B4C8C" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>

          <div className="scene-layer scene-live">
            <Lock strokeWidth={2.6} />
            <span>Él az oldalad</span>
          </div>

          <div className="scene-layer scene-care">
            {["Frissítve", "Biztonságos", "Gyors"].map((item) => (
              <span key={item}>
                <Check strokeWidth={3} />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <ol className="scene-steps lg:col-span-5 lg:col-start-8">
        {steps.map((step, index) => (
          <li key={step.title} data-scene-step={index + 1} className="scene-step">
            <span aria-hidden="true" className="scene-number">
              {index + 1}
            </span>
            <div>
              <h3 className="type-h3 lg:!text-[1.75rem]">{step.title}</h3>
              <p className="mt-1 font-semibold text-mid">{step.when}</p>
              <p className="mt-2 text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
