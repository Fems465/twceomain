/**
 * Indicative market rates in naira, from CoinGecko's public API, shared by every
 * part of the page that shows a rate (one request, however many listeners).
 * Labelled "indicative" wherever it appears; the page never invents a rate.
 * Swap RATE_SOURCE for TWCEO's own rate feed when they share it.
 */

export const ASSETS = {
  USDT: { id: "tether", name: "Tether" },
  BTC: { id: "bitcoin", name: "Bitcoin" },
  ETH: { id: "ethereum", name: "Ethereum" },
  SOL: { id: "solana", name: "Solana" },
  USDC: { id: "usd-coin", name: "USD Coin" },
  BNB: { id: "binancecoin", name: "BNB" },
  TRX: { id: "tron", name: "TRON" },
  LTC: { id: "litecoin", name: "Litecoin" },
  BCH: { id: "bitcoin-cash", name: "Bitcoin Cash" },
} as const;

export type AssetKey = keyof typeof ASSETS;
/** The four the rate card and homepage table trade in. */
export const TRADE_ASSETS: AssetKey[] = ["USDT", "BTC", "ETH", "SOL"];

export type Rate = { ngn: number; chg: number };
export type RatesState = {
  rates: Partial<Record<AssetKey, Rate>> | null;
  /** unix seconds of the newest quote */
  at: number;
  /** true when the last fetch failed and there is nothing to show */
  failed: boolean;
};

const RATE_SOURCE =
  "https://api.coingecko.com/api/v3/simple/price?ids=" +
  Object.values(ASSETS)
    .map((a) => a.id)
    .join(",") +
  "&vs_currencies=ngn&include_24hr_change=true&include_last_updated_at=true";
const REFRESH_MS = 60_000;

export const EMPTY_RATES: RatesState = { rates: null, at: 0, failed: false };
let state: RatesState = EMPTY_RATES;
/** For useSyncExternalStore: the same object until the rates change. */
export const getRates = () => state;
export const getServerRates = () => EMPTY_RATES;
const listeners = new Set<(s: RatesState) => void>();
let timer: ReturnType<typeof setInterval> | undefined;

async function load() {
  try {
    const res = await fetch(RATE_SOURCE, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const j = (await res.json()) as Record<
      string,
      { ngn?: number; ngn_24h_change?: number; last_updated_at?: number }
    >;
    const next: Partial<Record<AssetKey, Rate>> = {};
    let at = 0;
    for (const [k, m] of Object.entries(ASSETS) as [AssetKey, (typeof ASSETS)[AssetKey]][]) {
      const d = j[m.id];
      if (d && Number.isFinite(d.ngn)) {
        next[k] = { ngn: d.ngn as number, chg: d.ngn_24h_change || 0 };
        at = Math.max(at, d.last_updated_at || 0);
      }
    }
    if (!Object.keys(next).length) throw new Error("no rates");
    state = { rates: next, at: at || Math.floor(Date.now() / 1000), failed: false };
  } catch {
    // keep the last good rates if there are any; only report failure when there's nothing
    if (!state.rates) state = { ...state, failed: true };
  }
  listeners.forEach((fn) => fn(state));
}

/** Listen for rates. Starts polling with the first listener and stops with the last. */
export function subscribeRates(fn: (s: RatesState) => void) {
  listeners.add(fn);
  if (listeners.size === 1) {
    load();
    timer = setInterval(() => {
      if (!document.hidden) load();
    }, REFRESH_MS);
  }
  return () => {
    listeners.delete(fn);
    if (!listeners.size && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

export const coinSrc = (k: string) => `/assets/coins/${k.toLowerCase()}.svg`;
