import type { CSSProperties } from "react";
import Link from "next/link";

import { HomeScript } from "@/components/home/home-script";
import { Icon } from "@/components/site/icons";
import { RateLink, WaLink } from "@/components/site/links";
import { StoreBadges } from "@/components/site/store-badges";
import { pageMetadata } from "@/lib/metadata";
import { ALL_ASSETS } from "@/lib/rates";
import { APP_LINKS, CONTACT, REGISTRATION, SOCIALS } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "TradeWithCEO | Crypto to Naira. Made simple.",
  description:
    "Buy and sell BTC, ETH, USDT and 6 more cryptocurrencies for naira. See your rate before you send, get paid in 60 to 120 seconds, and talk to a real person when you need one. On the app and WhatsApp, around the clock.",
  path: "/",
});

const EXCHANGE = "Hi TWCEO, I'd like to make an exchange.";

// Real customer reviews, as published on the previous tradewithceo.com.
const REVIEWS = [
  {
    quote:
      "Traded with TWCEO a couple of times and the transactions have been smooth, with payments coming in on time.",
    name: "Sotonye Kalio",
  },
  {
    quote:
      "Their rates are good, and I like that I don’t have to wait forever to get my payment.",
    name: "Chizi Amadi",
  },
  {
    quote:
      "Honestly, the whole process was easy and my payment came through without any issues.",
    name: "David Igbeta",
  },
  {
    quote: "Good rates, fast transactions, and secure payments.",
    name: "Ronald Dappa",
  },
  {
    quote:
      "I’ve had a good experience with TWCEO so far, and the quick payments make trading with them convenient.",
    name: "Timileyin Adeola",
  },
];
// the second review starts in the middle; the script rotates from there
const slotFor = (i: number) => {
  const d = (i - 1 + REVIEWS.length) % REVIEWS.length;
  return d === 0
    ? "center"
    : d === 1
      ? "right"
      : d === REVIEWS.length - 1
        ? "left"
        : "hidden";
};

const v = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Home() {
  // Registration rows only show once TWCEO has confirmed them (lib/site-config.ts).
  const reg = [
    REGISTRATION.rcNumber && {
      dt: "CAC registration",
      dd: `RC ${REGISTRATION.rcNumber}`,
    },
    REGISTRATION.secStatus && {
      dt: "SEC Nigeria status",
      dd: REGISTRATION.secStatus,
    },
    REGISTRATION.office && { dt: "Registered office", dd: REGISTRATION.office },
  ].filter(Boolean) as { dt: string; dd: string }[];

  return (
    <main id="main">
      {/* HERO: night panel, the promise on top, the live rate card floating on the app */}
      <section className="hero" id="top">
        <div className="panel panel--night hero__panel">
          <div className="wrap hero__in">
            <div className="hero__copy">
              <p className="hero__tag">
                <i aria-hidden="true" />
                <b>Trading since 2022</b>
                <span aria-hidden="true">·</span>Zero fees on your first three
                trades
              </p>
              <h1>
                <span className="l1">
                  <span className="nw">Crypto to Naira.</span>
                </span>{" "}
                <span className="l2">
                  <span className="nw">Made simple.</span>
                </span>
              </h1>
              <p className="lede">
                Buy and sell BTC, ETH, USDT and 6 more cryptocurrencies for
                naira. See your rate before you send, get paid in
                60–120&nbsp;seconds, and talk to a real person whenever you
                need&nbsp;one.
              </p>
              <div className="ctas">
                <RateLink className="btn btn--primary btn--lg">
                  Get my rate <Icon name="arrow" />
                </RateLink>
                <WaLink text={EXCHANGE} bot className="btn btn--glass btn--lg">
                  <Icon name="wa" />
                  Chat on WhatsApp
                </WaLink>
              </div>
              <div className="stores hero__stores">
                <StoreBadges />
              </div>
              <div className="hero__proof">
                <span className="stack" aria-hidden="true">
                  {["usdt", "btc", "eth", "sol"].map((c) => (
                    <img
                      key={c}
                      src={`/assets/coins/${c}.svg`}
                      alt=""
                      width={30}
                      height={30}
                    />
                  ))}
                </span>
                <p>
                  <b>33,000+</b> trades completed since 2022
                </p>
              </div>
            </div>

            {/* Hero scene (Clinton, Scene 5): the TWCEO app on a phone, with the live rate card floating on it */}
            <div className="hero__stage">
              <img
                className="hero__scene"
                src="/assets/img/hero-scene.webp"
                alt="The TWCEO app home screen on an iPhone, showing a naira portfolio balance and assets"
                width={1400}
                height={904}
                fetchPriority="high"
              />
              <dl className="facts" aria-label="TradeWithCEO in numbers">
                <div>
                  <dd>
                    60–120<small>sec</small>
                  </dd>
                  <dt>Typical payout</dt>
                </div>
                <div>
                  <dd>24/7</dd>
                  <dt>App + WhatsApp</dt>
                </div>
                <div>
                  <dd>9</dd>
                  <dt>Assets to trade</dt>
                </div>
              </dl>
              {/* The locked-rate ticket */}
              <form
                className="ticket"
                id="ticket"
                data-ticket
                aria-labelledby="ticket-title"
                noValidate
              >
                <button
                  className="ticket__close"
                  type="button"
                  data-rate-close
                  aria-label="Close"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
                <div className="ticket__top">
                  <h2 id="ticket-title" className="ticket__title">
                    Your rate
                  </h2>
                  <div className="seg" role="radiogroup" aria-label="Trade">
                    <label>
                      <input
                        type="radio"
                        name="side"
                        value="sell"
                        defaultChecked
                      />
                      <span>Sell</span>
                    </label>
                    <label>
                      <input type="radio" name="side" value="buy" />
                      <span>Buy</span>
                    </label>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="amount" data-amount-label>
                    You send
                  </label>
                  <div className="field__row">
                    <input
                      id="amount"
                      name="amount"
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      defaultValue="500"
                      aria-describedby="rate-note"
                    />
                    <img
                      className="field__coin"
                      src="/assets/coins/usdt.svg"
                      alt=""
                      width={28}
                      height={28}
                      data-asset-logo
                    />
                    <select
                      id="asset"
                      name="asset"
                      aria-label="Asset"
                      defaultValue="USDT"
                    >
                      {/* every coin in TWCEO's rate feed (ASSETS in lib/rates.ts) */}
                      {ALL_ASSETS.map((k) => (
                        <option key={k} value={k}>
                          {k}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="ticket__out">
                  <span className="lbl" data-out-label>
                    You receive
                  </span>
                  <output
                    className="num"
                    id="out"
                    htmlFor="amount asset"
                    aria-live="polite"
                  >
                    ₦—
                  </output>
                  <span className="ticket__rate">
                    <span data-rate>—</span> · live rate
                  </span>
                </div>
                <p className="seal" data-seal>
                  <Icon name="lock" />
                  <span data-seal-text>Locks the moment you confirm</span>
                </p>
                <button
                  className="btn btn--primary btn--block"
                  type="submit"
                  data-lock
                >
                  <Icon name="wa" />
                  Lock rate on WhatsApp
                </button>
                <p className="note sr" id="rate-note" data-rate-note>
                  Loading today’s rate…
                </p>
              </form>
              <p className="hero__cap">
                Screens from the TWCEO app. Balances shown are sample data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE RATE TICKER (real data, labelled) */}
      <section className="ticker" aria-label="TWCEO sell rates in naira">
        <p className="ticker__lbl" data-ticker-lbl>
          Live TWCEO rates in naira
        </p>
        <div className="ticker__rail">
          <div className="ticker__track" data-ticker-track>
            <span className="ticker__item muted">Loading rates…</span>
          </div>
        </div>
      </section>

      {/* WHY: TWCEO's four product pillars (launch keynote, 2026-11-27): Simple. Fast. Available. Human. */}
      <section className="sec" id="why">
        <div className="wrap">
          <div className="head head--center">
            <p className="pillars" aria-hidden="true">
              <span>Simple.</span> <span>Fast.</span> <span>Available.</span>{" "}
              <span>Human.</span>
            </p>
            <h2>Built on what you’ve been telling us since&nbsp;2022.</h2>
            <p>
              You asked for simple, fast and always open, with real people
              behind it. So that’s what we built. The convenience of technology,
              with the reassurance of real people.
            </p>
          </div>

          <div className="stackset" data-stack>
            <article className="feat" style={v(0)}>
              <div className="feat__copy">
                <span className="feat__no">01 · Simple</span>
                <h3>Your rate, before you send.</h3>
                <p>
                  No charts to decode, no jargon. See the exact naira rate and
                  your net payout before you commit anything. Once you confirm,
                  the rate is final.
                </p>
                <RateLink className="arrow-btn" aria-label="Get my rate">
                  <Icon name="arrow" />
                </RateLink>
              </div>
              <div className="feat__ui">
                <div className="ui ui--rate">
                  <div className="ui__card">
                    <p className="ui__lbl">1 USDT today</p>
                    <p className="ui__big">
                      <span data-feat-rate>₦—</span>
                      <span className="tag">NGN</span>
                      <span className="chg" data-feat-chg />
                    </p>
                  </div>
                  <ul className="ui__list" data-feat-list>
                    {[
                      ["btc", "Bitcoin", "BTC"],
                      ["eth", "Ethereum", "ETH"],
                      ["sol", "Solana", "SOL"],
                    ].map(([c, n, k]) => (
                      <li key={k}>
                        <img
                          className="coin"
                          src={`/assets/coins/${c}.svg`}
                          alt=""
                          width={36}
                          height={36}
                        />
                        <b>
                          {n}
                          <small>{k}</small>
                        </b>
                        <span className="r">—</span>
                      </li>
                    ))}
                  </ul>
                  <p className="ui__cap" data-feat-cap>
                    Live TWCEO sell rates
                  </p>
                </div>
              </div>
            </article>

            <article className="feat" style={v(1)}>
              <div className="feat__copy">
                <span className="feat__no">02 · Fast</span>
                <h3>Paid in 60 to 120 seconds.</h3>
                <p>
                  Funds are released the moment your trade completes, straight
                  to the bank account in your name. No batches, no office hours.
                </p>
                <Link
                  className="arrow-btn"
                  href="/#how"
                  aria-label="See how it works"
                >
                  <Icon name="arrow" />
                </Link>
              </div>
              <div className="feat__ui">
                <div className="ui ui--track" data-track>
                  <div className="ui__card">
                    <p className="ui__lbl">Payout</p>
                    <p className="ui__big">
                      <span data-chat-out>₦—</span>
                    </p>
                    <p className="ui__sub">to GTBank ••4821 · Ada Okafor</p>
                    <div className="bar">
                      <i data-track-bar />
                    </div>
                  </div>
                  <ol className="track">
                    <li>
                      <i>
                        <Icon name="check" />
                      </i>
                      <b>
                        Rate locked<small>TW-48213</small>
                      </b>
                      <time>0:00</time>
                    </li>
                    <li>
                      <i>
                        <Icon name="check" />
                      </i>
                      <b>
                        500 USDT received<small>Confirmed on-chain</small>
                      </b>
                      <time>0:58</time>
                    </li>
                    <li>
                      <i>
                        <Icon name="check" />
                      </i>
                      <b>
                        Naira sent<small>Done in 1m 42s</small>
                      </b>
                      <time>1:42</time>
                    </li>
                  </ol>
                  <p className="ui__cap">
                    Example trade. Names and numbers are illustrative.
                  </p>
                </div>
              </div>
            </article>

            <article className="feat" style={v(2)}>
              <div className="feat__copy">
                <span className="feat__no">03 · Available</span>
                <h3>Open when you are.</h3>
                <p>
                  Crypto doesn’t keep office hours, and neither do we. The app
                  and the TWCEO WhatsApp bot take trades around the clock: early
                  morning, late night, weekends.
                </p>
                <Link
                  className="arrow-btn"
                  href="/#app"
                  aria-label="Get the app"
                >
                  <Icon name="arrow" />
                </Link>
              </div>
              <div className="feat__ui">
                <div className="ui ui--clock" data-clock>
                  <div className="ui__card">
                    <p className="ui__lbl">Right now in Lagos</p>
                    <p className="ui__big">
                      <span data-clock-time>--:--</span>
                      <span className="tag">WAT</span>
                      <span className="chg up" data-clock-part />
                    </p>
                    <div className="day" aria-hidden="true">
                      <i data-clock-mark />
                    </div>
                    <p className="day__ends" aria-hidden="true">
                      <span>12am</span>
                      <span>6am</span>
                      <span>12pm</span>
                      <span>6pm</span>
                      <span>12am</span>
                    </p>
                  </div>
                  <ul className="ui__list ui__list--status">
                    <li>
                      <span className="ui__ic ui__ic--app">
                        <img
                          src="/assets/favicon.svg"
                          alt=""
                          width={36}
                          height={36}
                        />
                      </span>
                      <b>
                        TWCEO app<small>iPhone and Android</small>
                      </b>
                      <span className="r open">Open</span>
                    </li>
                    <li>
                      <span className="ui__ic ui__ic--wa">
                        <Icon name="wa" className="" />
                      </span>
                      <b>
                        WhatsApp bot<small>Buy and sell in chat</small>
                      </b>
                      <span className="r open">Open</span>
                    </li>
                  </ul>
                  <p className="ui__cap">
                    Live Lagos time. Both run around the clock.
                  </p>
                </div>
              </div>
            </article>

            <article className="feat" style={v(3)}>
              <div className="feat__copy">
                <span className="feat__no">04 · Human</span>
                <h3>Real people behind the tech.</h3>
                <p>
                  The app and the bot handle the speed. When something needs a
                  person (a question, a delay, a second opinion), you talk to
                  someone on the TWCEO desk. Not a script.
                </p>
                <WaLink
                  text={EXCHANGE}
                  className="arrow-btn"
                  aria-label="Talk to the desk on WhatsApp"
                >
                  <Icon name="arrow" />
                </WaLink>
              </div>
              <div className="feat__ui">
                <figure
                  className="ui ui--chat chat"
                  data-chat
                  aria-label="Example WhatsApp conversation with the TWCEO desk"
                >
                  <div className="chat__bar">
                    <span className="chat__av">
                      <img src="/assets/logo-white.png" alt="" />
                    </span>
                    <div>
                      <b>TradeWithCEO</b>
                      <small data-chat-status>online</small>
                    </div>
                  </div>
                  <div className="chat__body">
                    <p className="chat__day">Today</p>
                    <p className="msg msg--me">
                      Hi, I want to sell 500 USDT
                      <time>
                        10:41 <i className="ticks">✓✓</i>
                      </time>
                    </p>
                    <p className="msg">
                      Hi Ada. Your rate is <b data-chat-rate>₦—</b> per USDT.
                      You’ll receive <b data-chat-out>₦—</b> to GTBank ••4821.
                      Rate locked, ref TW-48213.<time>10:41</time>
                    </p>
                    <p className="msg msg--me">
                      Sent
                      <time>
                        10:42 <i className="ticks">✓✓</i>
                      </time>
                    </p>
                    <p className="msg">
                      Received and confirmed. <b data-chat-out>₦—</b> is on its
                      way.<time>10:43</time>
                    </p>
                    <p className="typing" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </p>
                  </div>
                  <figcaption className="ui__cap">
                    Example conversation. Names and numbers are illustrative.
                  </figcaption>
                </figure>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SAFETY & FEES: night panel bento */}
      <section className="sec sec--panel" id="safety">
        <div className="panel panel--night">
          <div className="wrap">
            <div className="head head--split">
              <h2>Know exactly where you stand.</h2>
              <p>
                The rules we keep on every trade, and what each part costs. No
                small print.
              </p>
            </div>
            <div className="bento">
              <article className="bcard bcard--tall">
                <h3>Your agreed rate is final</h3>
                <p>
                  Once your rate is locked, it stays locked. The terms you
                  approve are the terms delivered.
                </p>
                <figure className="receipt">
                  <img
                    src="/assets/img/screen-transaction.webp"
                    alt="A confirmed transaction in the TWCEO app"
                    width={640}
                    height={1368}
                    loading="lazy"
                  />
                </figure>
              </article>
              <article className="bcard bcard--wide">
                <h3>What it costs</h3>
                <dl className="fees">
                  <div>
                    <dt>Crypto deposits</dt>
                    <dd>Free</dd>
                  </div>
                  <div>
                    <dt>Trades and swaps</dt>
                    <dd>Real-time rate, no hidden markup</dd>
                  </div>
                  <div>
                    <dt>Crypto withdrawals</dt>
                    <dd>Network fee only</dd>
                  </div>
                  <div>
                    <dt>Naira withdrawals</dt>
                    <dd>Flat fee, shown before you confirm</dd>
                  </div>
                  <div>
                    <dt>Your first three trades</dt>
                    <dd className="gold">Zero fees</dd>
                  </div>
                </dl>
              </article>
              <article className="bcard">
                <h3>Your name, your bank</h3>
                <p>
                  Payouts only go to a bank account in the name on your verified
                  profile. Third-party withdrawals are rejected automatically.
                </p>
              </article>
              <article className="bcard">
                <h3>Verified in minutes</h3>
                <p>
                  Tier 1 and 2 checks are automatic and usually take under 2
                  minutes. Tier 3 is reviewed within one business day.
                </p>
              </article>
              <article className="bcard bcard--reg">
                {reg.length ? (
                  <>
                    <h3>Registered and regulated</h3>
                    <p>We only state what TradeWithCEO actually holds.</p>
                  </>
                ) : (
                  <>
                    <h3>Questions or complaints</h3>
                    <p>
                      Talk to a real person on the TWCEO desk, or write to us.
                    </p>
                  </>
                )}
                <dl className="reg">
                  {reg.map((r) => (
                    <div key={r.dt}>
                      <dt>{r.dt}</dt>
                      <dd>{r.dd}</dd>
                    </div>
                  ))}
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a className="link" href={`mailto:${CONTACT.email}`}>
                        {CONTACT.email}
                      </a>
                    </dd>
                  </div>
                  {reg.length ? null : (
                    <>
                      <div>
                        <dt>Phone</dt>
                        <dd>
                          <a className="link" href={CONTACT.phoneHref}>
                            {CONTACT.phone}
                          </a>
                        </dd>
                      </div>
                      <div>
                        <dt>WhatsApp</dt>
                        <dd>
                          <WaLink
                            className="link"
                            text="Hi TWCEO, I need help with a trade."
                          >
                            Chat with the desk
                          </WaLink>
                        </dd>
                      </div>
                      <div>
                        <dt>{SOCIALS[0].label}</dt>
                        <dd>
                          <a
                            className="link"
                            href={SOCIALS[0].href}
                            target="_blank"
                            rel="noopener"
                          >
                            {SOCIALS[0].handle}
                          </a>
                        </dd>
                      </div>
                    </>
                  )}
                </dl>
              </article>
            </div>
            <div className="ctas ctas--center">
              <RateLink className="btn btn--primary btn--lg">
                Get my rate
              </RateLink>
              <Link className="btn btn--glass btn--lg" href="/#faq">
                Read the FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS: tabs that play themselves, with the matching phone screen */}
      <section className="sec" id="how">
        <div className="wrap">
          <div className="head head--center">
            <h2>Three steps. Usually under five&nbsp;minutes.</h2>
            <p>
              No funds move until you’ve seen the exact rate and your net
              payout.
            </p>
          </div>
          <div className="steps" data-steps>
            <div className="tabs" role="tablist" aria-label="How it works">
              {["Lock your rate", "Send and confirm", "Get paid"].map(
                (t, i) => (
                  <button
                    key={t}
                    role="tab"
                    id={`t${i + 1}`}
                    aria-controls={`p${i + 1}`}
                    aria-selected={i === 0}
                    tabIndex={i === 0 ? 0 : -1}
                    data-step={i}
                    type="button"
                  >
                    <span>{i + 1}</span>
                    {t}
                    <i className="tabs__bar" aria-hidden="true" />
                  </button>
                ),
              )}
            </div>
            <div className="steps__panel tint">
              <div className="steps__copy">
                <div role="tabpanel" id="p1" aria-labelledby="t1" data-panel>
                  <span className="time">About 1 minute</span>
                  <h3>Lock your rate</h3>
                  <p>
                    Choose your asset and amount. We show your exact rate and
                    what you’ll receive before you commit. Once you confirm, the
                    rate is final.
                  </p>
                </div>
                <div
                  role="tabpanel"
                  id="p2"
                  aria-labelledby="t2"
                  data-panel
                  hidden
                >
                  <span className="time">1–10 minutes on-chain</span>
                  <h3>Send and confirm</h3>
                  <p>
                    Send your crypto or naira. Our team tracks and verifies
                    every step in real time, so you’re never waiting in a queue.
                  </p>
                </div>
                <div
                  role="tabpanel"
                  id="p3"
                  aria-labelledby="t3"
                  data-panel
                  hidden
                >
                  <span className="time">60–120 seconds</span>
                  <h3>Get paid</h3>
                  <p>
                    Funds are released the moment the trade completes, to the
                    bank account in your name. No batches, no office hours.
                  </p>
                </div>
                <RateLink className="btn btn--primary">Get my rate</RateLink>
              </div>
              {/* Real TWCEO app screens in a photographic iPhone mockup */}
              <div className="phones">
                {[
                  [
                    "mock-select",
                    "TWCEO app: choosing the crypto to trade, with live prices",
                  ],
                  [
                    "mock-transaction",
                    "TWCEO app: a confirmed transaction with network, confirmations and fee",
                  ],
                  [
                    "mock-home",
                    "TWCEO app: home screen with naira portfolio balance",
                  ],
                ].map(([f, alt], i) => (
                  <figure
                    key={f}
                    className="mphone mphone--real"
                    data-phone={i}
                    style={{ "--o": i, "--ao": i } as CSSProperties}
                  >
                    <img
                      src={`/assets/img/${f}.webp`}
                      alt={alt}
                      width={640}
                      height={1320}
                      loading="lazy"
                    />
                  </figure>
                ))}
              </div>
            </div>
            <p className="cap">
              Screens from the TWCEO app. Balances and prices shown are sample
              data.
            </p>
          </div>
        </div>
      </section>

      {/* TODAY'S RATES */}
      <section className="sec" id="rates">
        <div className="wrap rates">
          <div className="rates__head">
            <h2>Today’s rates, in&nbsp;naira.</h2>
            <p>
              Our live buy and sell rates, refreshed every minute, so you always
              know where the price is. Your exact rate is locked when you
              confirm a trade.
            </p>
            <RateLink className="btn btn--primary">Get my rate</RateLink>
          </div>
          <div className="rates__copy">
            <div className="table-card">
              <table className="rates__table">
                <thead>
                  <tr>
                    <th scope="col">Asset</th>
                    <th scope="col" className="r">
                      You sell
                    </th>
                    <th scope="col" className="r">
                      You buy
                    </th>
                    <th scope="col" className="r">
                      24h
                    </th>
                    <th scope="col">
                      <span className="sr">Action</span>
                    </th>
                  </tr>
                </thead>
                <tbody data-rates-body>
                  <tr>
                    <td colSpan={5} className="muted">
                      Loading rates…
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="cap" data-rates-updated>
              Loading…
            </p>
          </div>
        </div>
      </section>

      {/* BUSINESS */}
      <section className="sec sec--tight" id="business">
        <div className="wrap">
          <div className="biz tint">
            <div className="biz__copy">
              <span className="pill">For businesses</span>
              <h2>
                High volume. Custom rates. One person who knows your account.
              </h2>
              <p>
                For companies and high-volume traders who exchange crypto
                regularly. Minimum volume applies.
              </p>
              <WaLink
                text="Hi TWCEO, I'd like to ask about bulk exchange for my business."
                className="btn btn--ink"
              >
                Enquire about bulk exchange <Icon name="arrow" />
              </WaLink>
            </div>
            <ul className="biz__list">
              {[
                "Custom rate structure for consistent volume",
                "A dedicated relationship manager on every account",
                "Priority processing",
                "Full transaction records for your accounts team",
              ].map((t) => (
                <li key={t}>
                  <Icon name="check" className="" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* APP: live on Google Play, TestFlight on iPhone */}
      <section className="sec sec--panel" id="app">
        <div className="panel panel--night app">
          <div className="wrap app__in">
            <div className="app__copy">
              <p className="eyebrow eyebrow--night">The TWCEO app</p>
              <h2>Trade like a CEO, from your phone.</h2>
              <p className="lede">
                Your naira portfolio, live prices and every trade in one place.
                Send, receive, buy and withdraw without leaving the app.
              </p>
              <ul className="app__list">
                {[
                  "Naira balance and assets at a glance",
                  "Privacy mode: hides your trades and shows a decoy balance",
                  "Switch on the WhatsApp bot for quick buys and sells, any hour",
                  "Full history of every transaction",
                ].map((t) => (
                  <li key={t}>
                    <Icon name="check" className="" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="stores">
                <StoreBadges />
                <WaLink text={EXCHANGE} bot className="btn btn--glass btn--lg">
                  <Icon name="wa" />
                  Or trade on WhatsApp
                </WaLink>
              </div>
              <p className="app__next">
                <b>Version 1.0.</b> We’re just getting started.
              </p>
              <p className="app__cap">
                On iPhone, the app installs through Apple’s TestFlight while the
                App Store listing is in review. Balances shown in the app image
                are sample data.
              </p>
            </div>
            <div className="app__stage">
              <img
                className="app__mock"
                src="/assets/img/app-mockup.webp"
                alt="A customer holding up the TWCEO app, showing a naira portfolio balance and her assets"
                width={900}
                height={1341}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS: five real reviews, three on show, the middle one forward */}
      <section className="sec" id="reviews">
        <div className="reviews-light">
          <div className="wrap">
            <div className="head head--center">
              <p className="hero__tag tag--sm">From our customers</p>
              <h2>What people say once their money&nbsp;lands.</h2>
            </div>
            <div
              className="tcards"
              data-tcards
              aria-roledescription="carousel"
              aria-label="Customer reviews"
            >
              {REVIEWS.map((r, i) => (
                <blockquote
                  key={r.name}
                  className="tcard"
                  data-slot={slotFor(i)}
                  aria-hidden={slotFor(i) !== "center"}
                  aria-label={`Review ${i + 1} of ${REVIEWS.length}`}
                >
                  <img
                    className="tcard__av"
                    src={`/assets/avatars/r${i + 1}.svg`}
                    alt=""
                    width={64}
                    height={64}
                    loading="lazy"
                  />
                  <p>“{r.quote}”</p>
                  <footer>
                    <b>{r.name}</b>
                    <small>TWCEO customer</small>
                  </footer>
                </blockquote>
              ))}
            </div>
            <div className="tnav">
              <button
                className="tnav__btn"
                type="button"
                data-t-prev
                aria-label="Previous review"
              >
                <Icon name="left" />
              </button>
              <button
                className="tnav__btn"
                type="button"
                data-t-next
                aria-label="Next review"
              >
                <Icon name="right" />
              </button>
            </div>
            <p className="tnote">
              <WaLink
                className="link"
                text="Hi TWCEO, I'd like to leave a review of my trade."
              >
                Traded with us? Leave a review
              </WaLink>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ: the most asked; the rest live on /faq */}
      <section className="sec" id="faq">
        <div className="wrap faq">
          <div className="faq__head">
            <h2>Straight answers.</h2>
            <p>
              Can’t find yours?{" "}
              <WaLink className="link" text="Hi TWCEO, I have a question.">
                Ask the desk on WhatsApp
              </WaLink>{" "}
              or read the{" "}
              <Link className="link" href="/faq">
                full FAQ
              </Link>
              .
            </p>
          </div>
          <div className="faq__list">
            <details>
              <summary>What fees does TWCEO charge?</summary>
              <div className="ans">
                <p>
                  Crypto deposits are free. Trades and swaps use a real-time
                  rate with no hidden markup, and you see your exact rate and
                  net payout before you confirm. Crypto withdrawals pay the
                  network fee only. Naira withdrawals have a flat processing
                  fee, shown before you authorise the transfer. Your first three
                  trades carry zero fees.
                </p>
              </div>
            </details>
            <details>
              <summary>How long does identity verification take?</summary>
              <div className="ans">
                <p>
                  Tier 1 and Tier 2 are instant and automated, usually under 2
                  minutes. Tier 3 is reviewed by our compliance team within a
                  few hours to one business day.
                </p>
              </div>
            </details>
            <details>
              <summary>How long do deposits and payouts take?</summary>
              <div className="ans">
                <p>
                  Crypto deposits credit as soon as the blockchain confirms
                  them, typically 1 to 10 minutes depending on network traffic.
                  Once a trade completes, most payouts arrive within 60 to 120
                  seconds.
                </p>
              </div>
            </details>
            <details>
              <summary>Why must my bank account name match my profile?</summary>
              <div className="ans">
                <p>
                  For your security and to prevent third-party fraud, payouts
                  only go to a bank account in the legal name verified on your
                  profile. Withdrawals to third-party accounts are rejected
                  automatically.
                </p>
              </div>
            </details>
            <details>
              <summary>Is trading over WhatsApp secure?</summary>
              <div className="ans">
                <p>
                  Yes. Our WhatsApp agent only responds to registered phone
                  numbers linked to your TWCEO account, and sensitive actions
                  such as payouts and withdrawals need strict confirmation
                  before they happen.
                </p>
              </div>
            </details>
            <details>
              <summary>Can I swap one crypto for another?</summary>
              <div className="ans">
                <p>
                  Yes. Swap directly between supported pairs, for example BTC to
                  USDT, in real time without converting back to naira first.
                </p>
              </div>
            </details>
            <details>
              <summary>Is there a TWCEO app?</summary>
              <div className="ans">
                <p>
                  Yes. On Android, get it from{" "}
                  <a
                    className="link"
                    href={APP_LINKS.android}
                    target="_blank"
                    rel="noopener"
                  >
                    Google Play
                  </a>
                  . On iPhone, install it through{" "}
                  <a
                    className="link"
                    href={APP_LINKS.ios}
                    target="_blank"
                    rel="noopener"
                  >
                    Apple TestFlight
                  </a>{" "}
                  while the App Store listing is in review. After setup, switch
                  on the TWCEO WhatsApp bot from the app for quick buys and
                  sells at any hour, and turn on privacy mode to hide your
                  trades and show a decoy balance when someone’s looking over
                  your shoulder.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* phones: the rate card moves into this sheet (see home-script) */}
      <div className="rate-scrim" data-rate-close />
      <div className="rate-sheet" data-rate-sheet />

      <HomeScript />
    </main>
  );
}
