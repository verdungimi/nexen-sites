// Shared Nexen Sites business details. Import from here instead of repeating them in pages.
// The same name, address and phone number must appear word for word on the Google Business Profile
// and the Facebook page (AI search engines cross-check them).

import { HAS_WORKS } from "./works";

/** The generated share picture (app/(site)/opengraph-image.tsx). Route groups make Next add a fixed hash to its address. */
export const OG_IMAGE = "/opengraph-image-12o0cb";

export const SITE_URL = "https://nexensites.hu";
export const BRAND = "Nexen Sites";

export const CONTACT = {
  person: "Verdung Imre",
  personShort: "Imi",
  phone: "+36 70 576 7845",
  phoneHref: "+36705767845",
  email: "verdung.imi@gmail.com",
  hours: "hétfőtől péntekig 9–18 óra",
  area: "egész Magyarország, online",
  facebook: "https://www.facebook.com/profile.php?id=61585984076838",
} as const;

/** Legal entity behind the brand (impresszum, ÁSZF, data controller). The bank account is never shown on the site. */
export const LEGAL = {
  name: "Asztalos József Attiláné egyéni vállalkozó",
  shortName: "Asztalos József Attiláné e.v.",
  postalCode: "6000",
  city: "Kecskemét",
  street: "Arató utca 12.",
  address: "6000 Kecskemét, Arató utca 12.",
  taxNumber: "91693307-1-23",
  registryNumber: "61722039",
} as const;

/** The one call to action. Same label everywhere, on purpose. */
export const CTA_LABEL = "Kérem az ingyenes demót";
export const CTA_HREF = "/demo";

/**
 * Google review link for /velemeny (https://g.page/r/…/review).
 * Until it is set, the page asks for the review by e-mail instead.
 */
export const GOOGLE_REVIEW_URL = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ?? "";

interface NavLink {
  href: string;
  label: string;
}

/** Hidden while there is no approved work to show (see lib/works.ts) */
const WORKS_LINK: NavLink[] = HAS_WORKS ? [{ href: "/portfolio", label: "Munkáink" }] : [];

export const NAV_ITEMS: NavLink[] = [
  ...WORKS_LINK,
  { href: "/packages", label: "Csomagok" },
  { href: "/folyamat", label: "Folyamat" },
  { href: "/geo", label: "GEO" },
  { href: "/gyik", label: "GYIK" },
  { href: "/rolunk", label: "Rólunk" },
];

export const FOOTER_GROUPS: { title: string; links: NavLink[] }[] = [
  {
    title: "Szolgáltatás",
    links: [
      { href: "/demo", label: "Ingyenes demo" },
      { href: "/packages", label: "Csomagok" },
      { href: "/geo", label: "GEO: AI-keresőkre optimalizálás" },
      { href: "/folyamat", label: "Hogyan dolgozunk" },
      ...WORKS_LINK,
    ],
  },
  {
    title: "Nexen Sites",
    links: [
      { href: "/rolunk", label: "Rólunk" },
      { href: "/blog", label: "Blog" },
      { href: "/gyik", label: "Gyakori kérdések" },
      { href: "/book", label: "Konzultáció foglalása" },
      { href: "/kapcsolat", label: "Kapcsolat" },
    ],
  },
  {
    title: "Jogi oldalak",
    links: [
      { href: "/impresszum", label: "Impresszum" },
      { href: "/terms", label: "ÁSZF" },
      { href: "/privacy", label: "Adatkezelési tájékoztató" },
      { href: "/cookies", label: "Cookie tájékoztató" },
    ],
  },
];
