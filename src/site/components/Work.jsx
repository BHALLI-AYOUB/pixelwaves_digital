import React from "react";
import { moreProjects, projects } from "../data/projects.mjs";
import logos from "../data/logos.json";
import { growthPaths } from "../data/growth.mjs";
import { testimonials } from "../data/testimonials.mjs";
import { casePaths } from "../data/site.mjs";
import { BrowserFrame, Icon, PhoneFrame } from "./Brand.jsx";

const imageSizes = {
  feature: { desktop: "(min-width: 1400px) 760px, (min-width: 1024px) 54vw, 88vw", mobile: "(min-width: 1024px) 170px, 22vw" },
  card: { desktop: "(min-width: 1400px) 620px, (min-width: 900px) 42vw, 88vw", mobile: "(min-width: 900px) 160px, 24vw" },
};

// Full class names are spelled out so Tailwind's content scan keeps their styles.
const caseClasses = {
  feature: "case case--feature",
  featureReverse: "case case--feature case--reverse",
  card: "case case--card",
};

function Case({ project, index, t, locale, variant, reverse = false }) {
  const copy = project[locale];
  const sizes = imageSizes[variant];
  const className = variant === "card" ? caseClasses.card : reverse ? caseClasses.featureReverse : caseClasses.feature;
  const caseHref = casePaths[locale](project.slug);

  return (
    <article className={className}>
      {/* Pointer shortcut to the case study; keyboard and screen-reader users get the labelled link below. */}
      <a className="case-stage" href={caseHref} tabIndex={-1} aria-hidden="true" data-reveal="stage" data-stage data-track="case_open" data-track-project={project.slug}>
        <span className="stage-glow" />
        <span className="stage-devices" data-parallax>
          <BrowserFrame project={project} sizes={sizes.desktop} alt={`${project.name} — homepage, desktop`} />
        </span>
        <span className="phone-wrap" data-parallax>
          <PhoneFrame project={project} sizes={sizes.mobile} alt={`${project.name} — homepage, mobile`} />
        </span>
        <span className="stage-cta">
          {t.work.caseStudy}
          <Icon name="arrowRight" />
        </span>
      </a>

      <div className="case-info" data-reveal>
        <div className="case-meta">
          <span className="case-num">{String(index + 1).padStart(2, "0")}</span>
          <span className="case-cat">{copy.category}</span>
        </div>
        <h3 className="case-title">{project.name}</h3>
        <p className="case-sector">{copy.sector}</p>
        <p className="case-desc">{copy.description}</p>
        <ul className="tag-list">
          {copy.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
        <div className="case-links">
          <a className="link-cta" href={caseHref} data-track="case_open" data-track-project={project.slug}>
            <span className="link-underline">{t.work.caseStudy}</span>
            <span className="sr-only"> — {project.name}</span>
            <span className="circle-icon">
              <Icon name="arrowRight" className="h-4 w-4" />
            </span>
          </a>
          <a className="link-quiet" href={project.url} target="_blank" rel="noopener" data-track="visit_site" data-track-project={project.slug}>
            {t.work.visit}
            <span className="sr-only">
              {" "}
              {project.name} {t.newTab}
            </span>
            <Icon name="arrowUpRight" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

// Figures derived from the portfolio itself, so they stay true as projects change.
function portfolioStats(work) {
  const languagePattern = /^[A-Z]{2}( \/ [A-Z]{2})+$/;
  const languages = new Set(
    projects.flatMap((project) => project.en.tags.filter((tag) => languagePattern.test(tag)).flatMap((tag) => tag.split(" / "))),
  );
  return [
    { value: String(projects.length + moreProjects.length), label: work.stats.shipped },
    { value: String(projects.length), label: work.stats.live },
    { value: String(languages.size), label: `${work.stats.languages} (${[...languages].join(" · ")})` },
    { value: "24h", label: work.stats.reply },
  ];
}

const testimonialCopy = {
  en: { caseLink: "Read the case study", pending: "Pending approval · local preview only", rating: (n) => `Rated ${n} out of 5 by the client`, cta: "Request a quote", ctaText: "Your project could be next." },
  fr: { caseLink: "Voir l’étude de cas", pending: "En attente de validation · aperçu local uniquement", rating: (n) => `Note de ${n} sur 5 donnée par le client`, cta: "Demander un devis", ctaText: "Votre projet pourrait être le prochain." },
};

// One client testimonial. The logo, industry and case study come from the project.
// `showCase` hides the case-study link on that project's own case page.
export function Quote({ testimonial, locale, className = "quote", showCase = true, style }) {
  const project = projects.find((item) => item.slug === testimonial.project);
  const size = logos[testimonial.project];
  const copy = testimonialCopy[locale];
  const industry = testimonial.industry?.[locale] || project?.[locale].sector;
  return (
    <figure className={`${className}${testimonial.pending ? " is-pending" : ""}`} data-reveal style={style}>
      {testimonial.pending && <p className="quote-pending">{copy.pending}</p>}
      {size && (
        <picture className={`quote-logo${size.width / size.height < 1.5 ? " quote-logo--mark" : ""}`}>
          <source type="image/webp" srcSet={`/public/clients/${testimonial.project}.webp`} />
          <img src={`/public/clients/${testimonial.project}.png`} width={Math.round((size.width / size.height) * (size.width / size.height < 1.5 ? 40 : 28))} height={size.width / size.height < 1.5 ? 40 : 28} alt={`${testimonial.company} logo`} loading="lazy" decoding="async" />
        </picture>
      )}
      <blockquote lang={testimonial.original === locale ? undefined : locale}>
        {/* French typography uses guillemets with narrow no-break spaces. */}
        <p>{locale === "fr" ? `«\u202f${testimonial.quote.fr}\u202f»` : `“${testimonial.quote.en}”`}</p>
      </blockquote>
      <figcaption>
        <span className="quote-who">
          {testimonial.name && <span className="quote-name">{testimonial.name}</span>}
          <span className="quote-name">{testimonial.role?.[locale] || testimonial.company}</span>
          {industry && <span className="quote-role">{industry}</span>}
          {typeof testimonial.rating === "number" && <span className="quote-role">{copy.rating(testimonial.rating)}</span>}
        </span>
        {showCase && project && (
          <a className="quote-link link-underline" href={casePaths[locale](project.slug)} data-track="testimonial_case_open" data-track-project={project.slug}>
            {copy.caseLink}
            <span className="sr-only"> · {testimonial.company}</span>
          </a>
        )}
      </figcaption>
    </figure>
  );
}

// A set of testimonials with an optional quote CTA. Renders nothing while none is approved.
export function TestimonialList({ items, locale, className = "", quoteClassName = "quote", cta = false, context }) {
  if (!items.length) return null;
  const copy = testimonialCopy[locale];
  return (
    <>
      <div className={`quotes ${items.length > 2 ? "quotes--grid" : ""} ${className}`.trim()}>
        {items.map((testimonial, index) => (
          <Quote key={testimonial.id} testimonial={testimonial} locale={locale} className={quoteClassName} style={{ "--d": `${(index % 3) * 80}ms` }} />
        ))}
      </div>
      {cta && (
        <div className="quotes-cta">
          <p>{copy.ctaText}</p>
          <a className="btn btn-primary" href={`${growthPaths.quote[locale]}#brief`} data-track="testimonials_quote" data-track-project={context} data-glow>
            {copy.cta}
            <span className="btn-icon" aria-hidden="true"><Icon name="arrowRight" className="h-4 w-4" /></span>
          </a>
        </div>
      )}
    </>
  );
}

function Testimonials({ t, locale }) {
  if (!testimonials.length) return null;
  return (
    <div className="testimonials" aria-labelledby="testimonials-title">
      <p className="t-label">{t.work.testimonialsLabel}</p>
      <h3 id="testimonials-title" className="testimonials-title">{t.work.testimonialsTitle}</h3>
      <TestimonialList items={testimonials} locale={locale} cta context="home" />
    </div>
  );
}

function MoreWork({ t, locale }) {
  return (
    <div className="more-work" data-reveal>
      <h3 className="t-label">{t.work.moreTitle}</h3>
      <ul className="more-list">
        {moreProjects.map((project) => {
          const copy = project[locale];
          const cells = (
            <>
              <span className="more-name">{project.name}</span>
              <span className="more-type">{copy.type}</span>
              <span className="more-stack">{copy.stack}</span>
            </>
          );
          return (
            <li key={project.name}>
              {project.url ? (
                <a className="more-row" href={project.url} target="_blank" rel="noopener" data-track="visit_site" data-track-project={project.name}>
                  {cells}
                  <span className="more-end">
                    <span className="sr-only">{t.newTab}</span>
                    <span className="circle-icon">
                      <Icon name="arrowUpRight" className="h-4 w-4" />
                    </span>
                  </span>
                </a>
              ) : (
                <div className="more-row">
                  {cells}
                  {project.private && <span className="more-end">{t.work.privateLabel}</span>}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// Rhythm: one large feature row, then a staggered pair, repeating.
// Feature rows alternate sides so the page never reads as a plain grid.
function buildRows(count) {
  const rows = [];
  let index = 0;
  let feature = true;
  let featureCount = 0;
  while (index < count) {
    if (feature || count - index === 1) {
      rows.push({ type: "feature", items: [index], reverse: featureCount % 2 === 1 });
      featureCount += 1;
      index += 1;
    } else {
      rows.push({ type: "pair", items: [index, index + 1] });
      index += 2;
    }
    feature = !feature;
  }
  return rows;
}

export function Work({ t, locale }) {
  const work = t.work;
  const caseProps = (index) => ({ project: projects[index], index, t, locale });

  return (
    <section id="projects" className="section sheet theme-dark">
      <div className="shell">
        <header className="work-head">
          <div>
            <div className="section-label">
              <span className="num">02</span>
              <span className="bar" aria-hidden="true" />
              <p className="t-label">{work.label}</p>
            </div>
            <h2 className="t-h2">
              {work.title} <span className="text-gradient">{work.titleAccent}</span>
            </h2>
          </div>
          <div>
            <p className="t-lead">{work.intro}</p>

          </div>
        </header>

        <dl className="stats" data-reveal>
          {portfolioStats(work).map((stat) => (
            <div key={stat.label} className="stat">
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="cases">
          {buildRows(projects.length).map((row, rowIndex) =>
            row.type === "feature" ? (
              <Case key={row.items[0]} {...caseProps(row.items[0])} variant="feature" reverse={row.reverse} />
            ) : (
              <div key={`pair-${rowIndex}`} className="case-pair">
                {row.items.map((index) => (
                  <Case key={index} {...caseProps(index)} variant="card" />
                ))}
              </div>
            ),
          )}
        </div>

        <Testimonials t={t} locale={locale} />
        <MoreWork t={t} locale={locale} />
      </div>
    </section>
  );
}
