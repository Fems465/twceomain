import type Lenis from "lenis";

/** The page's smooth-scroll instance (null with reduced motion or before it starts). */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

/** Scroll to an element: through Lenis when it's running, natively otherwise. */
export function scrollToEl(el: HTMLElement, center = false) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (instance) {
    instance.scrollTo(el, { offset: center ? -(innerHeight - el.offsetHeight) / 2 : -100 });
  } else {
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: center ? "center" : "start" });
  }
}
