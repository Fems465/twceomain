import Link from "next/link";

import { FootRate } from "@/components/site/foot-rate";
import { Icon } from "@/components/site/icons";
import { RateLink, WaLink } from "@/components/site/links";
import { CONTACT, REGISTRATION, SOCIALS } from "@/lib/site-config";

const COMPANY = [
  { href: "/#app", label: "Get the app" },
  { href: "/products", label: "Products" },
  { href: "/approach", label: "Our approach" },
  { href: "/partner", label: "Partner with us" },
  { href: "/faq", label: "FAQ" },
];

const LEGAL = [
  { href: "/terms", label: "Terms of use" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/cookies", label: "Cookie policy" },
  { href: "/disclaimers", label: "Disclaimers" },
];

/** Night panel with the final call to action and a live rate card. */
export function Footer() {
  return (
    <footer className="foot">
      <div className="panel panel--night">
        <div className="wrap">
          <div className="foot__top">
            <div className="foot__cta">
              <h2>Ready to see your rate?</h2>
              <p>It takes about a minute. Nothing moves until you confirm.</p>
              <div className="ctas">
                <RateLink className="btn btn--primary btn--lg">Get my rate</RateLink>
                <WaLink text="Hi TWCEO, I'd like to make an exchange." bot className="btn btn--glass btn--lg">
                  <Icon name="wa" />
                  WhatsApp
                </WaLink>
              </div>
            </div>
            <nav className="foot__col" aria-label="Company">
              <b>Company</b>
              {COMPANY.map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </nav>
            <nav className="foot__col" aria-label="Legal">
              <b>Legal</b>
              {LEGAL.map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="foot__col">
              <b>Contact</b>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              {SOCIALS.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener">
                  {s.label} {s.handle}
                </a>
              ))}
            </div>
          </div>

          <FootRate />

          <div className="foot__base">
            <img className="foot__logo" src="/assets/logo-white.png" alt="TradewithCEO" width={223} height={81} loading="lazy" />
            <p>
              © {new Date().getFullYear()} TradeWithCEO
              {REGISTRATION.rcNumber ? ` · RC ${REGISTRATION.rcNumber}` : null}
            </p>
            <p className="foot__legal">
              Crypto prices move quickly and can fall as well as rise. Rates shown on this site are
              indicative; your exact rate is the one you confirm.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
