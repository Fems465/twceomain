"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

import { scrollToEl, setLenis } from "@/lib/lenis";

// blocks that rise in as they scroll into view (homepage and inner pages)
const REVEAL = [
  ".head", ".ticker", ".bento > *", ".tabs", ".steps__panel", ".rates__copy", ".biz",
  ".app__copy", ".faq__head", ".faq__list details", ".foot__top > *", ".foot__rate",
  ".feat__copy", ".feat__ui", ".row", ".cards > *", ".nums li", ".process li", ".assets",
  ".band", ".enquiry > *", ".faqp__cat", ".quote-band blockquote",
].join(", ");

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Site-wide behaviour: smooth scrolling, gliding in-page links, reveal on scroll. */
export function SiteEffects() {
  const pathname = usePathname();

  // Lenis smooth scroll, once for the whole visit (off for reduced motion)
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    setLenis(lenis);
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // links to a section of the page you're already on glide there instead of jumping
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("data-focus-ticket")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash.length < 2) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault(); // capture phase, so next/link sees it and stays put
      scrollToEl(target);
      history.replaceState(history.state, "", url.hash);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // reveal on scroll, from a visible resting state; re-armed on every page
  useEffect(() => {
    if (reducedMotion() || !("IntersectionObserver" in window)) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el, i) => {
      if (el.getBoundingClientRect().top < innerHeight) return; // already on screen: leave it be
      el.classList.add("rv");
      el.style.transitionDelay = (i % 3) * 70 + "ms";
      io.observe(el);
    });
    return () => {
      io.disconnect();
      els.forEach((el) => {
        el.classList.remove("rv", "in");
        el.style.transitionDelay = "";
      });
    };
  }, [pathname]);

  return null;
}
