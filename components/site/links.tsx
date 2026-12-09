import Link from "next/link";

import { waLink } from "@/lib/site-config";

/**
 * Opens a WhatsApp chat, first message pre-typed: the support desk by default,
 * or the trading bot with `bot` (for buy/sell links).
 */
export function WaLink({
  text,
  bot = false,
  className,
  children,
  ...rest
}: {
  text: string;
  bot?: boolean;
  className?: string;
  children: React.ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel">) {
  return (
    <a className={className} href={waLink(text, bot ? "bot" : "support")} target="_blank" rel="noopener" {...rest}>
      {children}
    </a>
  );
}

/**
 * "Get my rate": on the homepage it glides to the rate card (or opens the rate
 * sheet on phones); from any other page it goes to the homepage and does the same.
 */
export function RateLink({
  className,
  children,
  ...rest
}: {
  className?: string;
  children: React.ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <Link className={className} href="/#ticket" data-focus-ticket="" {...rest}>
      {children}
    </Link>
  );
}
