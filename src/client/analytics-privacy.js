// Privacy filters for everything sent to analytics. Pure functions, unit-tested in
// scripts/test-site.mjs. Rules:
// - Event values must be short plain words: no "@", "/", ":", "?", "=", "+" and no run
//   of 6+ digits, so an email, phone number, URL or token can never pass as a value.
// - Page URLs are the page's own path plus campaign tags (utm_*) only; every other query
//   parameter (form fields, ad click IDs such as gclid/fbclid, tokens), the fragment and
//   any credentials are removed.
// - Referrers are reduced to the referring site's origin.
const plain = /^[\p{L}\p{N} _.-]{1,100}$/u;
const campaignParam = /^utm_(source|medium|campaign|content|term)$/;

export function safeValue(value) {
  if (typeof value === "number" && Number.isFinite(value)) value = String(value);
  if (typeof value !== "string" || !plain.test(value) || /\d{6,}/.test(value)) return undefined;
  return value;
}

export function cleanProps(props) {
  return Object.fromEntries(Object.entries(props).map(([key, value]) => [key, safeValue(value)]).filter(([, value]) => value));
}

export function cleanPayload(payload, { pathname, origin }) {
  const result = { ...payload };
  for (const field of ["url", "referrer"]) {
    if (!result[field]) continue;
    try {
      const parsed = new URL(result[field], origin);
      if (field === "referrer") {
        result.referrer = /^https?:$/.test(parsed.protocol) ? parsed.origin : undefined;
        if (!result.referrer) delete result.referrer;
        continue;
      }
      const kept = new URLSearchParams();
      for (const [name, value] of parsed.searchParams) if (campaignParam.test(name) && safeValue(value) && !kept.has(name)) kept.set(name, value);
      const search = kept.toString();
      result.url = (pathname || parsed.pathname) + (search ? `?${search}` : "");
    } catch {
      delete result[field];
    }
  }
  // Event data is already filtered by cleanProps in track(); Umami's own performance data
  // (web-vitals numbers) is left as it is.
  return result;
}
