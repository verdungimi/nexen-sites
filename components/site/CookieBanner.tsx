"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { OPEN_COOKIE_SETTINGS_EVENT, readConsent, saveConsent } from "@/lib/consent";
import { cn } from "@/lib/utils";
import { buttonClasses } from "./Button";

const CATEGORIES = [
  {
    key: "necessary" as const,
    title: "Szükséges",
    text: "A döntésed megjegyzéséhez és az űrlapok működéséhez kell. Nem kapcsolható ki.",
  },
  {
    key: "analytics" as const,
    title: "Statisztika",
    text: "Google Analytics: névtelenül látjuk, hány látogató jár az oldalon, és honnan érkezik.",
  },
  {
    key: "marketing" as const,
    title: "Marketing",
    text: "Meta Pixel: ezzel mérjük, hogy a Facebook- és Instagram-hirdetéseinkből hány megkeresés érkezik.",
  },
];

/** Cookie bar with three buttons: accept all, necessary only, settings. */
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [choice, setChoice] = useState({ analytics: false, marketing: false });
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const consent = readConsent();
    if (consent) setChoice({ analytics: consent.analytics, marketing: consent.marketing });
    else setVisible(true);

    const reopen = () => {
      const current = readConsent();
      if (current) setChoice({ analytics: current.analytics, marketing: current.marketing });
      setSettingsOpen(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  useEffect(() => {
    if (visible && settingsOpen) panelRef.current?.focus();
  }, [visible, settingsOpen]);

  const decide = (value: { analytics: boolean; marketing: boolean }) => {
    saveConsent(value);
    setChoice(value);
    setVisible(false);
    setSettingsOpen(false);
  };

  if (!visible) return null;

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto border-t-[1.5px] border-line-strong bg-white px-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3.5 text-navy shadow-[0_-18px_50px_-30px_rgba(11,30,63,0.6)] outline-none sm:px-8"
    >
      <div className={cn("mx-auto", settingsOpen ? "max-w-[44rem]" : "max-w-site lg:flex lg:items-center lg:justify-between lg:gap-8")}>
      <p className="text-[0.9375rem] leading-snug">
        <strong id="cookie-title">Cookie-k:</strong> mérni és hirdetést követni csak a hozzájárulásoddal fogunk.{" "}
        <Link href="/cookies" className="link">
          Részletek
        </Link>
      </p>

      {settingsOpen && (
        <ul className="mt-4 space-y-2.5">
          {CATEGORIES.map((category) => {
            const locked = category.key === "necessary";
            const checked = locked ? true : choice[category.key];
            return (
              <li key={category.key}>
                <label
                  className={cn(
                    "flex cursor-pointer items-start gap-4 rounded-2xl border-[1.5px] p-4 transition-colors duration-200",
                    checked ? "border-navy bg-mist" : "border-line-strong",
                    locked && "cursor-default"
                  )}
                >
                  <input
                    type="checkbox"
                    className="mt-1 h-5 w-5 flex-none accent-[#0B1E3F]"
                    checked={checked}
                    disabled={locked}
                    onChange={(event) => !locked && setChoice((current) => ({ ...current, [category.key]: event.target.checked }))}
                  />
                  <span>
                    <span className="block font-bold">{category.title}</span>
                    <span className="mt-0.5 block text-[0.9375rem] leading-snug text-muted">{category.text}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}

      {/* Accepting and refusing get the same size and weight; the settings are one tap further */}
      <div className="mt-3 grid flex-none grid-cols-2 gap-x-2.5 gap-y-1 sm:flex sm:flex-wrap lg:mt-0">
        <button type="button" onClick={() => decide({ analytics: false, marketing: false })} className={buttonClasses("navy", "md", "!min-h-11 !px-3 sm:!px-5")}>
          Csak a szükségesek
        </button>
        <button type="button" onClick={() => decide({ analytics: true, marketing: true })} className={buttonClasses("navy", "md", "!min-h-11 !px-3 sm:!px-5")}>
          Elfogadom mind
        </button>
        {settingsOpen ? (
          <button type="button" onClick={() => decide(choice)} className={buttonClasses("outline", "md", "col-span-2 mt-1.5 !min-h-11 sm:mt-0")}>
            Mentem a beállításaimat
          </button>
        ) : (
          <button type="button" onClick={() => setSettingsOpen(true)} className="link col-span-2 min-h-11 px-3">
            Beállítások
          </button>
        )}
      </div>
      </div>
    </div>
  );
}
