/**
 * TWCEO's live naira rates, shared by every part of the page that shows a rate
 * (one request, however many listeners). The browser asks our own /api/rates,
 * which reads TWCEO's rate feed on the server (app/api/rates/route.ts).
 * The page never invents a rate: if the feed is down, it says so.
 */

/** Coins the site knows about. `id` is CoinGecko's id, used only for the 24h change. */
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
/** The four the homepage rates table and ticker show (the rate card offers every asset). */
export const TRADE_ASSETS: AssetKey[] = ["USDT", "BTC", "ETH", "SOL"];

export type Rate = {
  /** naira per coin when the customer sells to TWCEO */
  sell: number;
  /** naira per coin when the customer buys from TWCEO */
  buy: number;
  /** 24-hour market change in %, or null when it isn't available */
  chg: number | null;
  canSell: boolean;
  canBuy: boolean;
  /** smallest trade, in coin units (0 = no minimum given) */
  min: number;
};

/** What /api/rates returns. */
export type RatesPayload = {
  /** unix seconds when the server read TWCEO's feed */
  at: number;
  rates: Partial<Record<AssetKey, Rate>>;
};

export type RatesState = {
  rates: Partial<Record<AssetKey, Rate>> | null;
  /** unix seconds of the rates shown */
  at: number;
  /** true when the last fetch failed and there is nothing to show */
  failed: boolean;
};

const RATE_SOURCE = "/api/rates";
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
    const j = (await res.json()) as RatesPayload;
    if (!j?.rates || !Object.keys(j.rates).length) throw new Error("no rates");
    state = { rates: j.rates, at: j.at || Math.floor(Date.now() / 1000), failed: false };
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
