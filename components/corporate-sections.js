import Link from "next/link";

import { COMPANY_EMAIL, corporateCopy } from "../content/corporate";
import { pageHref } from "../lib/site-content";

/**
 * Blocks of the corporate redesign. The home page stacks all of them; each menu
 * page reuses its own. Every block takes `locale` and reads its copy from
 * content/corporate.js.
 */

function Eyebrow({ children }) {
  return <p className="wc-eyebrow">{children}</p>;
}

function Lines({ lines }) {
  return lines.map((line, i) => (
    <span key={i}>
      {line}
      {i < lines.length - 1 && <br />}
    </span>
  ));
}

function Arrow() {
  return <i className="bi bi-arrow-right" aria-hidden="true"></i>;
}

function Figure({ src, caption, className = "" }) {
  return (
    <figure className={`wc-figure ${className}`.trim()}>
      <img src={src} alt={caption ?? ""} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function ListCard({ card }) {
  return (
    <div className="wc-card">
      {card.title && <h3>{card.title}</h3>}
      {card.list && (
        <ul className="wc-list">
          {card.list.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
      {card.blocks?.map((block) => (
        <div key={block.title} className="wc-card-block">
          <h3>{block.title}</h3>
          <p>{block.text}</p>
        </div>
      ))}
    </div>
  );
}

function ContactButton({ locale, label }) {
  return (
    <Link href={pageHref("contact", locale)} className="wc-btn">
      {label} <Arrow />
    </Link>
  );
}

/** Small banner at the top of each menu page. */
export function PageIntro({ locale, page }) {
  const { eyebrow, title } = corporateCopy(locale).pages[page];
  return (
    <section className="wc-page-intro">
      <div className="container">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
      </div>
    </section>
  );
}

export function Hero({ locale }) {
  const c = corporateCopy(locale).hero;
  return (
    <section className="wc-hero">
      <div className="wc-hero-text">
        <div className="wc-hero-inner">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1><Lines lines={c.title} /></h1>
          <p className="wc-hero-lead">{c.lead}</p>
          <ul className="wc-tags">
            {c.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <div className="wc-actions">
            {c.ctas.map((cta, i) => (
              <Link key={cta.page} href={pageHref(cta.page, locale)} className={i === 0 ? "wc-btn" : "wc-btn wc-btn-outline"}>
                {cta.label} <Arrow />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Figure src={c.image} caption={c.caption} className="wc-hero-figure" />
    </section>
  );
}

export function Statement({ locale }) {
  const c = corporateCopy(locale).statement;
  return (
    <section className="wc-section">
      <div className="container wc-narrow">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <h2>{c.title}</h2>
        {c.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <Link href={pageHref(c.link.page, locale)} className="wc-text-link">{c.link.label} <Arrow /></Link>
      </div>
    </section>
  );
}

export function Challenges({ locale }) {
  const c = corporateCopy(locale).challenges;
  return (
    <section className="wc-section wc-tinted">
      <div className="container">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <h2>{c.title}</h2>
        <div className="wc-challenge-grid">
          {c.items.map((item) => (
            <Link key={item.text} href={pageHref(item.page, locale)} className="wc-challenge">
              <strong>{item.text}</strong>
              <span>{item.label} <i className="bi bi-arrow-up-right" aria-hidden="true"></i></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Recruitment or consulting: heading + lead, photo, two cards, optional note, CTA. */
function CoreService({ locale, c, tinted, id }) {
  return (
    <section id={id} className={`wc-section${tinted ? " wc-tinted" : ""}`}>
      <div className="container">
        <div className="wc-split">
          <div>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2>{c.title}</h2>
          </div>
          <p className="wc-muted">{c.lead}</p>
        </div>
        <Figure src={c.image} caption={c.caption} className="wc-wide-figure" />
        <div className="wc-card-grid">
          {c.cards.map((card, i) => <ListCard key={i} card={card} />)}
        </div>
        {c.note && (
          <div className="wc-note">
            <strong>{c.note.title}</strong>
            <p>{c.note.text}</p>
          </div>
        )}
        <ContactButton locale={locale} label={c.cta} />
      </div>
    </section>
  );
}

export function Recruitment({ locale }) {
  return <CoreService id="recruitment" locale={locale} c={corporateCopy(locale).recruitment} />;
}

export function Consulting({ locale }) {
  return <CoreService id="consulting" locale={locale} c={corporateCopy(locale).consulting} tinted />;
}

export function SalesPromotion({ locale }) {
  const c = corporateCopy(locale).sales;
  return (
    <section id="sales" className="wc-section">
      <div className="container">
        <div className="wc-split">
          <div>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2>{c.title}</h2>
          </div>
          <p className="wc-muted">{c.lead}</p>
        </div>
        <Figure src={c.image} caption={c.caption} className="wc-wide-figure" />
        <div className="wc-step-grid">
          {c.steps.map((step) => (
            <div key={step.tag} className="wc-step">
              <span className="wc-step-tag">{step.tag}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
        <div className="wc-note">
          <p>
            <strong>{c.related.label}</strong> {c.related.text}{" "}
            <Link href={pageHref("solutions", locale)} className="wc-text-link">{c.related.link} <Arrow /></Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Crm({ locale }) {
  const c = corporateCopy(locale).crm;
  return (
    <section id="crm" className="wc-section wc-tinted">
      <div className="container wc-media-row">
        <Figure src={c.image} className="wc-side-figure" />
        <div>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2>{c.title}</h2>
          <p className="wc-muted">{c.lead}</p>
          <ul className="wc-list">
            {c.list.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <ContactButton locale={locale} label={c.cta} />
        </div>
      </div>
    </section>
  );
}

export function Works({ locale }) {
  const c = corporateCopy(locale).works;
  return (
    <section id="works" className="wc-section">
      <div className="container">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <h2>{c.title}</h2>
        {c.items.map((item) => (
          <article key={item.title} className="wc-work">
            <img src={item.image} alt="" loading="lazy" />
            <div>
              <p className="wc-work-client">{item.client}</p>
              <h3>{item.title}</h3>
              <p className="wc-muted">{item.text}</p>
            </div>
          </article>
        ))}
        <p className="wc-muted wc-small">{c.more}</p>
      </div>
    </section>
  );
}

export function Philosophy({ locale }) {
  const c = corporateCopy(locale).philosophy;
  return (
    <section id="philosophy" className="wc-section wc-tinted">
      <div className="container">
        <div className="wc-narrow">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2>{c.title}</h2>
          {c.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <p className="wc-closing"><Lines lines={c.closing} /></p>
        </div>
        <div className="wc-value-grid">
          {c.values.map((value, i) => (
            <div key={value.title} className="wc-value">
              <span className="wc-step-tag">{String(i + 1).padStart(2, "0")}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Company({ locale }) {
  const c = corporateCopy(locale).company;
  return (
    <section id="company" className="wc-section">
      <div className="container">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <h2>{c.title}</h2>
        <Figure src={c.image} caption={c.caption} className="wc-wide-figure" />
        <div className="wc-company">
          <div className="wc-message">
            <img src="/assets/img/logo-mark.svg" alt="" className="wc-message-mark" />
            <h3>{c.message.heading}</h3>
            <p className="wc-message-name">{c.message.role} {c.message.name}</p>
            {c.message.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div>
            <h3>{c.tableTitle}</h3>
            <table className="wc-table">
              <tbody>
                {c.rows.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{value.includes("@") ? <a href={`mailto:${value}`}>{value}</a> : value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Process({ locale }) {
  const c = corporateCopy(locale).process;
  return (
    <section id="process" className="wc-section wc-tinted">
      <div className="container">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <h2>{c.title}</h2>
        <p className="wc-muted">{c.lead}</p>
        <ol className="wc-process">
          {c.steps.map((step, i) => (
            <li key={step}>
              <span className="wc-step-tag">{String(i + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ContactCta({ locale }) {
  const c = corporateCopy(locale).contact;
  return (
    <section id="contact-cta" className="wc-section">
      <div className="container wc-contact">
        <div>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2><Lines lines={c.title} /></h2>
        </div>
        <div>
          <p>{c.text}</p>
          <div className="wc-actions">
            <ContactButton locale={locale} label={c.button} />
          </div>
          <p className="wc-muted wc-small">
            {c.or}: <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
