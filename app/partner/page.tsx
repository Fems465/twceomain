import { EnquiryForm } from "@/components/partner/enquiry-form";
import { Icon } from "@/components/site/icons";
import { WaLink } from "@/components/site/links";
import { Checks, CtaBand, PageHero } from "@/components/site/page-parts";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Partner With Us | TradeWithCEO",
  description:
    "Ways to partner with TradeWithCEO: client referrals, business integration, an affiliate programme, or a corporate exchange arrangement.",
  path: "/partner",
});

const PARTNERS = [
  {
    gold: false,
    label: "Referral Partner",
    title: "Refer clients. Earn commission.",
    body: "Earn from every completed exchange through your referral network. Simple, ongoing earnings, no risk.",
    how: ["Share your referral link", "Earn on completed exchanges", "Track your activity at any time"],
    cta: "Become a referral partner",
  },
  {
    gold: true,
    label: "Business Integration",
    title: "Crypto exchange built into your business.",
    body: "An exchange service for businesses that handle payments, settlements and crypto operations.",
    how: ["Get custom exchange terms", "Send requests through a dedicated channel", "Receive priority processing and documentation"],
    cta: "Explore business integration",
  },
  {
    gold: false,
    label: "Affiliate Programme",
    title: "Grow with your audience.",
    body: "Help your community reach reliable crypto exchange while earning from every transaction.",
    how: ["Join the affiliate programme", "Share your unique link", "Earn from completed exchanges"],
    cta: "Apply for the affiliate programme",
  },
  {
    gold: true,
    label: "Institutional & Corporate",
    title: "Enterprise exchange. Custom solutions.",
    body: "Tailored crypto services for organisations that need volume, reliability and dedicated support.",
    how: ["Define your exchange requirements", "Build a custom structure together", "Get dedicated account management"],
    cta: "Request an institutional partnership",
  },
];

const RECEIVES = [
  "Clear commission and rate structures, with no undisclosed terms",
  "Real-time visibility into exchange status for the clients you refer",
  "A named contact at TradeWithCEO for everything partner-related",
  "Priority support for every client you introduce",
  "Consistent, prompt payment with no delays",
];

const PROCESS = [
  {
    title: "Make contact",
    body: "Fill in the form below or message us on WhatsApp. Tell us which partnership interests you and a little about your situation.",
  },
  {
    title: "Initial consultation",
    body: "Someone from our partnerships team gets back to you within 24 hours to understand your goals and find the right arrangement.",
  },
  {
    title: "Onboarding and activation",
    body: "Once terms are agreed, onboarding is quick. Referral partners get their tracking link, business partners a dedicated channel, and affiliates their materials.",
  },
];

export default function PartnerPage() {
  return (
    <main id="main">
      <PageHero
        tag="Partner with us"
        l1="Several ways to partner"
        l2="with TradeWithCEO."
        lede="Whether you’re interested in client referrals, business integration, affiliate income or a corporate exchange arrangement, there’s a partnership model built for it."
      >
        <div className="ctas">
          <a className="btn btn--primary btn--lg" href="#enquiry">
            Discuss a partnership <Icon name="arrow" />
          </a>
          <WaLink text="Hi TWCEO, I'd like to discuss a partnership." className="btn btn--glass btn--lg">
            <Icon name="wa" />
            Chat on WhatsApp
          </WaLink>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <div className="head head--center">
            <span className="pill">Partnership options</span>
            <h2 style={{ marginTop: 16 }}>Structured partnerships for businesses, operators and people with the right networks.</h2>
          </div>
          <div className="cards">
            {PARTNERS.map((p) => (
              <article key={p.label} className="card">
                <span className={`card__label${p.gold ? " card__label--gold" : ""}`}>{p.label}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <p className="card__how">How it works</p>
                <ul className="dots">
                  {p.how.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <a className="card__link" href="#enquiry" data-partner-type={p.label}>
                  {p.cta} <Icon name="arrow" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--panel">
        <div className="panel panel--night">
          <div className="wrap">
            <div className="head head--split">
              <h2>Your name goes with every client you send us.</h2>
              <p>
                We don’t treat partnership as a transaction. When you refer a client, follower or colleague, their
                experience reflects on you. Our success is tied to yours, and that principle governs every partnership we
                enter.
              </p>
            </div>
            <article className="bcard" style={{ marginTop: "clamp(36px, 5vw, 56px)" }}>
              <h3>Every partner receives</h3>
              <ul className="app__list">
                {RECEIVES.map((r) => (
                  <li key={r}>
                    <Icon name="check" className="" />
                    {r}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head head--center">
            <span className="pill">How it starts</span>
            <h2 style={{ marginTop: 16 }}>From first message to first referral.</h2>
          </div>
          <ol className="process">
            {PROCESS.map((s, i) => (
              <li key={s.title}>
                <i>{i + 1}</i>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec sec--tight">
        <div className="wrap enquiry" id="enquiry">
          <div className="enquiry__copy">
            <h2>Send your partnership enquiry.</h2>
            <p>
              Fill this in and our partnerships team will reply within 24 hours. No long application, no extended
              waiting.
            </p>
            <Checks items={["A reply within 24 hours", "A named contact for everything partner-related", "No long application form"]} />
          </div>
          <EnquiryForm />
        </div>
      </section>

      <CtaBand
        night
        title="Not sure which model fits?"
        text="Talk to our team directly. We’ll look at your situation and recommend the right structure."
      >
        <WaLink text="Hi TWCEO, I'm not sure which partnership model fits me." className="btn btn--primary btn--lg">
          <Icon name="wa" />
          Talk to our partnership team
        </WaLink>
      </CtaBand>
    </main>
  );
}
