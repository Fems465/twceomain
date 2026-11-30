import { PageHero } from "@/components/site/page-parts";

/**
 * Shared frame for the legal documents (Terms, Privacy, Cookies, Disclaimers):
 * a compact night-panel header and a readable text column. Page files stay content-only;
 * their headings, paragraphs and lists are styled by `.doc` in globals.css.
 */
export function LegalPage({
  title,
  intro,
  lastUpdated,
  children,
}: {
  title: string;
  intro?: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  return (
    <main id="main">
      <PageHero tag="Legal" l1={title} lede={intro}>
        <p className="page-hero__meta">Last updated: {lastUpdated}</p>
      </PageHero>
      <section className="sec">
        <div className="wrap">
          <article className="doc">{children}</article>
        </div>
      </section>
    </main>
  );
}
