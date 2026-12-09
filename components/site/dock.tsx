"use client";

import { Icon } from "@/components/site/icons";
import { RateLink, WaLink } from "@/components/site/links";
import { useScrollFlag } from "@/lib/use-scroll";

// shown mid-page only: hidden at the top (the hero has the buttons) and near the footer
const midPage = () =>
  scrollY > 560 && scrollY < document.documentElement.scrollHeight - innerHeight - 320;

/** Phones: the main action stays under the thumb. */
export function Dock() {
  const on = useScrollFlag(midPage);
  return (
    <div className={`dock${on ? " is-on" : ""}`}>
      <RateLink className="btn btn--primary">Get my rate</RateLink>
      <WaLink
        text="Hi TWCEO, I'd like to make an exchange."
        bot
        className="btn btn--line icon-only"
        aria-label="Chat on WhatsApp"
      >
        <Icon name="wa" />
      </WaLink>
    </div>
  );
}
