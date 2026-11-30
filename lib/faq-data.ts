/**
 * FAQ content, from the "TWCEO Platform FAQs" document (carried over from the previous site).
 * Updated 2026-11-30: the app is live (Google Play; iPhone via TestFlight while the App Store reviews it).
 * Answers are structured blocks so the page renders lists properly and the FAQPage
 * structured data is built from the same source (see answerToText).
 */

import { APP_LINKS } from "@/lib/site-config";

export type FaqBlock =
  | { type: "p"; text: string }
  | { type: "ol" | "ul"; items: { label?: string; text: string }[] }
  | { type: "links"; items: { label: string; href: string }[] };

export type FaqItem = { question: string; answer: FaqBlock[] };
export type FaqCategory = { id: string; title: string; items: FaqItem[] };

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "getting-started",
    title: "General & getting started",
    items: [
      {
        question: "What is TradeWithCEO (TWCEO)?",
        answer: [
          {
            type: "p",
            text: "TWCEO is a crypto trading and wallet platform built for fast, simple transactions. You can deposit, store, swap, buy and sell major cryptocurrencies (such as USDT, BTC, ETH, SOL and more) directly with Nigerian Naira (NGN), through our mobile app and our automated WhatsApp trading assistant.",
          },
        ],
      },
      {
        question: "How do I get started with TWCEO?",
        answer: [
          {
            type: "ol",
            items: [
              { text: "Download the TWCEO app: from Google Play on Android, or through Apple TestFlight on iPhone while the App Store listing is in review." },
              { text: "Sign up with your email address, create a strong password, and choose a unique username." },
              { text: "Verify your email with the one-time code (OTP) to start transacting." },
            ],
          },
          {
            type: "links",
            items: [
              { label: "Get it on Google Play", href: APP_LINKS.android },
              { label: "iPhone: get it on TestFlight", href: APP_LINKS.ios },
            ],
          },
        ],
      },
      {
        question: "Can I trade without the app?",
        answer: [
          {
            type: "p",
            text: "You can message the TWCEO desk on WhatsApp for today’s rate at any time. The WhatsApp bot works with a TWCEO account: once you’ve signed up in the app, switch the bot on there for quick buys and sells at any hour.",
          },
        ],
      },
    ],
  },
  {
    id: "verification",
    title: "Identity verification & account limits (KYC)",
    items: [
      {
        question: "Why do I need to verify my identity?",
        answer: [
          {
            type: "p",
            text: "To comply with financial regulations and protect our community against fraud, TWCEO uses a tiered verification (KYC) system. Higher tiers unlock higher daily transaction and withdrawal limits.",
          },
        ],
      },
      {
        question: "What are the KYC tiers and their requirements?",
        answer: [
          {
            type: "ul",
            items: [
              { label: "Tier 1 (Basic)", text: "A verified email address. Gives you basic wallet creation and entry-level daily transactions." },
              {
                label: "Tier 2 (Standard)",
                text: "Tier 1 plus National Identification Number (NIN) verification, a quick automated facial liveness (selfie) scan, and your residential address. Unlocks higher daily trading and withdrawal limits.",
              },
              {
                label: "Tier 3 (Advanced)",
                text: "Tier 2 plus a government-issued ID document (international passport, driver’s licence or national ID card) and proof of address (utility bill or bank statement). Unlocks maximum daily limits and full platform capabilities.",
              },
            ],
          },
        ],
      },
      {
        question: "How long does identity verification take?",
        answer: [
          {
            type: "ul",
            items: [
              { label: "Tier 1 and Tier 2", text: "Instant and automated, usually under 2 minutes." },
              { label: "Tier 3 (document review)", text: "Reviewed by our compliance team within a few hours to 1 business day." },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "wallets",
    title: "Crypto wallets, deposits & withdrawals",
    items: [
      {
        question: "Which cryptocurrencies does TWCEO support?",
        answer: [
          { type: "p", text: "We support major digital assets, including:" },
          {
            type: "ul",
            items: [
              { text: "Tether (USDT)" },
              { text: "Bitcoin (BTC)" },
              { text: "Ethereum (ETH)" },
              { text: "Solana (SOL)" },
              { text: "USD Coin (USDC)" },
              { text: "BNB (BNB)" },
              { text: "TRON (TRX)" },
              { text: "Litecoin (LTC)" },
              { text: "Bitcoin Cash (BCH)" },
            ],
          },
        ],
      },
      {
        question: "How do I deposit crypto into my TWCEO wallet?",
        answer: [
          {
            type: "ol",
            items: [
              { text: "Open the app and go to Wallets." },
              { text: "Select the cryptocurrency you want to deposit (for example, USDT)." },
              { text: "Choose your network, and make sure it matches exactly, such as TRC20 or BEP20." },
              { text: "Copy your unique deposit address, or scan the QR code from your external wallet or exchange." },
              { text: "Your balance is credited automatically once the blockchain confirms it." },
            ],
          },
        ],
      },
      {
        question: "How long does a crypto deposit or withdrawal take?",
        answer: [
          {
            type: "ul",
            items: [
              { label: "Deposits", text: "Credited automatically as soon as the blockchain confirms the transaction, typically 1 to 10 minutes depending on network traffic." },
              { label: "Withdrawals", text: "Processed automatically through our secure infrastructure. Network confirmation times vary by blockchain." },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "naira",
    title: "Naira (NGN) wallet & bank accounts",
    items: [
      {
        question: "How do I fund my Naira (NGN) balance?",
        answer: [
          {
            type: "ol",
            items: [
              { text: "Go to your NGN Wallet in the app." },
              { text: "Tap Deposit." },
              { text: "Choose bank transfer or debit card." },
              { text: "Follow the on-screen instructions to transfer to your dedicated account. Your NGN balance updates as soon as the payment is confirmed." },
            ],
          },
        ],
      },
      {
        question: "How do I withdraw Naira (NGN) to my bank account?",
        answer: [
          {
            type: "ol",
            items: [
              { text: "Go to NGN Wallet and tap Withdraw." },
              { text: "Select your linked Nigerian bank account, or add a new verified account." },
              { text: "Enter the amount and confirm." },
              { text: "Funds are paid into your bank account within minutes." },
            ],
          },
        ],
      },
      {
        question: "Why must my bank account name match my TWCEO profile?",
        answer: [
          {
            type: "p",
            text: "For your security and to prevent third-party fraud, the name on your bank account must match the legal name verified on your profile. Withdrawals to third-party bank accounts are rejected automatically.",
          },
        ],
      },
    ],
  },
  {
    id: "trading",
    title: "Buying, selling & swapping crypto",
    items: [
      {
        question: "How do I buy crypto with Naira?",
        answer: [
          {
            type: "ol",
            items: [
              { text: "Go to the Exchange / Trade tab." },
              { text: "Select Buy, choose the cryptocurrency you want (for example, USDT), and enter the NGN amount." },
              { text: "Check the live rate and the amount of crypto you’ll receive." },
              { text: "Confirm. Your crypto wallet is credited straight away from your NGN balance." },
            ],
          },
        ],
      },
      {
        question: "How do I sell crypto for Naira?",
        answer: [
          {
            type: "ol",
            items: [
              { text: "Select Sell on the Exchange tab." },
              { text: "Choose the crypto and the amount you want to sell." },
              { text: "Confirm. The naira is credited to your NGN balance straight away, ready to withdraw to your bank account at any time." },
            ],
          },
        ],
      },
      {
        question: "Can I swap one crypto for another?",
        answer: [
          {
            type: "p",
            text: "Yes. Swap directly between supported pairs (for example, BTC to USDT) in real time, without converting back to naira first.",
          },
        ],
      },
    ],
  },
  {
    id: "whatsapp",
    title: "The WhatsApp trading bot",
    items: [
      {
        question: "What is the TWCEO WhatsApp bot?",
        answer: [
          {
            type: "p",
            text: "An automated trading assistant on WhatsApp. Once you switch it on from the app, you can check prices, see your wallet balances, and start buy or sell trades just by chatting.",
          },
        ],
      },
      {
        question: "Is trading over WhatsApp secure?",
        answer: [
          {
            type: "p",
            text: "Yes. The WhatsApp bot only responds to registered phone numbers linked to your TWCEO account. Sensitive actions, such as payouts and withdrawals, need strict confirmation and authentication before they happen.",
          },
        ],
      },
      {
        question: "What is privacy mode?",
        answer: [
          {
            type: "p",
            text: "A setting in the app that hides your trades and shows a decoy balance, for when someone’s looking over your shoulder.",
          },
        ],
      },
    ],
  },
  {
    id: "fees",
    title: "Fees & transparency",
    items: [
      {
        question: "What fees does TWCEO charge?",
        answer: [
          {
            type: "ul",
            items: [
              { label: "Crypto deposits", text: "Free." },
              { label: "Trades and swaps", text: "Real-time rates with no hidden markup. You always see the exact rate and net payout before you confirm." },
              { label: "Crypto withdrawals", text: "The standard network (gas) fee only." },
              { label: "NGN bank withdrawals", text: "A flat processing fee, shown on the confirmation screen before you authorise the transfer." },
              { label: "Your first three trades", text: "Zero fees." },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "App updates & troubleshooting",
    items: [
      {
        question: "Why is the app asking me to update before I can continue?",
        answer: [
          {
            type: "p",
            text: "We release updates regularly to keep your account secure, add features, and stay compatible with banking and blockchain systems.",
          },
          {
            type: "ul",
            items: [
              { label: "Recommended updates", text: "Let you try new features when it suits you." },
              {
                label: "Mandatory updates",
                text: "When a critical security update is released, you’ll be asked to update to the latest version before continuing, so your funds and account stay protected.",
              },
            ],
          },
        ],
      },
      {
        question: "I didn’t receive my verification email or OTP. What should I do?",
        answer: [
          {
            type: "ol",
            items: [
              { text: "Check your spam or junk folder for the email code." },
              { text: "Make sure your phone number has the right country code (+234 for Nigeria) and that your phone can receive SMS." },
              { text: "Tap Resend Code after the 60-second timer." },
              { text: "If it still doesn’t arrive, contact support through in-app chat or WhatsApp." },
            ],
          },
        ],
      },
    ],
  },
];

/** Plain-text rendering of an answer, for FAQPage structured data. */
export function answerToText(answer: FaqBlock[]): string {
  return answer
    .map((b) =>
      b.type === "p"
        ? b.text
        : b.type === "links"
          ? b.items.map((l) => `${l.label}: ${l.href}`).join(" ")
          : b.items.map((i) => (i.label ? `${i.label}: ${i.text}` : i.text)).join(" "),
    )
    .join(" ");
}
