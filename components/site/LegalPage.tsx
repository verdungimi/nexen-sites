import Container from "./Container";
import PageHero from "./PageHero";

interface LegalPageProps {
  title: string;
  path: string;
  crumbLabel: string;
  answer: string;
  /** Human-readable date of the last change, e.g. "2026. november 10." */
  updated: string;
  children: React.ReactNode;
}

/** Shared frame of the four legal pages: page header and long-form text.
 * The texts were rewritten for the 2026 rebuild and still need a lawyer's review before launch (see MARADEK.md). */
export default function LegalPage({ title, path, crumbLabel, answer, updated, children }: LegalPageProps) {
  return (
    <>
      <PageHero title={title} crumbs={[{ href: path, label: crumbLabel }]} answer={answer} />
      <Container className="max-w-4xl py-12 sm:py-16">
        <p className="mb-8 text-muted">Utolsó módosítás: {updated}</p>
        <div className="prose-nexen max-w-[44rem]">{children}</div>
      </Container>
    </>
  );
}
