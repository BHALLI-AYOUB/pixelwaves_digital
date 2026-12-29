// Free website audit request (/free-website-audit/, /fr/audit-site-web-gratuit/).
// The request goes to PixelWaves through WhatsApp, like the other briefs: there is no
// backend, so no server ever fetches the visitor's URL (no SSRF surface).
// The optional PageSpeed check runs in the visitor's browser against Google's public
// PageSpeed Insights API, without an API key, so no credential ships in the page.
// Only scores Google actually returns are displayed; failures say so plainly.
import { track } from "./track.js";
import { briefLines, openWhatsApp } from "./whatsapp-handoff.js";

const PSI_ENDPOINT = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";
const CATEGORIES = ["performance", "accessibility", "best-practices", "seo"];

// A public http(s) address: no credentials, no IP literals, no local or internal hosts.
export function publicUrl(raw) {
  let value = String(raw || "").trim();
  if (!value || value.length > 300) return null;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(value)) value = `https://${value}`;
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  const host = url.hostname.toLowerCase();
  if (!/^https?:$/.test(url.protocol) || url.username || url.password) return null;
  if (!host.includes(".") || host.endsWith(".") || /^[\d.]+$/.test(host) || host.startsWith("[")) return null;
  if (/(^|\.)(localhost|local|internal|intranet|lan|home|corp|test|example|invalid)$/.test(host)) return null;
  if (url.port && !["80", "443"].includes(url.port)) return null;
  url.hash = "";
  return url;
}

export function initAudit(form) {
  const cfg = JSON.parse(form.dataset.config);
  const copy = cfg.copy;
  const status = form.querySelector("[data-form-status]");
  const psiButton = form.querySelector("[data-psi-run]");
  const psiResult = form.querySelector("[data-psi-result]");
  const fields = ["url", "business", "name", "email", "goal"];
  let started = false;
  let measured = null; // { url, scores } returned by Google for the current address
  let running = null;

  const value = (name) => {
    const field = form.elements[name];
    if (field instanceof RadioNodeList) return field.value;
    return (field?.value || "").trim().slice(0, Number(field?.maxLength) > 0 ? field.maxLength : 1200);
  };

  const setError = (name, message) => {
    const error = form.querySelector(`[data-error-for="${name}"]`);
    for (const control of form.querySelectorAll(`[name="${name}"]`)) {
      if (message) {
        control.setAttribute("aria-invalid", "true");
        if (error) control.setAttribute("aria-describedby", error.id);
      } else {
        control.removeAttribute("aria-invalid");
        if (name === "email") control.setAttribute("aria-describedby", "audit-contact-hint");
        else control.removeAttribute("aria-describedby");
      }
    }
    if (error) {
      error.textContent = message || "";
      error.hidden = !message;
    }
  };

  const validate = () => {
    const errors = {};
    if (!value("url")) errors.url = copy.errors.url;
    else if (!publicUrl(value("url"))) errors.url = copy.errors.urlInvalid;
    if (!value("business")) errors.business = copy.errors.business;
    if (!value("name")) errors.name = copy.errors.name;
    const email = value("email");
    if (!email && !value("phone")) errors.email = copy.errors.contact;
    else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = copy.errors.email;
    if (!value("goal")) errors.goal = copy.errors.goal;
    return errors;
  };

  const paragraph = (className, content) => {
    const p = document.createElement("p");
    p.className = className;
    p.textContent = content;
    return p;
  };
  const reportLink = (url) => {
    const link = document.createElement("a");
    link.href = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(url.href)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "link-underline";
    link.textContent = copy.psiReport;
    return link;
  };

  async function runPageSpeed() {
    const url = publicUrl(value("url"));
    if (!url) {
      setError("url", value("url") ? copy.errors.urlInvalid : copy.errors.url);
      form.elements.url.focus();
      return;
    }
    setError("url", "");
    running?.abort();
    const controller = new AbortController();
    running = controller;
    const timer = setTimeout(() => controller.abort(), 90000);
    psiButton.disabled = true;
    psiResult.replaceChildren(paragraph("psi-note", copy.psiRunning));
    track("audit_pagespeed_run");
    const query = new URLSearchParams({ url: url.href, strategy: "mobile", locale: document.documentElement.lang });
    CATEGORIES.forEach((category) => query.append("category", category.toUpperCase().replace("-", "_")));
    try {
      const response = await fetch(`${PSI_ENDPOINT}?${query}`, { signal: controller.signal, credentials: "omit", referrerPolicy: "no-referrer" });
      if (response.status === 429) throw Object.assign(new Error("limit"), { kind: "limit" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const json = await response.json();
      const categories = json?.lighthouseResult?.categories || {};
      const scores = CATEGORIES.map((id) => [id, typeof categories[id]?.score === "number" ? Math.round(categories[id].score * 100) : null]).filter(([, score]) => score !== null);
      if (!scores.length) throw new Error("no scores");
      measured = { url: url.href, scores };
      const list = document.createElement("ul");
      list.className = "psi-scores";
      for (const [id, score] of scores) {
        const item = document.createElement("li");
        item.dataset.band = score >= 90 ? "good" : score >= 50 ? "average" : "poor";
        const number = document.createElement("strong");
        number.textContent = String(score);
        item.append(number, document.createTextNode(copy.psiCategories[id]));
        list.append(item);
      }
      psiResult.replaceChildren(list, paragraph("psi-note", copy.psiSource), paragraph("psi-note", copy.psiIncluded), reportLink(url));
      track("audit_pagespeed_result", { status: "ok" });
    } catch (error) {
      if (running !== controller) return; // superseded by a newer check: leave its result alone
      measured = null;
      const limited = error.kind === "limit";
      psiResult.replaceChildren(paragraph("psi-note", limited ? copy.psiLimit : copy.psiError), reportLink(url));
      track("audit_pagespeed_result", { status: limited ? "limit" : controller.signal.aborted ? "timeout" : "error" });
    } finally {
      clearTimeout(timer);
      if (running === controller) {
        running = null;
        psiButton.disabled = false;
      }
    }
  }

  psiButton?.addEventListener("click", runPageSpeed);

  // Link mode: open Google's PageSpeed Insights page for the validated address.
  form.querySelector("[data-psi-open]")?.addEventListener("click", (event) => {
    const url = publicUrl(value("url"));
    if (!url) {
      event.preventDefault();
      setError("url", value("url") ? copy.errors.urlInvalid : copy.errors.url);
      form.elements.url.focus();
      return;
    }
    setError("url", "");
    event.currentTarget.href = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(url.href)}&form_factor=mobile`;
    psiResult.replaceChildren(paragraph("psi-note", copy.psiOpened));
    track("audit_pagespeed_open");
  });
  // Scores belong to one address: editing the URL removes them (and any check in progress).
  form.elements.url.addEventListener("input", () => {
    if (!measured && !running) return;
    if (measured && publicUrl(value("url"))?.href === measured.url) return;
    running?.abort();
    running = null;
    measured = null;
    psiButton.disabled = false;
    psiResult.replaceChildren();
  });

  form.addEventListener("focusin", () => {
    if (started) return;
    started = true;
    track("audit_request_start");
  });

  const clearOnEdit = (event) => {
    const { name } = event.target;
    if (name === "url" && measured && publicUrl(value("url"))?.href !== measured.url) {
      measured = null;
      psiResult.replaceChildren();
    }
    const key = name === "phone" ? "email" : name;
    if (fields.includes(key) && form.querySelector(`[name="${key}"][aria-invalid="true"]`)) setError(key, "");
    if (status.querySelector("a")) status.replaceChildren();
  };
  form.addEventListener("input", clearOnEdit);
  form.addEventListener("change", clearOnEdit);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const errors = validate();
    fields.forEach((name) => setError(name, errors[name]));
    const invalid = fields.filter((name) => errors[name]);
    if (invalid.length) {
      status.className = "form-status is-error";
      status.textContent = copy.errors.summary;
      form.querySelector(`[name="${invalid[0]}"]`)?.focus();
      return;
    }
    const url = publicUrl(value("url"));
    const labels = copy.labels;
    const psi = measured && measured.url === url.href ? measured.scores.map(([id, score]) => `${copy.psiCategories[id]} ${score}/100`).join(", ") : "";
    const details = briefLines([
      [labels.url, url.href],
      [labels.business, value("business")],
      [labels.name, value("name")],
      [labels.email, value("email")],
      [labels.phone, value("phone")],
      [labels.goal, value("goal")],
      [labels.comments, value("comments")],
      [labels.psi, psi],
    ]);
    openWhatsApp({
      base: cfg.whatsapp,
      text: [copy.briefIntro, details.join("\n"), copy.briefClosing].join("\n\n"),
      status,
      notice: copy.handoff,
      label: copy.openWhatsApp,
      track: "audit_request_whatsapp",
      project: psi ? "with_pagespeed" : "manual",
    });
  });

  form.hidden = false;
  form.parentElement.querySelector("[data-form-fallback]").hidden = true;
}
