"use client";

import { useSyncExternalStore } from "react";

import { RateLink } from "@/components/site/links";
import { ngn, wat } from "@/lib/format";
import { getRates, getServerRates, subscribeRates } from "@/lib/rates";

/** Today's USDT rate in the footer (indicative, from the shared rate feed). */
export function FootRate() {
  const s = useSyncExternalStore(subscribeRates, getRates, getServerRates);
  const u = s.rates?.USDT;
  return (
    <div className="foot__rate">
      <img className="foot__rate-ic" src="/assets/coins/usdt.svg" alt="" width={48} height={48} loading="lazy" />
      <div className="foot__rate-txt">
        <p className="foot__rate-h">Today’s USDT rate</p>
        <p className="foot__rate-n">
          <span>{u ? ngn(u.ngn, 2) : "₦—"}</span>
          <small>
            {u ? `indicative · updated ${wat(s.at)} WAT` : s.failed ? "ask the desk on WhatsApp" : ""}
          </small>
        </p>
      </div>
      <RateLink className="btn btn--primary">Lock it on WhatsApp</RateLink>
    </div>
  );
}
