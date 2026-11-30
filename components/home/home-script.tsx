"use client";

import { useLayoutEffect } from "react";

import { initHome } from "@/components/home/init-home";

/**
 * Runs the homepage behaviour (rate card, live rates, pillars, tabs, reviews, hero network).
 * A layout effect, so the rate card is put back in the hero before React removes the page.
 */
export function HomeScript() {
  useLayoutEffect(() => initHome(), []);
  return null;
}
