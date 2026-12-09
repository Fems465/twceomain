import { APP_LINKS } from "@/lib/site-config";

/** The iPhone (TestFlight) and Google Play download badges. */
export function StoreBadges() {
  return (
    <>
      {/* iPhone = TestFlight while Apple reviews the App Store listing (APP_LINKS in lib/site-config.ts) */}
      <a
        className="gplay"
        href={APP_LINKS.ios}
        target="_blank"
        rel="noopener"
        aria-label="Get the TWCEO iPhone app on Apple TestFlight"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#fff"
            d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.7zM14.1 5.6c.6-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.1 1.8-1 2.9 1.1.1 2.2-.6 2.8-1.4z"
          />
        </svg>
        <span>
          <small>iPhone, get it on</small>TestFlight
        </span>
      </a>
      <a
        className="gplay"
        href={APP_LINKS.android}
        target="_blank"
        rel="noopener"
        aria-label="Get the TWCEO app on Google Play"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M3.6 1.8 13.3 11.9 3.6 22c-.3-.2-.5-.6-.5-1V2.8c0-.4.2-.8.5-1z" />
          <path fill="#34A853" d="M3.6 1.8 16.6 8.7l-3.3 3.2z" />
          <path fill="#EA4335" d="M3.6 22l9.7-10.1 3.3 3.3z" />
          <path fill="#FBBC04" d="m16.6 8.7 4 2.2c.9.5.9 1.7 0 2.2l-4 2.1-3.3-3.3z" />
        </svg>
        <span>
          <small>GET IT ON</small>Google Play
        </span>
      </a>
    </>
  );
}
