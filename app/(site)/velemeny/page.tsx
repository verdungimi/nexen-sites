import type { Metadata } from "next";
import { Star } from "lucide-react";
import { ButtonLink } from "@/components/site/Button";
import Container from "@/components/site/Container";
import { CONTACT, GOOGLE_REVIEW_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Írj véleményt a Nexen Sitesról",
  description: "Ha dolgoztunk együtt, kérünk, írd meg a véleményed. Két perc, és sokat segít.",
  alternates: { canonical: "/velemeny" },
  // A link sent to existing clients, not a page to rank
  robots: { index: false, follow: true },
};

const GOOGLE_STEPS = [
  "Koppints a gombra, megnyílik a Google értékelő ablaka.",
  "Válaszd ki, hány csillagot adsz.",
  "Írd le pár mondatban, milyen volt velünk dolgozni, és mit készítettünk neked.",
];

const EMAIL_STEPS = [
  "Koppints a gombra, megnyílik egy új levél.",
  "Írd le pár mondatban, mit készítettünk neked, és milyen volt velünk dolgozni.",
  "Írd bele azt is, megmutathatjuk-e másoknak a neveddel együtt.",
];

const STEPS = GOOGLE_REVIEW_URL ? GOOGLE_STEPS : EMAIL_STEPS;

/** Short page that takes existing clients to the Google review form (or to an e-mail while there is no Google link). */
export default function ReviewPage() {
  return (
    <section className="on-navy bg-navy pb-20 pt-10 text-white sm:pb-28 sm:pt-16">
      <Container className="max-w-3xl">
        <div className="flex gap-1.5 text-sky" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((star) => (
            <Star key={star} className="h-7 w-7 fill-current" />
          ))}
        </div>
        <h1 className="type-h1 mt-6">Elmondanád, milyen volt velünk dolgozni?</h1>
        <p className="type-lead mt-6 text-cloud">
          {GOOGLE_REVIEW_URL ? "Egy Google-értékelés" : "Pár sor"} két perc, nekünk pedig sokat segít: ebből látják mások, milyen velünk dolgozni. Az őszinte
          véleményedet kérjük, akkor is, ha valamin javítanál.
        </p>

        <ol className="mt-10 border-b border-navy-line">
          {STEPS.map((step, index) => (
            <li key={step} className="flex gap-5 border-t border-navy-line py-5">
              <span aria-hidden="true" className="font-display text-2xl font-semibold leading-none text-sky">
                {index + 1}
              </span>
              <span className="text-lg">{step}</span>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          {GOOGLE_REVIEW_URL ? (
            <ButtonLink href={GOOGLE_REVIEW_URL} size="lg" className="w-full sm:w-auto">
              Megírom a véleményem a Google-ön
            </ButtonLink>
          ) : (
            <ButtonLink href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Vélemény a Nexen Sitesról")}`} size="lg" className="w-full sm:w-auto">
              Megírom e-mailben
            </ButtonLink>
          )}
        </div>

        <p className="mt-8 text-cloud">
          Elakadtál, vagy inkább nekünk mondanád el? Hívj:{" "}
          <a href={`tel:${CONTACT.phoneHref}`} className="link whitespace-nowrap">
            {CONTACT.phone}
          </a>
        </p>
      </Container>
    </section>
  );
}
