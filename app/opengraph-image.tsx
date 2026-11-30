import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The preview image when a TradeWithCEO link is shared. Built at build time from the brand:
// night panel, white logo, the primary message. Plus Jakarta Sans is bundled (OFL, Fontsource 5.2.7).
export const alt = "TradeWithCEO: Crypto to Naira. Made simple.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [semi, bold, logo] = await Promise.all([
    readFile(join(process.cwd(), "app/og-fonts/jakarta-600.woff")),
    readFile(join(process.cwd(), "app/og-fonts/jakarta-700.woff")),
    readFile(join(process.cwd(), "public/assets/logo-white.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0C0B17",
          backgroundImage: "radial-gradient(70% 70% at 88% 0%, rgba(107, 70, 224, 0.45), rgba(12, 11, 23, 0) 70%)",
          color: "#fff",
          fontFamily: "Jakarta",
        }}
      >
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={logoSrc} width={268} height={97} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -4, lineHeight: 1.02 }}>Crypto to Naira.</div>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -4, lineHeight: 1.02, color: "#A39DBE" }}>
            Made simple.
          </div>
          <div style={{ marginTop: 30, fontSize: 30, fontWeight: 600, color: "#B3ADCA" }}>
            Your rate before you send. Paid in 60–120 seconds.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 26, fontWeight: 600 }}>
          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: 999,
              backgroundColor: "#FFD97D",
              color: "#3D2A00",
            }}
          >
            tradewithceo.com
          </div>
          <div style={{ marginLeft: 20, color: "#BEB7D9" }}>BTC · ETH · USDT · SOL and 20+ assets</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Jakarta", data: semi, weight: 600, style: "normal" },
        { name: "Jakarta", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
