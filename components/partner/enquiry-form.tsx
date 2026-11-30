"use client";

import { useEffect, useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { CONTACT, waLink } from "@/lib/site-config";

export const PARTNERSHIP_TYPES = [
  "Referral Partner",
  "Business Integration",
  "Affiliate Programme",
  "Institutional & Corporate",
  "Not sure yet",
];

type Values = { name: string; email: string; whatsapp: string; type: string; overview: string };
type Errors = Partial<Record<keyof Values, string>>;
const EMPTY: Values = { name: "", email: "", whatsapp: "", type: "", overview: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Full name is required.";
  if (!v.email.trim()) e.email = "Email address is required.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (!v.whatsapp.trim()) e.whatsapp = "WhatsApp number is required.";
  if (!v.type) e.type = "Choose a partnership type.";
  if (v.overview.trim().length < 20) e.overview = "Tell us a little more (at least 20 characters).";
  return e;
}

const compose = (v: Values) =>
  [
    "Hi TWCEO, I'd like to discuss a partnership.",
    "",
    `Name: ${v.name.trim()}`,
    `Email: ${v.email.trim()}`,
    `WhatsApp: ${v.whatsapp.trim()}`,
    `Partnership type: ${v.type}`,
    "",
    v.overview.trim(),
  ].join("\n");

/**
 * Partnership enquiry. The site has no backend, so a valid enquiry is handed to the
 * partnerships desk on WhatsApp (with an email option), already written out.
 * The previous form showed "Enquiry received" without sending anything.
 */
export function EnquiryForm() {
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);

  // "Become a referral partner" etc. on the cards pre-select the type
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.<HTMLElement>("[data-partner-type]");
      if (a?.dataset.partnerType) setV((cur) => ({ ...cur, type: a.dataset.partnerType as string }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => setV((cur) => ({ ...cur, [k]: e.target.value }));

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate(v);
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      document.getElementById(`enq-${first}`)?.focus();
      return;
    }
    const msg = compose(v);
    window.open(waLink(msg), "_blank", "noopener");
    setSent(msg);
  };

  if (sent) {
    const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Partnership enquiry")}&body=${encodeURIComponent(sent)}`;
    return (
      <div className="form" aria-live="polite">
        <div className="form__done">
          <Icon name="check" />
          <h3>Your enquiry is ready to send.</h3>
          <p>
            We’ve opened WhatsApp with your enquiry written out. Press send there and our partnerships team will reply
            within 24 hours. No WhatsApp? Send it by email instead.
          </p>
          <div className="ctas">
            <a className="btn btn--primary" href={waLink(sent)} target="_blank" rel="noopener">
              <Icon name="wa" />
              Open WhatsApp again
            </a>
            <a className="btn btn--line" href={mail}>
              Send by email
            </a>
          </div>
          <button
            className="link"
            type="button"
            onClick={() => {
              setV(EMPTY);
              setSent(null);
            }}
          >
            Start a new enquiry
          </button>
        </div>
      </div>
    );
  }

  const field = (k: keyof Values) => ({
    id: `enq-${k}`,
    value: v[k],
    onChange: set(k),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `enq-${k}-err` : undefined,
  });
  const err = (k: keyof Values) =>
    errors[k] ? (
      <p className="form__err" id={`enq-${k}-err`}>
        {errors[k]}
      </p>
    ) : null;

  return (
    <form className="form" noValidate onSubmit={submit}>
      <div className="form__f">
        <label htmlFor="enq-name">Full name</label>
        <input type="text" autoComplete="name" placeholder="Your name" {...field("name")} />
        {err("name")}
      </div>
      <div className="form__f">
        <label htmlFor="enq-email">Email address</label>
        <input type="email" autoComplete="email" placeholder="you@company.com" {...field("email")} />
        {err("email")}
      </div>
      <div className="form__f">
        <label htmlFor="enq-whatsapp">WhatsApp number</label>
        <input type="tel" autoComplete="tel" placeholder="+234 800 000 0000" {...field("whatsapp")} />
        {err("whatsapp")}
      </div>
      <div className="form__f">
        <label htmlFor="enq-type">Partnership type</label>
        <select {...field("type")}>
          <option value="" disabled>
            Choose a partnership type
          </option>
          {PARTNERSHIP_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {err("type")}
      </div>
      <div className="form__f">
        <label htmlFor="enq-overview">A short overview of your situation</label>
        <textarea
          rows={4}
          placeholder="Your network, the volume you expect, or anything else we should know"
          {...field("overview")}
        />
        {err("overview")}
      </div>
      <button className="btn btn--primary btn--block" type="submit">
        <Icon name="wa" />
        Send enquiry on WhatsApp
      </button>
      <p className="form__note">
        Opens WhatsApp with your enquiry written out, ready to send. Prefer email? Write to{" "}
        <a className="link" href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
        .
      </p>
    </form>
  );
}
