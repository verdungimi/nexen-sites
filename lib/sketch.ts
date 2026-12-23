// The sketch website shown in the hero and beside the process steps. It is a sketch and is labelled as one:
// no client, no result and no review is implied. The visitor's own company name goes on it.

export interface Sketch {
  /** Quiz answer value this sketch belongs to (see lib/quiz.ts) */
  industry: string;
  /** Short label of the picker */
  label: string;
  layout: "wall" | "air" | "care" | "office" | "path";
  headline: readonly string[];
  action: string;
  ask: string;
  options: readonly string[];
}

export const SKETCHES: readonly Sketch[] = [
  {
    industry: "epitoipar",
    label: "Építőipar",
    layout: "wall",
    headline: ["Felújítás,", "a felméréstől", "a kulcsátadásig"],
    action: "Felmérést kérek",
    ask: "Mit újítanál fel?",
    options: ["Fürdő", "Lakás", "Homlokzat"],
  },
  {
    industry: "gepeszet",
    label: "Gépészet",
    layout: "air",
    headline: ["Klíma és", "hőszivattyú,", "beszereléssel"],
    action: "Ajánlatot kérek",
    ask: "Mire van szükséged?",
    options: ["Klíma", "Hőszivattyú", "Karbantartás"],
  },
  {
    industry: "egeszsegugy",
    label: "Magánrendelő",
    layout: "care",
    headline: ["Foglalj", "időpontot", "telefon nélkül"],
    action: "Időpontot kérek",
    ask: "Mikor jönnél?",
    options: ["9:00", "10:30", "14:00", "16:30"],
  },
  {
    industry: "iroda",
    label: "Iroda",
    layout: "office",
    headline: ["Hivatalos ügyek,", "érthetően", "elmagyarázva"],
    action: "Kérdésem van",
    ask: "Miben segítsünk?",
    options: ["Jog", "Könyvelés", "Tervezés"],
  },
  {
    industry: "tanacsadas",
    label: "Tanácsadás",
    layout: "path",
    headline: ["Beszéljük át,", "merre tovább"],
    action: "Beszélgessünk",
    ask: "Hol tartasz most?",
    options: ["Indulok", "Elakadtam", "Növekednék"],
  },
];

export const DEFAULT_COMPANY = "A te céged";

export function sketchFor(industry: string | undefined): Sketch {
  return SKETCHES.find((sketch) => sketch.industry === industry) ?? SKETCHES[0];
}

/** "Kovács Burkolás Kft." → "kovacsburkolas.hu". Only for the address bar of the sketch. */
export function sketchDomain(company: string): string {
  const slug = company
    .toLowerCase()
    .replace(/\b(kft|bt|zrt|nyrt|kkt|e\.?\s?v)\b\.?/g, "")
    .normalize("NFD")
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 24);
  return `${slug || "ateceged"}.hu`;
}
