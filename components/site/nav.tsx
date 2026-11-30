"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { RateLink } from "@/components/site/links";
import { useScrollFlag } from "@/lib/use-scroll";

const LINKS = [
  { href: "/#rates", label: "Rates" },
  { href: "/products", label: "Products" },
  { href: "/approach", label: "Our approach" },
  { href: "/partner", label: "Partner" },
  { href: "/faq", label: "FAQ" },
];

const MENU = [
  { href: "/#why", label: "Why TWCEO" },
  { href: "/#how", label: "How it works" },
  { href: "/#rates", label: "Rates" },
  { href: "/products", label: "Products" },
  { href: "/approach", label: "Our approach" },
  { href: "/partner", label: "Partner with us" },
  { href: "/#app", label: "The app" },
  { href: "/faq", label: "FAQ" },
];

const isScrolled = () => scrollY > 40;

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const scrolled = useScrollFlag(isScrolled);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burger.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => (href === pathname ? "page" : undefined);

  return (
    <header className={`nav${scrolled || open ? " is-scrolled" : ""}`}>
      <div className="nav__bar">
        <Link className="brand" href="/" aria-label="TradeWithCEO home">
          <img src="/assets/logo-white.png" alt="TradewithCEO" width={223} height={81} />
        </Link>
        <nav className="nav__links" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="nav__end">
          <Link className="btn btn--primary btn--sm nav__dl" href="/#app">
            Download App
          </Link>
          <button
            ref={burger}
            className="icon-btn nav__burger"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
      </div>
      {/* closes when any link inside is used */}
      <div
        className="menu"
        hidden={!open}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        {MENU.map((l) => (
          <Link key={l.href} href={l.href} aria-current={current(l.href)}>
            {l.label}
          </Link>
        ))}
        <RateLink className="btn btn--primary">Get my rate</RateLink>
      </div>
    </header>
  );
}
