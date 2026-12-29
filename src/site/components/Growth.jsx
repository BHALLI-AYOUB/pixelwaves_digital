import React from "react";
import { brief } from "../data/brief.mjs";
import { auditCopy, configuratorCopy, growthPaths, pagespeedInPage, quoteCopy } from "../data/growth.mjs";
import { site, whatsappFor } from "../data/site.mjs";
import { Icon } from "./Brand.jsx";
import { Faq } from "./Services.jsx";
import { testimonials } from "../data/testimonials.mjs";
import { TestimonialList } from "./Work.jsx";

function SectionLabel({ children, id }) {
  return (
    <div className="section-label">
      <span className="bar" aria-hidden="true" />
      <p className="t-label" id={id}>
        {children}
      </p>
    </div>
  );
}

// Same hero as the service pages, so the new pages read as part of the site.
function GrowthHero({ t, locale, copy, primaryHref, track, whatsappTopic }) {
  const home = site.localePaths[locale];
  return (
    <section className="case-hero service-hero theme-dark" data-hero>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="case-hero-glow" />
      </div>
      <div className="shell">
        <nav className="crumbs hero-in" aria-label={t.caseStudy.breadcrumbLabel}>
          <ol>
            <li>
              <a href={home}>{site.shortName}</a>
            </li>
            <li aria-current="page">{copy.navLabel}</li>
          </ol>
        </nav>
        <div className="case-hero-head">
          <div>
            <p className="case-meta hero-in" style={{ "--d": "80ms" }}>
              <span className="case-cat">{copy.kicker}</span>
            </p>
            <h1 className="t-display case-hero-title service-hero-title">
              <span className="hero-line">
                <span>{copy.h1}</span>
              </span>
            </h1>
          </div>
          <div className="case-hero-intro">
            <p className="t-lead">{copy.lead}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={primaryHref} data-glow data-track={track}>
                {copy.primary}
                <span className="btn-icon">
                  <Icon name="arrowRight" className="h-4 w-4" />
                </span>
              </a>
              <a className="btn btn-ghost" href={whatsappFor(locale, whatsappTopic)} target="_blank" rel="noopener" data-track-from={track}>
                WhatsApp<span className="sr-only"> {t.newTab}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Choices({ legend, name, options, locale, type = "radio", hint, required, errorId }) {
  return (
    <fieldset className="choice-group" data-choice={name} aria-describedby={hint ? `${name}-hint` : undefined}>
      <legend>{legend}</legend>
      {hint && (
        <p className="calc-hint" id={`${name}-hint`}>
          {hint}
        </p>
      )}
      <div className="chips">
        {options.map((option) => (
          <label key={option.id} className="chip">
            <input type={type} name={name} value={option.id} required={required && type === "radio"} />
            <span>{option[locale] ?? option}</span>
          </label>
        ))}
      </div>
      {errorId && <p className="field-error" id={errorId} data-error-for={name} hidden />}
    </fieldset>
  );
}

function Field({ id, label, optional, error, name, children }) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
        {optional && <small> ({optional})</small>}
      </label>
      {children}
      {error && <p className="field-error" id={`${id}-error`} data-error-for={name} hidden />}
    </div>
  );
}

/* ─── Quote request: project brief configurator ────────────────── */

function Configurator({ locale }) {
  const c = configuratorCopy[locale];
  const total = c.steps.length;
  const labels = Object.fromEntries(Object.entries(brief).map(([group, options]) => [group, Object.fromEntries(options.map((option) => [option.id, option[locale]]))]));
  const config = { whatsapp: site.whatsapp, labels, copy: { ...c, progress: undefined, progressLabel: c.progress("{step}", "{total}") } };
  const required = (name) => `calc-${name}-error`;
  return (
    <div className="form-card calc-card">
      <p data-form-fallback>
        {c.fallback}{" "}
        <a className="link-underline" href={site.whatsapp} target="_blank" rel="noopener">
          WhatsApp
        </a>{" "}
        · <a className="link-underline" href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <form className="calc" hidden noValidate data-quote-configurator data-config={JSON.stringify(config)}>
        <div className="calc-progress">
          <p className="calc-progress-text" data-calc-progress aria-live="polite">
            {c.progress(1, total)} · {c.steps[0]}
          </p>
          <div className="calc-bar" aria-hidden="true">
            <span data-calc-bar style={{ "--progress": 1 / total }} />
          </div>
          <ol className="calc-step-names" aria-hidden="true">
            {c.steps.map((name, index) => (
              <li key={name} data-calc-dot={index + 1}>
                {name}
              </li>
            ))}
          </ol>
        </div>

        <fieldset className="calc-step" data-step="1">
          <legend className="sr-only">{c.steps[0]}</legend>
          <Choices legend={c.type} name="type" options={brief.types} locale={locale} required errorId={required("type")} />
        </fieldset>

        <fieldset className="calc-step" data-step="2" hidden>
          <legend className="sr-only">{c.steps[1]}</legend>
          <Choices legend={c.pages} name="pages" options={brief.pages} locale={locale} required errorId={required("pages")} />
          <Choices legend={c.languages} name="languages" type="checkbox" options={brief.languages} locale={locale} errorId={required("languages")} />
        </fieldset>

        <fieldset className="calc-step" data-step="3" hidden>
          <legend className="sr-only">{c.steps[2]}</legend>
          <Choices legend={c.features} name="features" type="checkbox" hint={c.featuresHint} options={brief.features} locale={locale} />
        </fieldset>

        <fieldset className="calc-step" data-step="4" hidden>
          <legend className="sr-only">{c.steps[3]}</legend>
          <Choices legend={c.seo} name="seo" options={brief.seo} locale={locale} required errorId={required("seo")} />
          <Choices legend={c.care} name="care" options={brief.care} locale={locale} required errorId={required("care")} />
        </fieldset>

        <fieldset className="calc-step" data-step="5" hidden>
          <legend className="sr-only">{c.steps[4]}</legend>
          <Choices legend={c.timeline} name="timeline" options={brief.timeline} locale={locale} required errorId={required("timeline")} />
          <Choices legend={`${c.budget} (${c.optional})`} name="budget" options={brief.budget} locale={locale} />
          <div className="form-row">
            <Field id="calc-name" name="name" label={c.name} error>
              <input className="input" id="calc-name" name="name" type="text" autoComplete="name" maxLength={80} required />
            </Field>
            <Field id="calc-company" label={c.company} optional={c.optional}>
              <input className="input" id="calc-company" name="company" type="text" autoComplete="organization" maxLength={120} />
            </Field>
          </div>
          <Field id="calc-notes" label={c.notes} optional={c.optional}>
            <textarea className="input" id="calc-notes" name="notes" rows={4} maxLength={1200} placeholder={c.notesPlaceholder} />
          </Field>
        </fieldset>

        <div className="form-status" role="status" aria-live="polite" data-form-status />

        <div className="calc-nav" data-calc-nav>
          <button className="btn btn-ghost" type="button" data-calc-back hidden>
            {c.back}
          </button>
          <button className="btn btn-primary" type="submit" data-glow data-calc-next data-label-next={c.next} data-label-review={c.review}>
            <span>{c.next}</span>
            <span className="btn-icon">
              <Icon name="arrowRight" className="h-4 w-4" />
            </span>
          </button>
        </div>

        <section className="calc-summary" data-calc-summary hidden tabIndex={-1} aria-labelledby="calc-summary-title">
          <h3 id="calc-summary-title" className="form-title">
            {c.summaryTitle}
          </h3>
          <dl className="calc-summary-list" data-calc-summary-list />
          <p className="calc-note">{c.summaryNote}</p>
          <div className="calc-summary-actions">
            <button className="btn btn-primary" type="button" data-glow data-calc-send>
              <Icon name="whatsapp" className="h-4 w-4" />
              <span>{c.send}</span>
            </button>
            <button className="btn btn-ghost" type="button" data-calc-edit>
              {c.edit}
            </button>
          </div>
          <div className="form-status" role="status" aria-live="polite" data-calc-handoff />
        </section>
      </form>
    </div>
  );
}

export function QuoteContent({ t, locale }) {
  const copy = quoteCopy[locale];
  const faqT = { ...t, faq: { ...t.faq, title: copy.faqTitle, items: copy.faq } };
  return (
    <>
      <GrowthHero t={t} locale={locale} copy={copy} primaryHref="#brief" track="quote_hero_start" whatsappTopic={copy.navLabel} />

      <section id="brief" className="section sheet theme-dark contact calc-section" aria-labelledby="brief-title">
        <div className="contact-glow contact-glow--top" aria-hidden="true" />
        <div className="shell growth-form-grid">
          <div>
            <SectionLabel>{copy.calcLabel}</SectionLabel>
            <h2 id="brief-title" className="t-h2">
              {copy.calcTitle}
            </h2>
            <p className="t-lead contact-lead">{copy.calcIntro}</p>
            {/* Two approved client quotes beside the form; nothing renders while none is approved. */}
            <TestimonialList items={testimonials.slice(0, 2)} locale={locale} className="quotes--compact" />
          </div>
          <Configurator locale={locale} />
        </div>
      </section>

      <section className="section sheet theme-mist" aria-labelledby="factors-title">
        <div className="shell growth-split">
          <div>
            <SectionLabel>{copy.factorsLabel}</SectionLabel>
            <h2 id="factors-title" className="t-h2">
              {copy.factorsTitle}
            </h2>
            <dl className="factor-list">
              {copy.factors.map(([term, text]) => (
                <div key={term} data-reveal>
                  <dt>{term}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <aside className="prepare-card" aria-labelledby="prepare-title">
            <p className="t-label">{copy.prepareLabel}</p>
            <h3 id="prepare-title" className="prepare-title">
              {copy.prepareTitle}
            </h3>
            <ol className="case-features prepare-list">
              {copy.prepare.map((item, index) => (
                <li key={item}>
                  <span className="case-feature-num">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <Faq t={faqT} introHref="#brief" />
    </>
  );
}

/* ─── Free website audit ────────────────────────────────────────── */

function AuditForm({ t, locale }) {
  const a = auditCopy[locale];
  const config = { whatsapp: site.whatsapp, copy: { ...a, areas: undefined, steps: undefined, faq: undefined, goals: undefined } };
  return (
    <div className="form-card">
      <h3 className="form-title">{a.formTitle}</h3>
      <p data-form-fallback>
        {a.fallback}{" "}
        <a className="link-underline" href={whatsappFor(locale, a.navLabel)} target="_blank" rel="noopener">
          WhatsApp
        </a>{" "}
        · <a className="link-underline" href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <form className="form-grid" hidden noValidate data-audit-form data-config={JSON.stringify(config)}>
        <Field id="audit-url" name="url" label={a.url} error>
          <input className="input" id="audit-url" name="url" type="url" inputMode="url" autoComplete="url" placeholder={a.urlPlaceholder} maxLength={300} required />
        </Field>

        {/* Google gives keyless PageSpeed API calls no quota, so by default the check opens
            Google's own PageSpeed Insights page. PAGESPEED_IN_PAGE=1 at build time restores the
            in-page API test (only once a working quota is available). */}
        <div className="psi-card" data-psi data-psi-mode={pagespeedInPage ? "api" : "link"}>
          <p className="psi-title">{a.psiTitle}</p>
          <p className="psi-text">{pagespeedInPage ? a.psiText : a.psiLinkText}</p>
          {pagespeedInPage ? (
            <button className="btn btn-ghost btn-sm" type="button" data-psi-run>
              {a.psiRun}
            </button>
          ) : (
            <a className="btn btn-ghost btn-sm" href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer" data-psi-open>
              {a.psiOpen}
              <span className="sr-only"> ({locale === "fr" ? "nouvel onglet" : "opens in a new tab"})</span>
            </a>
          )}
          <div className="psi-result" role="status" aria-live="polite" data-psi-result />
        </div>

        <div className="form-row">
          <Field id="audit-business" name="business" label={a.business} error>
            <input className="input" id="audit-business" name="business" type="text" autoComplete="organization" maxLength={120} required />
          </Field>
          <Field id="audit-name" name="name" label={a.name} error>
            <input className="input" id="audit-name" name="name" type="text" autoComplete="name" maxLength={80} required />
          </Field>
        </div>
        <div className="form-row">
          <Field id="audit-email" name="email" label={a.email} error>
            <input className="input" id="audit-email" name="email" type="email" autoComplete="email" inputMode="email" maxLength={160} aria-describedby="audit-contact-hint" />
          </Field>
          <Field id="audit-phone" name="phone" label={a.phone}>
            <input className="input" id="audit-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={40} aria-describedby="audit-contact-hint" />
          </Field>
        </div>
        <p className="calc-hint" id="audit-contact-hint">
          {a.contactHint}
        </p>
        <Choices legend={a.goal} name="goal" options={a.goals.map((goal) => ({ id: goal, [locale]: goal }))} locale={locale} required errorId="audit-goal-error" />
        <Field id="audit-comments" label={a.comments} optional={a.optional}>
          <textarea className="input" id="audit-comments" name="comments" rows={4} maxLength={1200} placeholder={a.commentsPlaceholder} />
        </Field>

        <div className="form-status" role="status" aria-live="polite" data-form-status />

        <div className="form-foot">
          <p className="form-note">
            {a.privacy} <a href="/confidentialite.html">{a.privacyLink}</a>.
          </p>
          <button className="btn btn-primary" type="submit" data-glow>
            <span>{a.submit}</span>
            <span className="btn-icon">
              <Icon name="arrowRight" className="h-4 w-4" />
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}

export function AuditContent({ t, locale }) {
  const copy = auditCopy[locale];
  const faqT = { ...t, faq: { ...t.faq, title: copy.faqTitle, items: copy.faq } };
  return (
    <>
      <GrowthHero t={t} locale={locale} copy={copy} primaryHref="#request" track="audit_hero_request" whatsappTopic={copy.navLabel} />

      <section className="section sheet theme-light" aria-labelledby="areas-title">
        <div className="shell">
          <SectionLabel>{copy.areasLabel}</SectionLabel>
          <h2 id="areas-title" className="t-h2 case-section-title">
            {copy.areasTitle}
          </h2>
          <ol className="area-grid">
            {copy.areas.map(([title, text], index) => (
              <li key={title} className="area-card" data-reveal style={{ "--d": `${index * 70}ms` }}>
                <span className="case-feature-num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section sheet theme-mist" aria-labelledby="steps-title">
        <div className="shell">
          <SectionLabel>{copy.stepsLabel}</SectionLabel>
          <h2 id="steps-title" className="t-h2 case-section-title">
            {copy.stepsTitle}
          </h2>
          <ol className="factor-list factor-list--steps">
            {copy.steps.map(([term, text]) => (
              <li key={term} data-reveal>
                <strong>{term}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="request" className="section sheet theme-dark contact" aria-labelledby="request-title">
        <div className="contact-glow contact-glow--top" aria-hidden="true" />
        <div className="shell growth-form-grid">
          <div>
            <SectionLabel>{copy.formLabel}</SectionLabel>
            <h2 id="request-title" className="t-h2">
              {copy.formTitle}
            </h2>
            <p className="t-lead contact-lead">{copy.lead}</p>
          </div>
          <AuditForm t={t} locale={locale} />
        </div>
      </section>

      <Faq t={faqT} introHref="#request" />
    </>
  );
}

/* ─── Contextual "plan your project" band (service and case pages) ── */

// Which configurator project type a service or case study preselects.
const typeForService = { website: "website", ecommerce: "ecommerce", platform: "platform", booking: "platform", automation: "platform", transformation: "platform", saas: "saas", mobile: "mobile", redesign: "redesign", design: "website", seo: "website", maintenance: "website" };

export function PlanCta({ locale, serviceId, context }) {
  const french = locale === "fr";
  const type = typeForService[serviceId];
  const cards = [
    {
      href: `${growthPaths.quote[locale]}${type ? `?type=${type}` : ""}#brief`,
      label: french ? "Demander un devis" : "Request a quote",
      title: french ? "Décrivez votre projet en cinq étapes" : "Describe your project in five steps",
      text: french ? "Pages, fonctionnalités, langues et délai : nous recevons un brief clair sur WhatsApp et vous envoyons un devis personnalisé." : "Pages, features, languages and timeline: we receive a clear brief on WhatsApp and send you a personalised quotation.",
      track: "service_cta_quote",
    },
    {
      href: `${growthPaths.audit[locale]}#request`,
      label: french ? "Audit gratuit" : "Free audit",
      title: french ? "Vous avez déjà un site ?" : "Already have a website?",
      text: french ? "Demandez une première analyse gratuite : SEO, vitesse, mobile et conversion." : "Ask for a free initial review: SEO, speed, mobile and conversion.",
      track: "service_cta_audit",
    },
  ];
  return (
    <section className="section sheet theme-mist plan-cta" aria-label={french ? "Préparer votre projet" : "Plan your project"}>
      <div className="shell">
        <ul className="plan-grid">
          {cards.map((card) => (
            <li key={card.track}>
              <a className="plan-card" href={card.href} data-track={card.track} data-track-project={context}>
                <span className="t-label">{card.label}</span>
                <span className="plan-title">{card.title}</span>
                <span className="plan-text">{card.text}</span>
                <span className="circle-icon">
                  <Icon name="arrowUpRight" className="h-4 w-4" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
