// Loads the configured analytics providers and sends them the same events.
// On localhost nothing is sent: events are logged to the console instead, and
// `?analytics=debug` logs them on any host.
const config = JSON.parse(document.getElementById("analytics-config")?.textContent || "{}");
const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const debug = isLocal || new URLSearchParams(location.search).get("analytics") === "debug";
const useUmami = !isLocal && location.hostname === config.umamiDomain && Boolean(config.umamiWebsiteId);
const umamiEvents = [];
let umamiLoading = useUmami;

function loadScript(src, attributes = {}) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  for (const [name, value] of Object.entries(attributes)) script.setAttribute(name, value);
  return script;
}

if (!isLocal) {
  if (config.vercel) {
    // Enable Web Analytics in the Vercel dashboard (Project → Analytics).
    window.va = window.va || ((...args) => (window.vaq = window.vaq || []).push(args));
    document.head.append(loadScript("/_vercel/insights/script.js"));
  }
  if (config.plausibleDomain) {
    window.plausible = window.plausible || ((...args) => (window.plausible.q = window.plausible.q || []).push(args));
    document.head.append(loadScript(config.plausibleSrc || "https://plausible.io/js/script.js", { "data-domain": config.plausibleDomain }));
  }
  if (useUmami) {
    const script = loadScript(config.umamiSrc, {
      "data-website-id": config.umamiWebsiteId,
      "data-domains": config.umamiDomain,
      "data-do-not-track": "true",
      "data-exclude-hash": "true",
      "data-performance": "true",
      "data-before-send": "filterPixelWavesAnalytics",
    });
    // Keep campaign attribution while stripping query parameters outside the campaign set.
    window.filterPixelWavesAnalytics = (_type, payload) => {
      for (const field of ["url", "referrer"]) {
        if (!payload[field]) continue;
        try {
          const parsed = new URL(payload[field], location.origin);
          const allowed = field === "url" ? /^(utm_(source|medium|campaign|content|term)|gclid|fbclid)$/ : /^$/;
          for (const name of new Set(parsed.searchParams.keys())) {
            const value = parsed.searchParams.get(name);
            if (!allowed.test(name) || !/^[\p{L}\p{N} _.-]{1,100}$/u.test(value)) parsed.searchParams.delete(name);
          }
          parsed.username = "";
          parsed.password = "";
          parsed.hash = "";
          payload[field] = field === "url" ? config.pathname + parsed.search : parsed.origin;
        } catch {
          delete payload[field];
        }
      }
      return payload;
    };
    script.addEventListener("load", () => {
      umamiLoading = false;
      for (const [name, data] of umamiEvents.splice(0)) trackUmami(name, data);
    }, { once: true });
    script.addEventListener("error", () => {
      umamiLoading = false;
      umamiEvents.length = 0;
    }, { once: true });
    document.head.append(script);
  }
}

function trackUmami(name, data) {
  if (!useUmami) return;
  if (umamiLoading) {
    if (umamiEvents.length < 50) umamiEvents.push([name, data]);
    return;
  }
  try {
    window.umami?.track(name, data)?.catch(() => {});
  } catch {
    // Tracking cannot interrupt site interactions.
  }
}

// Acquisition context added to contact-intent events: the campaign that brought the
// visit (UTM tags, kept for the browser session), the referring site and a device class.
// Values are filtered to short plain words; no personal data is ever attached.
const safeValue = (value) => (typeof value === "string" && /^[\p{L}\p{N} _.-]{1,100}$/u.test(value) ? value : undefined);
const campaign = (() => {
  try {
    const params = new URLSearchParams(location.search);
    const tags = Object.fromEntries(["source", "medium", "campaign"].map((key) => [`utm_${key}`, safeValue(params.get(`utm_${key}`))]).filter(([, value]) => value));
    if (Object.keys(tags).length) sessionStorage.setItem("pw-campaign", JSON.stringify(tags));
    if (!sessionStorage.getItem("pw-referrer")) {
      const host = document.referrer ? new URL(document.referrer).hostname : "";
      sessionStorage.setItem("pw-referrer", host && host !== location.hostname ? host : "direct");
    }
    return { ...JSON.parse(sessionStorage.getItem("pw-campaign") || "{}"), referrer: safeValue(sessionStorage.getItem("pw-referrer")) };
  } catch {
    return {};
  }
})();
const device = () => (innerWidth < 640 ? "mobile" : innerWidth < 1024 ? "tablet" : "desktop");
const conversionEvents = /^(whatsapp_click|email_click|phone_click|project_brief_|cta_start_project|contact_form_|quote_|audit_request|service_cta_|hero_quote_brief)/;

export function track(name, props = {}) {
  const context = conversionEvents.test(name) ? { ...campaign, device: device(), page: config.pathname } : {};
  const data = Object.fromEntries(Object.entries({ ...props, ...context, lang: document.documentElement.lang }).filter(([, value]) => value));
  if (debug) console.info("[analytics]", name, data);
  if (isLocal) return;
  trackUmami(name, data);
  try {
    window.va?.("event", { name, data });
    window.plausible?.(name, { props: data });
  } catch {
    // Analytics must never break the page.
  }
}

const page = document.querySelector("[data-analytics-page]");
if (page) track(page.dataset.analyticsPage, { slug: page.dataset.analyticsSlug });

// Declarative events: data-track="name" (+ data-track-project), plus contact links.
document.addEventListener(
  "click",
  (event) => {
    const link = event.target.closest("a, button");
    if (!link) return;
    const tracked = link.closest("[data-track]");
    if (tracked) {
      const name = tracked.dataset.track;
      const props = { project: tracked.dataset.trackProject };
      track(name, props);
      if (name === "cta_start_project") track("project_brief_request", props);
      return;
    }
    const href = link.getAttribute("href") || "";
    if (href.startsWith("https://wa.me")) track("whatsapp_click", { from: link.dataset.trackFrom });
    else if (href.startsWith("mailto:")) track("email_click");
    else if (href.startsWith("tel:")) track("phone_click");
    else if (link.hasAttribute("data-lang-link")) track("lang_switch", { to: link.getAttribute("hreflang") });
    else if (href.endsWith("#contact")) {
      const place = link.closest("section[id]")?.id || (link.closest(".site-header, #mobile-menu") ? "nav" : link.closest("footer") ? "footer" : "page");
      track("cta_start_project", { from: place });
      track("project_brief_request", { from: place });
    }
  },
  { capture: true },
);

// How far visitors get: one event the first time each section comes into view.
if ("IntersectionObserver" in window) {
  const seen = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const id = entry.target.id;
        if (!entry.isIntersecting || seen.has(id)) continue;
        seen.add(id);
        track("section_view", { section: id });
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.35 },
  );
  document.querySelectorAll("main > section[id]").forEach((section) => observer.observe(section));
}
