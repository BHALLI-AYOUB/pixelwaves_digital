import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { articles, articlePaths } from "../src/site/data/articles.mjs";
import { industryPages, servicePages } from "../src/site/data/services.mjs";
import { growthPaths } from "../src/site/data/growth.mjs";
import { cleanPayload, cleanProps } from "../src/client/analytics-privacy.js";
import { publicUrl } from "../src/client/audit.js";
import { allTestimonials, isPublishable } from "../src/site/data/testimonials.mjs";
import { projects } from "../src/site/data/projects.mjs";
import { spawnSync } from "node:child_process";
import { site } from "../src/site/data/site.mjs";

const output = ".build/static";
const origin = site.url;
const sitemap = await fs.readFile(path.join(output, "sitemap.xml"), "utf8");
const entries = Array.from(sitemap.matchAll(/<url>([\s\S]+?)<\/url>/g), (match) => match[1]);
const entriesByUrl = new Map(entries.map((entry) => [entry.match(/<loc>([^<]+)<\/loc>/)[1], entry]));

const pageFile = (pathname) => path.join(output, pathname.slice(1), pathname.endsWith("/") ? "index.html" : "");
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "g"))].map(([tag]) => tag);

test("sitemap represents every published route without duplicates", () => {
  assert.equal(servicePages.length, 12);
  assert.equal(industryPages.length, 12);
  assert.equal(articles.length, 10);
  // 94 original routes + /get-a-quote/, /fr/demander-un-devis/, /free-website-audit/, /fr/audit-site-web-gratuit/
  assert.equal(entries.length, 98);
  assert.equal(entriesByUrl.size, entries.length);
  assert.ok(!sitemap.includes("/404.html"));
});

test("titles, headings, canonicals, reciprocal language links, social images and JSON-LD", async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const [url, entry] of entriesByUrl) {
    const parsed = new URL(url);
    assert.equal(parsed.origin, origin);
    const html = await fs.readFile(pageFile(parsed.pathname), "utf8");
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), url);
    titles.add(title);
    const metas = tags(html, "meta");
    const description = attr(metas.find((tag) => attr(tag, "name") === "description"), "content");
    assert.ok(description && !descriptions.has(description), url);
    descriptions.add(description);
    assert.equal(tags(html, "h1").length, 1, url);
    assert.ok(!html.includes('content="noindex"'), url);
    const links = tags(html, "link");
    const canonical = links.find((tag) => attr(tag, "rel") === "canonical");
    assert.equal(attr(canonical, "href"), url);
    const alternate = Object.fromEntries(
      links.filter((tag) => attr(tag, "hrefLang")).map((tag) => [attr(tag, "hrefLang"), attr(tag, "href")]),
    );
    const fromXml = Object.fromEntries(
      [...entry.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(([, code, href]) => [code, href]),
    );
    assert.deepEqual(alternate, fromXml, url);
    if (alternate.en) {
      assert.equal(alternate["x-default"], alternate.en);
      for (const sibling of Object.values(alternate)) {
        assert.ok(entriesByUrl.get(sibling).includes(`href="${url}"`), url);
      }
    }
    const image = metas.find((tag) => attr(tag, "property") === "og:image");
    await fs.access(pageFile(new URL(attr(image, "content")).pathname));
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)) {
      const ld = JSON.parse(json);
      assert.equal(ld["@context"], "https://schema.org", url);
      assert.ok(ld["@graph"].length);
    }
  }
});

test("articles have complete alternate versions, share images, RSS and linked service", async () => {
  for (const locale of ["en", "fr"]) {
    const rssPath = locale === "fr" ? "/fr/blog/rss.xml" : "/blog/rss.xml";
    const rss = await fs.readFile(pageFile(rssPath), "utf8");
    for (const article of articles) {
      const pathname = articlePaths(article)[locale];
      const html = await fs.readFile(pageFile(pathname), "utf8");
      assert.ok(html.includes('"@type":"BlogPosting"'), pathname);
      assert.ok(html.includes(`public/editorial/${article.id}-${locale}.jpg`), pathname);
      assert.ok(html.includes("part-3") && html.includes("#contact"), pathname);
      assert.ok(rss.includes(new URL(pathname, origin).href), pathname);
    }
  }
});

test("production output does not package source or contact credentials", async () => {
  const files = await fs.readdir(output);
  for (const file of [".env", "src", "api", "server.js", "package.json", "node_modules"]) assert.ok(!files.includes(file));
  assert.equal(files.filter((file) => /^app\.[a-f0-9]{10}\.js$/.test(file)).length, 1);
  assert.equal(files.filter((file) => /^app-(quote|audit)\.[a-f0-9]{10}\.js$/.test(file)).length, 2);
  assert.equal(files.filter((file) => /^styles\.[a-f0-9]{10}\.css$/.test(file)).length, 1);
  const notFound = await fs.readFile(pageFile("/404.html"), "utf8");
  assert.ok(notFound.includes('content="noindex"') && !notFound.includes('id="analytics-config"'));
});

test("both project brief forms are wired to the direct WhatsApp handoff", async () => {
  for (const [route, label] of [["/", "Send via WhatsApp"], ["/fr/", "Envoyer via WhatsApp"]]) {
    const html = await fs.readFile(pageFile(route), "utf8");
    assert.match(html, /<form[^>]*data-contact-form/);
    assert.ok(html.includes(label));
    assert.ok(html.includes("https://wa.me/212776356930"));
    assert.ok(!html.includes("/api/contact"));
  }
});

test("quote and audit pages: bilingual, linked, wired, with no public prices", async () => {
  for (const [kind, paths] of Object.entries(growthPaths)) {
    for (const [locale, pathname] of Object.entries(paths)) {
      const html = await fs.readFile(pageFile(pathname), "utf8");
      assert.ok(html.includes(`<html lang="${locale}"`), pathname);
      assert.ok(entriesByUrl.has(origin + pathname), pathname);
      assert.ok(html.includes(kind === "quote" ? "data-quote-configurator" : "data-audit-form"), pathname);
      assert.ok(html.includes(kind === "quote" ? 'id="brief"' : 'id="request"'), pathname);
      assert.ok(html.includes("https://wa.me/212776356930"), pathname);
      const home = await fs.readFile(pageFile(site.localePaths[locale]), "utf8");
      assert.ok(home.includes(`href="${pathname}`), `${pathname} linked from the home page`);
    }
  }
  assert.ok(!sitemap.includes("/pricing/") && !sitemap.includes("/tarifs/"));
});

// PixelWaves does not publish prices. Amounts may appear only as the visitor's own budget
// options (<option>, budget chips) and in blog articles that cite other agencies' prices.
test("no public prices outside budget choices and editorial articles", async () => {
  const blogPaths = new Set(articles.flatMap((article) => Object.values(articlePaths(article))));
  for (const url of entriesByUrl.keys()) {
    const pathname = new URL(url).pathname;
    if (blogPaths.has(pathname)) continue;
    const html = await fs.readFile(pageFile(pathname), "utf8");
    const visible = html
      .replace(/<script[\s\S]*?<\/script>/g, "")
      .replace(/<option[\s\S]*?<\/option>/g, "")
      .replace(/<fieldset class="choice-group" data-choice="budget">[\s\S]*?<\/fieldset>/g, "")
      .replace(/data-[a-z-]+="[^"]*"/g, "");
    assert.ok(!/\d[\d\s.,\u202f]*\s?(MAD|DH|dirhams?|€)/i.test(visible), `${pathname} shows an amount`);
    assert.ok(!/"(price|priceSpecification|lowPrice|highPrice)"/.test(html), `${pathname} has price structured data`);
  }
});

test("the homepage H1 is the plain sentence, not the animated word list", async () => {
  for (const route of ["/", "/fr/"]) {
    const html = await fs.readFile(pageFile(route), "utf8");
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1];
    assert.ok(!h1.includes("<"), route);
    assert.ok(h1.length > 40, route);
  }
});

test("no unapproved testimonial reaches the pages, and no review markup is generated", async () => {
  assert.ok(allTestimonials.length >= 6);
  assert.equal(isPublishable({ approval: { wording: true, publication: false } }), false);
  assert.equal(isPublishable({ approval: { wording: false, publication: true } }), false);
  assert.equal(isPublishable({ approval: { wording: true, publication: true } }), true);
  const ids = new Set(allTestimonials.map((testimonial) => testimonial.id));
  assert.equal(ids.size, allTestimonials.length, "testimonial ids are unique");
  for (const testimonial of allTestimonials) {
    assert.ok(projects.some((project) => project.slug === testimonial.project), `${testimonial.id}: unknown project`);
    assert.ok(testimonial.rating === null || (Number.isInteger(testimonial.rating) && testimonial.rating >= 1 && testimonial.rating <= 5), `${testimonial.id}: rating`);
  }
  const drafts = allTestimonials.filter((testimonial) => !isPublishable(testimonial));
  // A distinctive, entity-free slice of each draft in both languages.
  const needles = drafts.flatMap((testimonial) => Object.values(testimonial.quote).map((text) => text.replace(/[’'«»“”]/g, " ").split(/\s+/).slice(2, 8).join(" ")));
  for (const url of entriesByUrl.keys()) {
    const html = (await fs.readFile(pageFile(new URL(url).pathname), "utf8")).replace(/&#x27;|&#39;|’|'/g, " ");
    for (const needle of needles) assert.ok(!html.includes(needle), `${url} contains draft testimonial text: ${needle}`);
    assert.ok(!html.includes("quote-pending") && !html.includes("is-pending"), `${url} shows a pending marker`);
    assert.ok(!/"@type":"(Review|AggregateRating)"|"aggregateRating"|"review"/.test(html), `${url} has review structured data`);
  }
});

test("the testimonial preview is refused for deploy builds", () => {
  const result = spawnSync(process.execPath, ["scripts/build.mjs", "--deploy", "--preview-testimonials"], { encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /local only/);
});

if (process.env.TEST_ORIGIN) {
  test("HTTP crawl checks every canonical, linked page, asset and page fragment", async () => {
    const base = process.env.TEST_ORIGIN;
    const pages = new Map(await Promise.all([...entriesByUrl.keys()].map(async (url) => {
      const route = new URL(url).pathname;
      const response = await fetch(base + route, { redirect: "manual" });
      assert.equal(response.status, 200, route);
      return [route, await response.text()];
    })));
    const seen = new Set();
    for (const [route, html] of pages) {
      for (const [, href] of html.matchAll(/<(?:a|img|script|link)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
        const target = new URL(href.replace(/&amp;/g, "&"), origin + route);
        if (target.origin !== origin) continue;
        const targetHtml = pages.get(target.pathname);
        if (targetHtml) {
          if (target.hash) assert.ok(targetHtml.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), `${route} → ${href}`);
        } else {
          seen.add(target.pathname);
        }
      }
    }
    await Promise.all([...seen].map(async (route) => {
      const response = await fetch(base + route, { method: "HEAD", redirect: "manual" });
      assert.equal(response.status, 200, route);
    }));
    for (const [route, location] of [["/index.html", "/"], ["/fr/index.html", "/fr/"], ["/fr/blog/index.html", "/fr/blog/"], ["/solutions", "/solutions/"], ["/get-a-quote", "/get-a-quote/"], ["/fr/demander-un-devis/index.html", "/fr/demander-un-devis/"], ["/free-website-audit", "/free-website-audit/"]]) {
      const result = await fetch(base + route, { redirect: "manual" });
      assert.equal(result.status, 308, route);
      assert.equal(new URL(result.headers.get("location"), base).pathname, location, route);
    }
    const missing = await fetch(base + "/not-a-site-page");
    assert.equal(missing.status, 404);
    assert.ok((await missing.text()).includes('content="noindex"'));
  });

  test("the former project brief delivery endpoint is retired", async () => {
    const result = await fetch(process.env.TEST_ORIGIN + "/api/contact", { method: "POST" });
    assert.equal(result.status, 404);
  });
}

test("analytics filters keep campaign tags and drop anything personal or sensitive", () => {
  const clean = (url, referrer) => cleanPayload({ url, referrer, title: "x" }, { pathname: "/get-a-quote/", origin: "https://www.pixelwaves-digital.com" });
  const a = clean(
    "https://www.pixelwaves-digital.com/get-a-quote/?utm_source=instagram&utm_campaign=spring_2027&email=sara%40mail.com&phone=212600000000&gclid=Cj0KCQ&fbclid=IwAR1&token=abc#name=Sara",
    "https://mail.google.com/mail/u/0/#inbox/FMfcgz?x=1",
  );
  assert.equal(a.url, "/get-a-quote/?utm_source=instagram&utm_campaign=spring_2027");
  assert.equal(a.referrer, "https://mail.google.com");
  assert.equal(clean("/get-a-quote/?utm_source=a%40b.com&utm_medium=0612345678&utm_term=https%3A%2F%2Fx.ma").url, "/get-a-quote/");
  assert.equal(clean("/x", "javascript:alert(1)").referrer, undefined);
  assert.equal(clean("/x", "not a url").referrer, "https://www.pixelwaves-digital.com");
  assert.deepEqual(cleanProps({ project: "header", step: "3", email: "a@b.ma", phone: "+212 600000000", digits: "0612345678", url: "https://x.ma/?q=1", note: "x".repeat(101), empty: "" }), { project: "header", step: "3" });
});

test("audit URL validation accepts public sites and refuses local, private or unsafe targets", () => {
  for (const value of ["http://localhost:3000", "http://127.0.0.1", "http://192.168.1.10", "http://10.0.0.1/admin", "http://[::1]/", "https://user:pass@example.ma", "ftp://site.ma", "javascript:alert(1)", "https://intranet.corp", "https://printer.local", "https://site.ma:8080", "file:///etc/passwd", "https://" + "a".repeat(300) + ".ma"]) {
    assert.equal(publicUrl(value), null, value);
  }
  assert.equal(publicUrl("elitegear.ma")?.href, "https://elitegear.ma/");
  assert.equal(publicUrl("https://www.pixelwaves-digital.com/fr/#contact")?.href, "https://www.pixelwaves-digital.com/fr/");
});
