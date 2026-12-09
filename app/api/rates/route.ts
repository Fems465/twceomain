import { ASSETS, type AssetKey, type Rate, type RatesPayload } from "@/lib/rates";

/**
 * GET /api/rates: TWCEO's live naira rates for the site, read on the server.
 * The TWCEO API doesn't accept browser requests from the site's domains (CORS),
 * and allows 60 requests a minute, so the server reads it at most every 30 seconds
 * and every visitor shares that copy.
 */

// Dev / sandbox feed for now. Before launch, set RATES_API_URL to the production address.
const TWCEO_RATES = process.env.RATES_API_URL || "https://dev-api.tradewithceo.com/v1/exchange/rates";
// TWCEO's feed has no 24h change, so that one figure comes from CoinGecko. Best effort.
const MARKET_CHANGE =
  "https://api.coingecko.com/api/v3/simple/price?ids=" +
  Object.values(ASSETS)
    .map((a) => a.id)
    .join(",") +
  "&vs_currencies=ngn&include_24hr_change=true";

const FRESH_MS = 30_000;
// if the feed is down, keep serving the last good rates (with their real time) for 10 minutes
const STALE_OK_MS = 10 * 60_000;

type FeedRow = {
  currency?: string;
  buyRateNgn?: string;
  sellRateNgn?: string;
  isBuyActive?: boolean;
  isSellActive?: boolean;
  minCryptoAmount?: string | null;
};

let last: RatesPayload | null = null;
let lastAt = 0;
let inflight: Promise<void> | null = null;

async function getJson(url: string, ms: number): Promise<unknown> {
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(ms) });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
  return res.json();
}

async function refresh() {
  const [feed, market] = await Promise.allSettled([getJson(TWCEO_RATES, 8000), getJson(MARKET_CHANGE, 5000)]);
  if (feed.status === "rejected") throw feed.reason;

  // the feed wraps the list as { status, success, message, data: [...] }
  const body = feed.value as { data?: unknown } | unknown[];
  const rows = (Array.isArray(body) ? body : body?.data) as FeedRow[] | undefined;
  if (!Array.isArray(rows)) throw new Error("Unexpected rate feed shape");

  const change =
    market.status === "fulfilled" ? (market.value as Record<string, { ngn_24h_change?: number }>) : {};

  const rates: Partial<Record<AssetKey, Rate>> = {};
  for (const row of rows) {
    const k = String(row.currency || "").toUpperCase() as AssetKey;
    if (!(k in ASSETS)) continue;
    const sell = Number(row.sellRateNgn);
    const buy = Number(row.buyRateNgn);
    if (!(sell > 0 && buy > 0)) continue;
    const chg = change[ASSETS[k].id]?.ngn_24h_change;
    rates[k] = {
      sell,
      buy,
      chg: typeof chg === "number" && Number.isFinite(chg) ? chg : null,
      canSell: row.isSellActive !== false,
      canBuy: row.isBuyActive !== false,
      min: Number(row.minCryptoAmount) || 0,
    };
  }
  if (!Object.keys(rates).length) throw new Error("No usable rates in the feed");

  last = { at: Math.floor(Date.now() / 1000), rates };
  lastAt = Date.now();
}

export async function GET() {
  if (!last || Date.now() - lastAt > FRESH_MS) {
    // one refresh at a time, however many visitors ask at once
    inflight ??= refresh()
      .catch((err) => console.error("[api/rates]", err))
      .finally(() => {
        inflight = null;
      });
    await inflight;
  }

  if (last && Date.now() - lastAt <= STALE_OK_MS) {
    return Response.json(last, {
      headers: { "Cache-Control": "public, max-age=0, s-maxage=30, stale-while-revalidate=30" },
    });
  }
  return Response.json({ error: "Rates are unavailable right now." }, { status: 503, headers: { "Cache-Control": "no-store" } });
}
