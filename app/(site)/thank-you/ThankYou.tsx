"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONTACT } from "@/lib/site";
import { readThanks, type Thanks } from "@/lib/visitor";

/**
 * What happens after a demo request. The general text is in the HTML; the name, the company and the e-mail
 * address are filled in on the visitor's own device after they have sent the form.
 */
export default function ThankYou() {
  const [thanks, setThanks] = useState<Thanks | null>(null);
  useEffect(() => setThanks(readThanks()), []);

  // Hungarian order is family name first, so the given name is the last word
  const firstName = thanks?.name.split(/\s+/).pop();
  const photosMail = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Képek a demóhoz${thanks ? `: ${thanks.company}` : ""}`)}`;

  return (
    <>
      <h1 className="type-h1">Köszönjük{firstName ? `, ${firstName}` : ""}! Megkaptuk a kérésed.</h1>
      <p className="type-lead mt-6 max-w-[40rem] text-cloud">
        Egy napon belül elkészítjük a céged demo weboldalát{thanks ? ` (${thanks.company})` : ""}, és egy rövid online hívásban megmutatjuk. Neked most
        nincs dolgod.
      </p>
      {thanks?.confirmed && (
        <p className="mt-4 text-cloud">
          Visszaigazolást küldtünk ide: <strong className="text-white">{thanks.email}</strong>. Ha nem látod, nézd meg a levélszemét mappát is.
        </p>
      )}

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <div className="rounded-[1.75rem] bg-sky p-6 text-navy sm:p-8">
          <h2 className="type-h3">Mentsd el a számunkat</h2>
          <p className="mt-2">Erről hívunk, ha kész a demo. Így tudni fogod, hogy mi vagyunk.</p>
          <a href={`tel:${CONTACT.phoneHref}`} className="mt-5 inline-flex min-h-11 items-center whitespace-nowrap font-display text-[1.75rem] font-semibold underline decoration-2 underline-offset-4">
            {CONTACT.phone}
          </a>
          <p className="mt-1">{CONTACT.person}, Nexen Sites</p>
        </div>
        <div className="rounded-[1.75rem] bg-navy-raised p-6 sm:p-8">
          <h2 className="type-h3">Küldj pár képet, ha van</h2>
          <p className="mt-2 text-cloud">A logód és két-három fotó a munkáidról elég. Ezekkel a demo már a te cégedről szól. Nem kötelező.</p>
          <a href={photosMail} className="link mt-5 inline-flex min-h-11 items-center text-lg">
            Elküldöm e-mailben
          </a>
        </div>
      </div>

      <p className="mt-12 text-cloud">
        Addig is:{" "}
        <Link href="/folyamat" className="link">
          így dolgozunk
        </Link>
        , és itt vannak a{" "}
        <Link href="/gyik" className="link">
          gyakori kérdések
        </Link>
        .
      </p>
    </>
  );
}
