import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { articles, articlePaths } from "../src/site/data/articles.mjs";
import { industryPages, servicePages } from "../src/site/data/services.mjs";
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
  assert.equal(entries.length, 94);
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
    for (const [route, location] of [["/index.html", "/"], ["/fr/index.html", "/fr/"], ["/fr/blog/index.html", "/fr/blog/"], ["/solutions", "/solutions/"]]) {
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
