import { FaqNav } from "@/components/faq/faq-nav";
import { Icon } from "@/components/site/icons";
import { RateLink, WaLink } from "@/components/site/links";
import { CtaBand, PageHero } from "@/components/site/page-parts";
import { FAQ_CATEGORIES, answerToText, type FaqBlock } from "@/lib/faq-data";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions | TradeWithCEO",
  description:
    "Answers about TradeWithCEO: getting started, KYC tiers and limits, crypto and naira deposits and withdrawals, buying, selling and swapping, the WhatsApp bot, and fees.",
  path: "/faq",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_CATEGORIES.flatMap((c) =>
    c.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: answerToText(item.answer) },
    })),
  ),
};

function Answer({ blocks }: { blocks: FaqBlock[] }) {
  return (
    <div className="ans">
      {blocks.map((b, i) => {
        if (b.type === "p") return <p key={i}>{b.text}</p>;
        if (b.type === "links")
          return (
            <p key={i}>
              {b.items.map((l, j) => (
                <span key={l.href}>
                  {j ? " · " : null}
                  <a className="link" href={l.href} target="_blank" rel="noopener">
                    {l.label}
                  </a>
                </span>
              ))}
            </p>
          );
        const List = b.type;
        return (
          <List key={i}>
            {b.items.map((item) => (
              <li key={item.text}>
                {item.label ? <b>{item.label}: </b> : null}
                {item.text}
              </li>
            ))}
          </List>
        );
      })}
    </div>
  );
}

export default function FaqPage() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero
        tag="Help centre"
        l1="Frequently asked"
        l2="questions."
        lede="Everything you need to know about getting started, verifying your account, moving crypto and naira, and trading on TWCEO."
      >
        <div className="ctas">
          <WaLink text="Hi TWCEO, I have a question." className="btn btn--primary btn--lg">
            <Icon name="wa" />
            Ask the desk on WhatsApp
          </WaLink>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap faqp">
          <FaqNav categories={FAQ_CATEGORIES.map(({ id, title }) => ({ id, title }))} />
          <div>
            {FAQ_CATEGORIES.map((c) => (
              <div key={c.id} id={c.id} className="faqp__cat">
                <h2>{c.title}</h2>
                <div className="faq__list">
                  {c.items.map((item) => (
                    <details key={item.question}>
                      <summary>{item.question}</summary>
                      <Answer blocks={item.answer} />
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand night title="Still have a question?" text="The desk is a message away. Chat with us on WhatsApp and we’ll help you sort it out.">
        <WaLink text="Hi TWCEO, I have a question." className="btn btn--primary btn--lg">
          <Icon name="wa" />
          Chat on WhatsApp
        </WaLink>
        <RateLink className="btn btn--glass btn--lg">Get my rate</RateLink>
      </CtaBand>
    </main>
  );
}
