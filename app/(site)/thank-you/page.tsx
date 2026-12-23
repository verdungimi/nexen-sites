import type { Metadata } from "next";
import Container from "@/components/site/Container";
import ThankYou from "./ThankYou";

export const metadata: Metadata = {
  title: "Köszönjük, megkaptuk a kérésed",
  description: "Megkaptuk a demo-kérésed. Egy napon belül elkészül a demo weboldal, és jelentkezünk.",
  alternates: { canonical: "/thank-you" },
  robots: { index: false },
};

/** Where the demo request form arrives after a successful submission. */
export default function ThankYouPage() {
  return (
    <section className="on-navy bg-navy pb-20 pt-12 text-white sm:pb-28 sm:pt-20">
      <Container className="max-w-4xl">
        <ThankYou />
      </Container>
    </section>
  );
}
