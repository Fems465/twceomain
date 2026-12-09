"use client";

import { useSyncExternalStore } from "react";

import { ngn, wat } from "@/lib/format";
import { ASSETS, coinSrc, getRates, getServerRates, subscribeRates, type AssetKey } from "@/lib/rates";

/** Every supported coin with TWCEO's live naira sell rate. */
export function SupportedAssets() {
  const s = useSyncExternalStore(subscribeRates, getRates, getServerRates);
  const keys = Object.keys(ASSETS) as AssetKey[];
  return (
    <>
      <ul className="assets">
        {keys.map((k) => {
          const r = s.rates?.[k];
          return (
            <li key={k}>
              <img className="coin" src={coinSrc(k)} alt="" width={36} height={36} loading="lazy" />
              <b>
                {ASSETS[k].name}
                <small>{k}</small>
              </b>
              <span className={r ? "r" : "r muted"}>{r ? ngn(r.sell) : "—"}</span>
            </li>
          );
        })}
      </ul>
      <p className="cap">
        {s.rates
          ? `Live TWCEO sell rates (what you get per coin) · updated ${wat(s.at)} WAT. Your exact rate is the one you confirm.`
          : s.failed
            ? "Live rates aren’t available right now. Ask the desk on WhatsApp for today’s rate."
            : "Loading today’s rates…"}
      </p>
    </>
  );
}
