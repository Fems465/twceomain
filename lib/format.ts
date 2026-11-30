export const ngn = (v: number, dp?: number) => {
  const d = dp ?? (v >= 1000 ? 0 : 2);
  return "₦" + v.toLocaleString("en-NG", { minimumFractionDigits: d, maximumFractionDigits: d });
};

export const pct = (c: number) => `${c >= 0 ? "+" : "−"}${Math.abs(c).toFixed(2)}%`;

/** Lagos time (WAT) for a unix timestamp in seconds. */
export const wat = (ts: number) =>
  new Date(ts * 1000).toLocaleTimeString("en-NG", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Lagos",
  });
