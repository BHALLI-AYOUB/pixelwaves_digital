import React from "react";
import { articles, articlePaths, categories } from "../data/articles.mjs";
import { directoryAlternates, directoryPaths, industryPages, servicePages, servicePaths } from "../data/services.mjs";
import { absoluteUrl, casePaths, site } from "../data/site.mjs";
import { projects } from "../data/projects.mjs";
import { Document } from "../Document.jsx";
import { SiteHeader } from "./Header.jsx";
import { SiteFooter } from "./Contact.jsx";

const labels = {
  en: {
    services: ["Digital services", "From your first website to the tools that run your business. Find the right service and see what goes into delivery."],
    solutions: ["Solutions by industry", "Explore websites and workflows designed around the questions your customers ask and the work your team does."],
    blog: ["Insights for digital projects", "Practical guides on planning, creating and improving digital products in Morocco."],
    search: "Search articles", category: "Category", all: "All categories", empty: "No articles match. Try another search.",
    featured: "Featured guides", latest: "All guides", minutes: "min read", toc: "On this page", related: "Related guides",
    sources: "Sources and further reading", share: "Share by email", updated: "Updated", cta: "Discuss your project",
    service: "Relevant service", example: "See the case study", written: "By",
  },
  fr: {
    services: ["Services digitaux", "Du premier site web aux outils métier, trouvez la prestation adaptée et découvrez ce que comprend sa réalisation."],
    solutions: ["Solutions par secteur", "Des sites et des outils conçus pour les questions de vos clients et le fonctionnement de votre équipe."],
    blog: ["Conseils pour vos projets digitaux", "Des guides pratiques pour cadrer, créer et améliorer vos produits digitaux au Maroc."],
    search: "Rechercher un article", category: "Catégorie", all: "Toutes les catégories", empty: "Aucun article trouvé. Essayez une autre recherche.",
    featured: "Guides à la une", latest: "Tous les guides", minutes: "min de lecture", toc: "Dans ce guide", related: "Guides associés",
    sources: "Sources et ressources", share: "Partager par email", updated: "Mis à jour", cta: "Parlons de votre projet",
    service: "Service associé", example: "Voir le projet", written: "Par",
  },
};

function Breadcrumbs({ items, locale }) {
  const trail = [{ name: site.shortName, url: site.localePaths[locale] }, ...items];
  return (
    <nav className="crumbs" aria-label={locale === "fr" ? "Fil d’Ariane" : "Breadcrumb"}>
      <ol>{trail.map(({ url, name }, index) => (
        <li key={url} aria-current={index === trail.length - 1 ? "page" : undefined}>
          {index === trail.length - 1 ? name : <a href={url}>{name}</a>}
        </li>
      ))}</ol>
    </nav>
  );
}

function breadcrumbSchema(items, locale) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: site.shortName, url: site.localePaths[locale] }, ...items].map(({ name, url }, index) => ({
      "@type": "ListItem", position: index + 1, name, item: absoluteUrl(url),
    })),
  };
}

function EditorialLayout({ t, locale, pathname, alternates, title, description, image = "/public/brand/og.jpg", jsonLd, assets, article, children }) {
  const home = site.localePaths[locale];
  return (
    <Document t={t} locale={locale} pathname={pathname} alternates={alternates} title={title} description={description} ogImage={image} jsonLd={jsonLd} assets={assets} article={article}>
      <SiteHeader t={t} locale={locale} base={home} alternates={alternates} />
      <main id="main" data-analytics-page={article ? "blog_article_view" : undefined} data-analytics-slug={article?.id}>
        {children}
      </main>
      <SiteFooter t={t} locale={locale} base={home} alternates={alternates} />
    </Document>
  );
}

function EditorialHero({ locale, trail, title, description, children }) {
  return (
    <header className="case-hero editorial-hero theme-dark">
      <div className="hero-bg" aria-hidden="true"><div className="hero-grid" /><div className="case-hero-glow" /></div>
      <div className="shell">
        <Breadcrumbs items={trail} locale={locale} />
        <h1 className="t-display editorial-title">{title}</h1>
        <p className="t-lead editorial-lead">{description}</p>
        {children}
      </div>
    </header>
  );
}

export function DirectoryPage({ t, locale, assets, directory }) {
  const [title, description] = labels[locale][directory];
  const pathname = directoryPaths[locale][directory];
  const trail = [{ name: title, url: pathname }];
  const pages = directory === "services" ? servicePages : industryPages;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbSchema(trail, locale),
      {
        "@type": "CollectionPage", name: title, description, url: absoluteUrl(pathname), inLanguage: locale,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: pages.map((page, index) => ({
            "@type": "ListItem", position: index + 1, name: page[locale].navLabel, url: absoluteUrl(servicePaths[locale](page)),
          })),
        },
      },
    ],
  };
  return (
    <EditorialLayout t={t} locale={locale} pathname={pathname} alternates={directoryAlternates(directory)} title={`${title} | ${site.name}`} description={description} jsonLd={jsonLd} assets={assets}>
      <EditorialHero locale={locale} trail={trail} title={title} description={description} />
      <section className="section sheet theme-light" aria-labelledby="directory-title">
        <div className="shell">
          <h2 id="directory-title" className="t-h2">{locale === "fr" ? "Explorez les offres" : "Explore the options"}</h2>
          <ul className="editorial-grid">{pages.map((page) => (
            <li key={page.id} className="editorial-card">
              <h3><a href={servicePaths[locale](page)}>{page[locale].navLabel}</a></h3>
              <p>{page[locale].lead}</p>
            </li>
          ))}</ul>
        </div>
      </section>
    </EditorialLayout>
  );
}

function minutes(article, locale) {
  const words = article[locale].sections.flat().join(" ").trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

function dateLabel(date, locale) {
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-MA" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}

function ArticleCard({ article, locale, filter = false }) {
  const copy = article[locale];
  return (
    <li className="editorial-card" data-blog-category={filter ? article.category : undefined}>
      <p className="t-label">{categories[article.category][locale]} · {minutes(article, locale)} {labels[locale].minutes}</p>
      <h3><a href={articlePaths(article)[locale]}>{copy.title}</a></h3>
      <p>{copy.description}</p>
    </li>
  );
}

export function BlogPage({ t, locale, assets }) {
  const copy = labels[locale];
  const [title, description] = copy.blog;
  const pathname = directoryPaths[locale].blog;
  const trail = [{ name: "Blog", url: pathname }];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbSchema(trail, locale),
      { "@type": "Blog", name: title, description, url: absoluteUrl(pathname), inLanguage: locale, publisher: { "@id": absoluteUrl("/#organization") } },
    ],
  };
  return (
    <EditorialLayout t={t} locale={locale} pathname={pathname} alternates={directoryAlternates("blog")} title={`${title} | ${site.name}`} description={description} jsonLd={jsonLd} assets={assets}>
      <EditorialHero locale={locale} trail={trail} title={title} description={description} />
      <section className="section sheet theme-light" aria-labelledby="featured-label">
        <div className="shell">
          <h2 id="featured-label" className="t-h2">{copy.featured}</h2>
          <ul className="editorial-grid">{["pricing", "store", "google-seo"].map((id) => <ArticleCard key={id} article={articles.find((article) => article.id === id)} locale={locale} />)}</ul>
        </div>
      </section>
      <section className="section sheet theme-mist" aria-labelledby="blog-guides">
        <div className="shell" data-blog-list>
          <h2 id="blog-guides" className="t-h2">{copy.latest}</h2>
          <div className="editorial-filter" data-blog-filter hidden>
            <label>{copy.search}<input className="input" type="search" data-blog-search /></label>
            <label>{copy.category}<select className="input" data-blog-select>
              <option value="">{copy.all}</option>
              {Object.entries(categories).map(([id, category]) => <option key={id} value={id}>{category[locale]}</option>)}
            </select></label>
          </div>
          <p role="status" data-blog-empty hidden>{copy.empty}</p>
          <ul className="editorial-grid">{articles.map((article) => <ArticleCard key={article.id} article={article} locale={locale} filter />)}</ul>
          <a className="link-underline editorial-rss" href={`${pathname}rss.xml`}>RSS</a>
        </div>
      </section>
    </EditorialLayout>
  );
}

export function ArticlePage({ t, locale, assets, article }) {
  const copy = article[locale];
  const ui = labels[locale];
  const paths = articlePaths(article);
  const pathname = paths[locale];
  const image = `/public/editorial/${article.id}-${locale}.jpg`;
  const directory = directoryPaths[locale].blog;
  const trail = [{ name: "Blog", url: directory }, { name: copy.title, url: pathname }];
  const service = servicePages.find(({ id }) => id === article.service);
  const project = projects.find(({ slug }) => slug === article.project);
  const related = articles.filter((other) => other.category === article.category && other !== article).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbSchema(trail, locale),
      {
        "@type": "BlogPosting",
        "@id": absoluteUrl(`${pathname}#article`),
        mainEntityOfPage: absoluteUrl(pathname),
        headline: copy.title, description: copy.description, image: absoluteUrl(image),
        datePublished: article.published, dateModified: article.updated || article.published, inLanguage: locale,
        author: { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: site.name, url: absoluteUrl("/") },
        publisher: { "@id": absoluteUrl("/#organization") },
      },
    ],
  };
  const share = `mailto:?subject=${encodeURIComponent(copy.title)}&body=${encodeURIComponent(absoluteUrl(pathname))}`;
  const shareWhatsApp = `https://wa.me/?text=${encodeURIComponent(`${copy.title} ${absoluteUrl(pathname)}`)}`;

  return (
    <EditorialLayout t={t} locale={locale} pathname={pathname} alternates={paths} title={`${copy.title} | PixelWaves`} description={copy.description} image={image} jsonLd={jsonLd} assets={assets} article={article}>
      <article>
        <EditorialHero locale={locale} trail={trail} title={copy.title} description={copy.description}>
          <p className="editorial-byline">
            <span>{ui.written} <a href={`${site.localePaths[locale]}#about`}>{site.name}</a></span>
            <time dateTime={article.published}>{dateLabel(article.published, locale)}</time>
            {article.updated && <span>{ui.updated} <time dateTime={article.updated}>{dateLabel(article.updated, locale)}</time></span>}
            <span>{minutes(article, locale)} {ui.minutes}</span>
          </p>
        </EditorialHero>
        <section className="section sheet theme-light">
          <div className="shell editorial-body">
            <nav aria-labelledby="toc-title" className="editorial-toc">
              <h2 id="toc-title">{ui.toc}</h2>
              <ol>{copy.sections.map(([heading], index) => <li key={heading}><a href={`#part-${index + 1}`}>{heading}</a></li>)}</ol>
            </nav>
            {copy.sections.map(([heading, ...paragraphs], index) => (
              <section key={heading} id={`part-${index + 1}`} className="editorial-section">
                <h2>{heading}</h2>
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
            {article.sources.length > 0 && <section className="editorial-section">
              <h2>{ui.sources}</h2>
              <ul>{article.sources.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul>
            </section>}
            <div className="editorial-actions">
              <a className="btn btn-primary" href={`${servicePaths[locale](service)}#contact`} data-track="cta_start_project" data-track-project={service.id}>{ui.cta}</a>
              <a className="link-underline" href={servicePaths[locale](service)}>{ui.service}{` · ${service[locale].navLabel}`}</a>
              {project && <a className="link-underline" href={casePaths[locale](project.slug)}>{ui.example}{` · ${project.name}`}</a>}
              <a className="link-underline" href={share} data-track="article_share">{ui.share}</a>
              <a className="link-underline" href={shareWhatsApp} target="_blank" rel="noopener" data-track="article_share">WhatsApp<span className="sr-only"> {t.newTab}</span></a>
            </div>
          </div>
        </section>
      </article>
      <section className="section sheet theme-mist" aria-labelledby="related-guides">
        <div className="shell">
          <h2 id="related-guides" className="t-h2">{ui.related}</h2>
          <ul className="editorial-grid">{related.map((other) => <ArticleCard key={other.id} article={other} locale={locale} />)}</ul>
        </div>
      </section>
    </EditorialLayout>
  );
}
