import { SupportedAssets } from "@/components/products/supported-assets";
import { Icon } from "@/components/site/icons";
import { RateLink, WaLink } from "@/components/site/links";
import { Checks, CtaBand, PageHero } from "@/components/site/page-parts";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Crypto Exchange Products & Tools | TradeWithCEO",
  description:
    "Purpose-built tools for crypto to naira: everyday exchange, bulk exchange and business accounts, and market updates on WhatsApp. Simple, secure and reliable.",
  path: "/products",
});

const ROADMAP = [
  "Automated recurring exchange scheduling",
  "A portfolio dashboard with your full transaction history",
  "More fiat currencies and regions",
];

export default function ProductsPage() {
  return (
    <main id="main">
      <PageHero
        tag="Our products"
        l1="Purpose-built tools for"
        l2="crypto to naira."
        lede="From everyday exchanges to dedicated business services, TradeWithCEO makes crypto-to-naira simple, secure and reliable."
        visual={
          <div className="page-hero__visual" aria-hidden="true">
            <img src="/assets/img/mock-select.webp" alt="" width={640} height={1320} />
            <img src="/assets/img/mock-home.webp" alt="" width={640} height={1320} />
            <img src="/assets/img/mock-transaction.webp" alt="" width={640} height={1320} />
          </div>
        }
      >
        <div className="ctas">
          <RateLink className="btn btn--primary btn--lg">
            Get my rate <Icon name="arrow" />
          </RateLink>
          <WaLink text="Hi TWCEO, I'd like to know which product suits me." className="btn btn--glass btn--lg">
            <Icon name="wa" />
            Chat on WhatsApp
          </WaLink>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <div className="head head--center">
            <h2>One platform. Several ways to use it. One standard.</h2>
            <p>Every product runs on the same promise: your rate before you send, and a real person when you need one.</p>
          </div>

          <div className="rows" style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
            {/* 1. Everyday exchange */}
            <article className="row" id="core-products">
              <div className="row__copy">
                <span className="eyebrow-ink">Core products</span>
                <h2>The most reliable way to exchange crypto in Africa.</h2>
                <p>
                  Choose your asset, lock your rate, confirm, and get paid. Every transaction is monitored by our team
                  from start to finish, with most exchanges completed in under 120 seconds.
                </p>
                <Checks
                  items={[
                    "9 supported cryptocurrencies, including BTC, ETH, USDT and SOL",
                    "Rate locked at confirmation, with no mid-transaction changes",
                    "Payouts processed in seconds, not hours",
                    "The app and WhatsApp bot run 24 hours a day, 7 days a week",
                  ]}
                />
                <RateLink className="btn btn--primary">
                  Start an exchange <Icon name="arrow" />
                </RateLink>
              </div>
              <div className="row__ui">
                <img
                  className="row__phone"
                  src="/assets/img/mock-transaction.webp"
                  alt="TWCEO app: a confirmed transaction with network, confirmations and fee"
                  width={640}
                  height={1320}
                  loading="lazy"
                />
              </div>
            </article>

            {/* 2. Bulk exchange */}
            <article className="row row--flip" id="bulk-exchange">
              <div className="row__copy">
                <span className="eyebrow-ink">For businesses and high-volume traders</span>
                <h2>High volume. Competitive rates. Dedicated account management.</h2>
                <p>
                  Built for businesses and high-volume traders. Competitive rates, priority processing, and direct
                  account management for every transaction.
                </p>
                <Checks
                  items={[
                    "Custom rate structures for consistent volume",
                    "A dedicated relationship manager on every account",
                    "Full transaction records for business and accounting",
                    "Minimum volume applies. Ask us for details.",
                  ]}
                />
                <WaLink text="Hi TWCEO, I'd like to ask about bulk exchange." className="btn btn--ink">
                  Enquire about bulk exchange <Icon name="arrow" />
                </WaLink>
              </div>
              <div className="row__ui">
                <div className="ui">
                  <div className="ui__card">
                    <p className="ui__lbl">Business desk</p>
                    <p className="ui__big">
                      Your account<span className="tag">Priority</span>
                    </p>
                    <p className="ui__sub">One relationship manager, one channel, every trade on record.</p>
                  </div>
                  <ul className="ui__list ui__list--plain">
                    <li>
                      <span className="ui__ic ui__ic--app">
                        <img src="/assets/favicon.svg" alt="" width={36} height={36} />
                      </span>
                      <b>
                        Rate structure<small>Set by your volume</small>
                      </b>
                      <span className="r">Custom</span>
                    </li>
                    <li>
                      <span className="ui__ic ui__ic--wa">
                        <Icon name="wa" className="" />
                      </span>
                      <b>
                        Relationship manager<small>Direct line on WhatsApp</small>
                      </b>
                      <span className="r">Assigned</span>
                    </li>
                    <li>
                      <img className="coin" src="/assets/coins/usdt.svg" alt="" width={36} height={36} />
                      <b>
                        Processing<small>Ahead of the queue</small>
                      </b>
                      <span className="r">Priority</span>
                    </li>
                  </ul>
                  <p className="ui__cap">What a business account includes.</p>
                </div>
              </div>
            </article>

            {/* 3. Market updates */}
            <article className="row" id="market-intelligence">
              <div className="row__copy">
                <span className="eyebrow-ink">Market intelligence</span>
                <h2>Exchange with intelligence. Know when to move.</h2>
                <p>
                  Timely market updates and practical insights, delivered to your WhatsApp or email, so you can make
                  informed exchange decisions.
                </p>
                <Checks
                  items={[
                    "Delivered on WhatsApp and by email",
                    "Focused on the assets TradeWithCEO supports",
                    "Short, practical signals with no noise",
                    "Available to every TradeWithCEO client",
                  ]}
                />
                <WaLink text="Hi TWCEO, I'd like to subscribe to market updates." className="btn btn--primary">
                  Subscribe to market updates <Icon name="arrow" />
                </WaLink>
              </div>
              <div className="row__ui">
                <figure className="ui chat" aria-label="Example market update on WhatsApp">
                  <div className="chat__bar">
                    <span className="chat__av">
                      <img src="/assets/logo-white.png" alt="" />
                    </span>
                    <div>
                      <b>TradeWithCEO</b>
                      <small>Market update</small>
                    </div>
                  </div>
                  <div className="chat__body" style={{ minHeight: 0 }}>
                    <p className="chat__day">Today</p>
                    <p className="msg">
                      <b>Morning update</b>
                      <br />
                      Today’s naira rates for USDT, BTC, ETH and SOL, what moved overnight, and anything worth knowing
                      before you trade.<time>08:00</time>
                    </p>
                    <p className="msg msg--me">
                      Thanks. Lock 300 USDT for me
                      <time>
                        08:06 <i className="ticks">✓✓</i>
                      </time>
                    </p>
                  </div>
                  <figcaption className="ui__cap">Example message. Content is illustrative.</figcaption>
                </figure>
              </div>
            </article>

            {/* 4. Business account */}
            <article className="row row--flip" id="business-account">
              <div className="row__copy">
                <span className="eyebrow-ink">For companies and operators</span>
                <h2>A professional exchange service for businesses that deal in crypto.</h2>
                <p>
                  For companies that exchange crypto regularly: streamlined transactions, dedicated support, and
                  reporting built for your accounts team.
                </p>
                <Checks
                  items={[
                    "A dedicated account manager",
                    "Full transaction history and reporting",
                    "Priority exchange processing",
                    "Custom rate structure based on volume",
                  ]}
                />
                <WaLink text="Hi TWCEO, I'd like to open a business account." className="btn btn--ink">
                  Open a business account <Icon name="arrow" />
                </WaLink>
              </div>
              <div className="row__ui">
                <div className="ui">
                  <p className="ui__lbl">Transaction records</p>
                  <div className="table-card">
                    <table className="rates__table">
                      <thead>
                        <tr>
                          <th scope="col">Ref</th>
                          <th scope="col">Trade</th>
                          <th scope="col" className="r">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          ["TW-20418", "Sell 2,500 USDT"],
                          ["TW-20433", "Sell 0.15 BTC"],
                          ["TW-20457", "Buy 1,200 USDT"],
                          ["TW-20462", "Swap ETH → USDT"],
                        ].map(([ref, t]) => (
                          <tr key={ref}>
                            <td>{ref}</td>
                            <td>{t}</td>
                            <td className="r">
                              <span className="chg up">Paid</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="ui__cap">Sample records. References and amounts are illustrative.</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="sec" id="assets">
        <div className="wrap">
          <div className="head head--center">
            <span className="pill">Supported assets</span>
            <h2 style={{ marginTop: 16 }}>Major coins, exchangeable instantly.</h2>
            <p>
              All the major digital assets and a growing list of others, each exchanged at a real-time rate that’s
              confirmed and locked when you trade.
            </p>
          </div>
          <SupportedAssets />
        </div>
      </section>

      <section className="sec sec--tight" id="whats-next">
        <div className="wrap">
          <div className="head head--center">
            <span className="pill">What’s next</span>
            <h2 style={{ marginTop: 16 }}>We’re just getting started.</h2>
            <p>
              The TWCEO app is live on Android and in beta on iPhone. Here’s what we’re building next, to give you more
              control over your crypto.
            </p>
          </div>
          <ol className="nums">
            {ROADMAP.map((t, i) => (
              <li key={t}>
                <i>{i + 1}</i>
                <p>{t}</p>
              </li>
            ))}
          </ol>
          <div className="ctas ctas--center">
            <WaLink text="Hi TWCEO, I'd like early access to new features." className="btn btn--line">
              Register for early access
            </WaLink>
          </div>
        </div>
      </section>

      <CtaBand
        night
        title="Not sure which product suits you?"
        text="Tell our team what you need and we’ll recommend the right fit."
      >
        <WaLink text="Hi TWCEO, I'm not sure which product suits me." className="btn btn--primary btn--lg">
          <Icon name="wa" />
          Speak to our team
        </WaLink>
        <RateLink className="btn btn--glass btn--lg">Get my rate</RateLink>
      </CtaBand>
    </main>
  );
}
