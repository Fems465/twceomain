import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { Dock } from "@/components/site/dock";
import { Footer } from "@/components/site/footer";
import { IconSprite } from "@/components/site/icons";
import { Nav } from "@/components/site/nav";
import { SiteEffects } from "@/components/site/site-effects";
import { CONTACT, SITE_NAME, SITE_URL, SOCIALS } from "@/lib/site-config";

// One family for everything (Clinton, 2026-11-25): rounded like the TWCEO logo, with true tabular figures.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const title = "TradeWithCEO | Crypto to Naira. Made simple.";
const description =
  "Buy and sell BTC, ETH, USDT and 6 more cryptocurrencies for naira. See your rate before you send, get paid in 60 to 120 seconds, and talk to a real person when you need one. On the app and WhatsApp, around the clock.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: SITE_URL },
  openGraph: { title, description, url: SITE_URL, siteName: SITE_NAME, type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#070811",
  viewportFit: "cover",
};

// Organization + WebSite structured data, built only from facts published on the site.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logotwceo.svg`,
      sameAs: SOCIALS.map((s) => s.href),
      contactPoint: {
        "@type": "ContactPoint",
        email: CONTACT.email,
        telephone: CONTACT.phone.replace(/ /g, "-"),
        contactType: "customer support",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Light by default (Clinton): the page stays light even when the device is in dark mode.
    <html lang="en-NG" data-theme="light" className={jakarta.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <IconSprite />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        {children}
        <Footer />
        <Dock />
        <SiteEffects />
      </body>
    </html>
  );
}
