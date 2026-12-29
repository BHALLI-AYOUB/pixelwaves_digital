#!/usr/bin/env node
// Optional Google Search Console report: a local, read-only developer script.
// It is never bundled into the site and has no dependencies (Node 20+).
//
// What it reads, from the official APIs (checked against developers.google.com, 2026-12):
//   - Search Analytics: POST https://www.googleapis.com/webmasters/v3/sites/{siteUrl}/searchAnalytics/query
//     clicks, impressions, CTR and average position by page, query, country and device.
//     `--ai` adds scope "generativeAi" (Google AI search features; data from 2026-05-18,
//     no position returned for that scope).
//   - URL Inspection: POST https://searchconsole.googleapis.com/v1/urlInspection/index:inspect
//     index status of a few pages (quota: 2,000 a day and 600 a minute per property).
//
// Credentials (never commit them, never put them in the site build):
//   GSC_SITE_URL          e.g. "sc-domain:pixelwaves-digital.com" or "https://www.pixelwaves-digital.com/"
//   and ONE of:
//   GSC_ACCESS_TOKEN      a short-lived OAuth token with scope webmasters.readonly
//                         (e.g. `gcloud auth print-access-token` after logging in with that scope)
//   GSC_CLIENT_ID + GSC_CLIENT_SECRET + GSC_REFRESH_TOKEN   an OAuth desktop client of your own
//   GSC_SERVICE_ACCOUNT_FILE   path to a service-account JSON key, OUTSIDE the repo; add the
//                         service account's email as a user of the Search Console property.
//
// Usage:
//   node --env-file=.env scripts/search-console-report.mjs [--days 28] [--ai] [--inspect 5] [--json out.json]
//
// The script prints only what the API returns. With no credentials it explains the setup and exits.
import { createSign } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const value = (name, fallback) => {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] && !args[index + 1].startsWith("--") ? args[index + 1] : fallback;
};

const siteUrl = process.env.GSC_SITE_URL;
const days = Math.min(Math.max(Number(value("days", 28)) || 28, 1), 480);
const inspectCount = Math.min(Number(value("inspect", 0)) || 0, 50);

function setupHelp(reason) {
  console.error(`Search Console report not run: ${reason}

Setup:
  1. In Google Cloud, enable "Google Search Console API" for a project you own.
  2. Choose one way to authenticate (scope ${SCOPE}):
     - GSC_ACCESS_TOKEN: a token from \`gcloud auth print-access-token\`, or
     - GSC_CLIENT_ID, GSC_CLIENT_SECRET, GSC_REFRESH_TOKEN: an OAuth desktop client, or
     - GSC_SERVICE_ACCOUNT_FILE: a service-account key stored outside this repo, with the
       service account added as a user of the property in Search Console.
  3. Set GSC_SITE_URL to the property, e.g. sc-domain:pixelwaves-digital.com
  4. node --env-file=.env scripts/search-console-report.mjs`);
  process.exit(2);
}

const base64url = (input) => Buffer.from(input).toString("base64url");

async function tokenFromServiceAccount(file) {
  const key = JSON.parse(await readFile(file, "utf8"));
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(JSON.stringify({ iss: key.client_email, scope: SCOPE, aud: key.token_uri, iat: now, exp: now + 3600 }));
  const signature = createSign("RSA-SHA256").update(`${header}.${claims}`).sign(key.private_key, "base64url");
  return exchange(key.token_uri, { grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${header}.${claims}.${signature}` });
}

async function exchange(url, body) {
  const response = await fetch(url, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(body) });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.access_token) throw new Error(`token request failed (${response.status}): ${data.error_description || data.error || "no token"}`);
  return data.access_token;
}

async function accessToken() {
  const env = process.env;
  if (env.GSC_ACCESS_TOKEN) return env.GSC_ACCESS_TOKEN;
  if (env.GSC_CLIENT_ID && env.GSC_CLIENT_SECRET && env.GSC_REFRESH_TOKEN) {
    return exchange("https://oauth2.googleapis.com/token", {
      grant_type: "refresh_token",
      client_id: env.GSC_CLIENT_ID,
      client_secret: env.GSC_CLIENT_SECRET,
      refresh_token: env.GSC_REFRESH_TOKEN,
    });
  }
  if (env.GSC_SERVICE_ACCOUNT_FILE) return tokenFromServiceAccount(env.GSC_SERVICE_ACCOUNT_FILE);
  setupHelp("no credentials in the environment.");
}

async function api(token, url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${response.status} ${data.error?.status || ""}: ${data.error?.message || "request failed"}`);
  return data;
}

// Search Console data lags by about two days; end the range there.
const isoDay = (offset) => new Date(Date.now() - offset * 86400000).toISOString().slice(0, 10);
const range = { startDate: isoDay(days + 2), endDate: isoDay(2) };

const percent = (ctr) => `${(ctr * 100).toFixed(1)}%`;
function table(title, rows, withPosition = true) {
  console.log(`\n${title}`);
  if (!rows?.length) return console.log("  (no rows returned)");
  for (const row of rows) {
    const keys = (row.keys || ["total"]).join(" · ");
    const position = withPosition && row.position != null ? `  pos ${row.position.toFixed(1)}` : "";
    console.log(`  ${String(row.clicks).padStart(6)} clicks ${String(row.impressions).padStart(8)} impr  ${percent(row.ctr).padStart(6)}${position}  ${keys}`);
  }
}

async function main() {
  if (!siteUrl) setupHelp("GSC_SITE_URL is not set.");
  const token = await accessToken();
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`;
  const query = (dimensions, extra = {}) => api(token, endpoint, { ...range, dimensions, type: "web", rowLimit: 25, ...extra });

  const report = { siteUrl, ...range, fetchedAt: new Date().toISOString() };
  report.total = (await query([])).rows || [];
  report.pages = (await query(["page"])).rows || [];
  report.queries = (await query(["query"])).rows || [];
  report.countries = (await query(["country"], { rowLimit: 10 })).rows || [];
  report.devices = (await query(["device"])).rows || [];
  if (flag("ai")) report.generativeAi = (await query(["page"], { scope: "generativeAi" })).rows || [];

  console.log(`Search Console · ${siteUrl} · ${range.startDate} → ${range.endDate}`);
  table("Total", report.total);
  table("Top pages", report.pages);
  table("Top queries", report.queries);
  table("Countries", report.countries);
  table("Devices", report.devices);
  if (report.generativeAi) table("Google AI search features (by page)", report.generativeAi, false);

  if (inspectCount > 0) {
    report.inspections = [];
    console.log("\nURL inspection");
    for (const row of report.pages.slice(0, inspectCount)) {
      const inspectionUrl = row.keys[0];
      try {
        const { inspectionResult } = await api(token, "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
          inspectionUrl,
          siteUrl,
          languageCode: "fr",
        });
        const index = inspectionResult?.indexStatusResult || {};
        report.inspections.push({ inspectionUrl, verdict: index.verdict, coverageState: index.coverageState, lastCrawlTime: index.lastCrawlTime, googleCanonical: index.googleCanonical });
        console.log(`  ${index.verdict || "?"}  ${index.coverageState || ""}  ${inspectionUrl}`);
      } catch (error) {
        console.log(`  error  ${error.message}  ${inspectionUrl}`);
      }
    }
  }

  const out = value("json");
  if (out) {
    await writeFile(out, JSON.stringify(report, null, 2));
    console.log(`\nSaved ${out}`);
  }
}

main().catch((error) => {
  console.error(`Search Console report failed: ${error.message}`);
  process.exit(1);
});
