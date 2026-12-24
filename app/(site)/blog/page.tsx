import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/site/Button";
import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";
import { SectionHeading } from "@/components/site/Words";
import { BLOG_POSTS, BLOG_TOPICS, formatPostDate, type BlogPost } from "@/lib/blog";
import { CTA_HREF, CTA_LABEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog: weboldal, keresők, AI, árak",
  description:
    "Gyakorlati írások cégvezetőknek weboldalkészítésről, keresőoptimalizálásról, GEO-ról és arról, mennyibe kerül egy weboldal.",
  alternates: { canonical: "/blog" },
};

/** The newest posts stand on top, the rest are grouped by topic. */
const FRESH_COUNT = 2;
const FRESH = BLOG_POSTS.slice(0, FRESH_COUNT);
const OLDER = BLOG_POSTS.slice(FRESH_COUNT);
const GROUPS = BLOG_TOPICS.map((topic) => ({ ...topic, posts: OLDER.filter((post) => post.topic === topic.id) })).filter(
  (group) => group.posts.length > 0
);

function PostMeta({ post }: { post: BlogPost }) {
  return (
    <p className="flex flex-wrap gap-x-5 text-[0.9375rem] text-muted">
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span>{post.readMinutes} perc olvasás</span>
    </p>
  );
}

/** The link covers its whole box, so the summary can be clicked too */
const COVER_LINK = "transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-mid";

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Blog"
        crumbs={[{ href: "/blog", label: "Blog" }]}
        answer="Gyakorlati írások cégvezetőknek arról, hogyan készül egy weboldal, mennyibe kerül, hogyan talál rá a Google és az AI, és mit érdemes megkérdezni, mielőtt megrendeled. Minden cikk egyenes válasszal kezdődik, és mindegyiken ott a megjelenés és az utolsó frissítés dátuma."
      />

      <Section aria-labelledby="friss-cim" className="!pb-12 sm:!pb-16">
        <SectionHeading id="friss-cim" title="Friss írások" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
          {FRESH.map((post, index) => (
            <article
              key={post.slug}
              className="group relative flex flex-col rounded-3xl bg-mist p-7 sm:p-10"
              data-reveal
              style={{ "--i": index } as React.CSSProperties}
            >
              <h3 className="type-h3 !text-[clamp(1.625rem,1.3rem+1.4vw,2.375rem)]">
                <Link href={`/blog/${post.slug}`} className={COVER_LINK}>
                  {post.title}
                </Link>
              </h3>
              <p className="mb-8 mt-4 text-muted">{post.excerpt}</p>
              <div className="mt-auto">
                <PostMeta post={post} />
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section aria-label="Írások témák szerint" className="!pt-0">
        <div className="space-y-14 lg:space-y-20">
          {GROUPS.map((group) => (
            <section key={group.id} aria-labelledby={`tema-${group.id}`} className="grid gap-x-8 gap-y-6 lg:grid-cols-12">
              <h2 id={`tema-${group.id}`} className="type-h3 !text-[clamp(1.5rem,1.3rem+1vw,2rem)] lg:col-span-4 lg:pt-7">
                {group.title}
              </h2>
              <ul className="border-b border-line lg:col-span-8">
                {group.posts.map((post, index) => (
                  <li key={post.slug} className="border-t border-line" data-reveal style={{ "--i": index } as React.CSSProperties}>
                    <article className="group relative py-7">
                      <h3 className="type-h3">
                        <Link href={`/blog/${post.slug}`} className={COVER_LINK}>
                          {post.title}
                        </Link>
                      </h3>
                      <p className="measure mb-3 mt-2 text-muted">{post.excerpt}</p>
                      <PostMeta post={post} />
                    </article>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>

      <Section tone="navy" aria-labelledby="blog-zaro-cim">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="blog-zaro-cim"
            title="Nézd meg a saját cégeden"
            lead="Kérj ingyenes demo weboldalt. Egy napon belül elkészül, és csak akkor fizetsz, ha tetszik."
            onNavy
          />
          <ButtonLink href={CTA_HREF} size="lg" className="self-start lg:self-auto">
            {CTA_LABEL}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
