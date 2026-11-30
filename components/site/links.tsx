import Link from "next/link";

import { waLink } from "@/lib/site-config";

/** Opens a WhatsApp chat with the desk, first message pre-typed. */
export function WaLink({
  text,
  className,
  children,
  ...rest
}: {
  text: string;
  className?: string;
  children: React.ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel">) {
  return (
    <a className={className} href={waLink(text)} target="_blank" rel="noopener" {...rest}>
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
