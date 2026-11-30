/**
 * Facts about TradeWithCEO used across the site. Change them here, not in pages.
 */

// tradewithceo.com redirects to www, so www is the canonical address.
export const SITE_URL = "https://www.tradewithceo.com";
export const SITE_NAME = "TradeWithCEO";

export const CONTACT = {
  email: "info@tradewithceo.com",
  phone: "+234 905 649 1780",
  phoneHref: "tel:+2349056491780",
  // TO CONFIRM with TWCEO: the WhatsApp bot number. Until then, the footer number.
  whatsapp: "2349056491780",
};

export const SOCIALS = [
  { label: "Instagram", handle: "@tw.ceo", href: "https://www.instagram.com/tw.ceo" },
  { label: "Facebook", handle: "@Tradewithceo", href: "https://www.facebook.com/Tradewithceo" },
];

export const APP_LINKS = {
  android: "https://play.google.com/store/apps/details?id=com.tradewithceo.twceo",
  // iPhone installs through TestFlight while Apple reviews the App Store listing.
  // When the listing is live, swap this for the App Store URL and relabel the badge.
  ios: "https://testflight.apple.com/join/emX7Azhr",
};

/**
 * Registration details stay hidden until TWCEO confirms them.
 * Fill a value in and it appears on the homepage safety card and in the footer.
 * Never put a licence here that TradeWithCEO doesn't hold.
 */
export const REGISTRATION: {
  rcNumber: string | null;
  secStatus: string | null;
  office: string | null;
} = {
  rcNumber: null,
  secStatus: null,
  office: null,
};

/** A WhatsApp chat with the TWCEO desk, with the first message already typed. */
export function waLink(text = "Hi TWCEO") {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}
