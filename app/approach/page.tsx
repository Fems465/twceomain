import { Icon } from "@/components/site/icons";
import { RateLink, WaLink } from "@/components/site/links";
import { CtaBand, PageHero } from "@/components/site/page-parts";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "How It Works: Fast, Fair Crypto Exchange | TradeWithCEO",
  description:
    "How TradeWithCEO keeps crypto to naira simple, fast and fair: your rate locked before you send, payouts in seconds, and real people when you need them.",
  path: "/approach",
});

const STEPS = [
  {
    no: "01",
    sub: "Full visibility before any commitment",
    title: "Initiate and lock in",
    body: "Choose your asset, amount and destination. TradeWithCEO locks your rate and shows the full breakdown before you commit. Review, confirm, and trade with confidence.",
    principle: "Complete transparency comes before every transaction. No funds change hands until the terms are understood and agreed.",
    img: ["mock-select", "TWCEO app: choosing the crypto to trade, with live prices"],
  },
  {
    no: "02",
    sub: "Every transaction monitored from start to finish",
    title: "Send and confirm",
    body: "Once you approve, our team handles your exchange in real time. We track, verify and manage every step until it’s complete, and you’re supported the whole way.",
    principle: "Fast processing, with direct human oversight at every stage.",
    img: ["mock-transaction", "TWCEO app: a confirmed transaction with network, confirmations and fee"],
  },
  {
    no: "03",
    sub: "Payout delivered, transaction complete",
    title: "Receive your funds",
    body: "Once confirmed, your naira or crypto is released straight away. No queues, no batch delays, no office-hour limits: most payouts arrive within 60 to 120 seconds.",
    principle: "Funds are released the moment the trade completes. No unnecessary delays at any stage.",
    img: ["mock-home", "TWCEO app: home screen with naira portfolio balance"],
  },
];

// "No processing fees" and "24/7 human support" from the old page were softened to match
// TWCEO's own guardrails: naira withdrawals carry a flat fee, and the 24/7 promise is the app + bot.
const COMMITMENTS = [
  { title: "Your agreed rate is final", body: "Once your rate is locked, it stays locked. The terms you approve are the exact terms delivered." },
  { title: "Funds are released immediately", body: "No holding periods, no delays. Completed exchanges are paid out straight away." },
  { title: "Real people when you need them", body: "The app and WhatsApp bot run around the clock. When something needs a person, you reach someone on the TWCEO desk, not a script." },
  { title: "No hidden fees", body: "Every fee is shown before you confirm, so what you see is what you get. Your first three trades carry zero fees." },
];

export default function ApproachPage() {
  return (
    <main id="main">
      <PageHero
        tag="Our approach"
        l1="Speed without compromise."
        l2="Trust without question."
        lede="Every TradeWithCEO exchange follows the same process, built to protect your funds, hold your agreed rate, and pay you out quickly."
      >
        <div className="ctas">
          <RateLink className="btn btn--primary btn--lg">
            Start an exchange <Icon name="arrow" />
          </RateLink>
          <a className="btn btn--glass btn--lg" href="#how-it-works">
            See how it works
          </a>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <div className="head head--split head--light">
            <div>
              <span className="pill">What we believe</span>
              <h2 style={{ marginTop: 16 }}>Crypto exchange should be simple, fast and transparent.</h2>
            </div>
            <p>
              Many crypto users have lived with changing rates, delayed payouts, or support that disappears when it’s
              needed most. TradeWithCEO was built to remove those problems and give you a faster, more reliable way to
              exchange.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec--panel quote-band">
        <div className="panel panel--night">
          <div className="wrap">
            <blockquote>
              <p>
                Our position is straightforward. When a rate is agreed, it is honoured. When an exchange is confirmed,
                the payout follows within seconds. When a client needs help, a member of our team responds. This
                isn’t a set of aspirations. It’s how we operate.
              </p>
              <footer>The TradeWithCEO standard</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="sec" id="how-it-works">
        <div className="wrap">
          <div className="head head--center">
            <span className="pill">How every exchange works</span>
            <h2 style={{ marginTop: 16 }}>Three steps. Usually under five&nbsp;minutes.</h2>
          </div>
          <div className="rows" style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
            {STEPS.map((s, i) => (
              <article key={s.no} className={`row${i % 2 ? " row--flip" : ""}`}>
                <div className="row__copy">
                  <span className="eyebrow-ink">
                    {s.no} · {s.sub}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <p className="principle">
                    <b>Principle: </b>
                    {s.principle}
                  </p>
                </div>
                <div className="row__ui">
                  <img className="row__phone" src={`/assets/img/${s.img[0]}.webp`} alt={s.img[1]} width={640} height={1320} loading="lazy" />
                </div>
              </article>
            ))}
          </div>
          <p className="cap" style={{ marginTop: 14, textAlign: "center" }}>
            Screens from the TWCEO app. Balances and prices shown are sample data.
          </p>
        </div>
      </section>

      <section className="sec sec--tight">
        <div className="wrap">
          <div className="head head--center">
            <span className="pill">Why it works</span>
            <h2 style={{ marginTop: 16 }}>Instant speed. Human control. Reliable delivery.</h2>
            <p>
              Most platforms choose between automation and people. Automation is fast but nobody is accountable; manual
              processing gives control but creates delays. TradeWithCEO combines both: the app and bot for speed, real
              people for the moments that need them.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec--panel">
        <div className="panel panel--night">
          <div className="wrap">
            <div className="head head--split">
              <h2>Our commitments to every client.</h2>
              <p>The rules we keep on every trade, whoever you are and however much you trade.</p>
            </div>
            <div className="bento bento--2">
              {COMMITMENTS.map((c) => (
                <article key={c.title} className="bcard">
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Ready for a better standard of exchange?" text="Start an exchange and see the difference for yourself.">
        <RateLink className="btn btn--primary btn--lg">Get my rate</RateLink>
        <WaLink text="Hi TWCEO, I'd like to make an exchange." bot className="btn btn--line btn--lg">
          <Icon name="wa" />
          Chat on WhatsApp
        </WaLink>
      </CtaBand>
    </main>
  );
}
