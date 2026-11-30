/** Building blocks shared by the inner pages. */

/** Night-panel page header: tag, two-line headline, lede, then whatever follows (buttons, meta). */
export function PageHero({
  tag,
  l1,
  l2,
  lede,
  children,
  visual,
}: {
  tag: string;
  l1: string;
  l2?: string;
  lede?: React.ReactNode;
  children?: React.ReactNode;
  visual?: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="panel panel--night page-hero__panel">
        <div className="wrap">
          <div className="page-hero__in">
            <p className="hero__tag">
              {/* plain text: the homepage's phone CSS hides .hero__tag b and span */}
              <i aria-hidden="true" />
              {tag}
            </p>
            <h1>
              <span className="l1">{l1}</span> {l2 ? <span className="l2">{l2}</span> : null}
            </h1>
            {lede ? <p className="lede">{lede}</p> : null}
            {children}
          </div>
          {visual}
        </div>
      </div>
    </section>
  );
}

/** Centred call to action at the end of a page (light tint, or a night panel). */
export function CtaBand({
  title,
  text,
  children,
  night = false,
}: {
  title: string;
  text?: string;
  children: React.ReactNode;
  night?: boolean;
}) {
  if (night) {
    return (
      <section className="sec sec--panel">
        <div className="panel panel--night">
          <div className="wrap">
            <div className="band">
              <h2>{title}</h2>
              {text ? <p>{text}</p> : null}
              <div className="ctas">{children}</div>
            </div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="sec sec--tight">
      <div className="wrap">
        <div className="band tint">
          <h2>{title}</h2>
          {text ? <p>{text}</p> : null}
          <div className="ctas">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function Checks({ items }: { items: string[] }) {
  return (
    <ul className="checks">
      {items.map((t) => (
        <li key={t}>
          <svg aria-hidden="true">
            <use href="#i-check" />
          </svg>
          {t}
        </li>
      ))}
    </ul>
  );
}
