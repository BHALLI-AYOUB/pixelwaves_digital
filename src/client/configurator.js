// Multi-step project brief configurator on /get-a-quote/ and /fr/demander-un-devis/.
// It turns the answers into a written brief for WhatsApp. It never computes a price:
// PixelWaves quotes each project individually. Answers stay in the page: nothing is
// stored or sent anywhere until the visitor sends the WhatsApp message themselves.
import { track } from "./analytics.js";
import { briefLines, openWhatsApp } from "./whatsapp-handoff.js";

const required = { 1: ["type"], 2: ["pages", "languages"], 3: [], 4: ["seo", "care"], 5: ["timeline", "name"] };

export function initConfigurator(form) {
  const cfg = JSON.parse(form.dataset.config);
  const { copy, labels } = cfg;
  const steps = [...form.querySelectorAll("[data-step]")];
  const total = steps.length;
  const status = form.querySelector("[data-form-status]");
  const progress = form.querySelector("[data-calc-progress]");
  const bar = form.querySelector("[data-calc-bar]");
  const dots = [...form.querySelectorAll("[data-calc-dot]")];
  const nav = form.querySelector("[data-calc-nav]");
  const back = form.querySelector("[data-calc-back]");
  const next = form.querySelector("[data-calc-next]");
  const summary = form.querySelector("[data-calc-summary]");
  const handoff = form.querySelector("[data-calc-handoff]");
  let current = 1;
  let started = false;
  let answer = null;

  const values = (name) => [...form.querySelectorAll(`[name="${name}"]`)].filter((input) => input.checked).map((input) => input.value);
  const text = (name) => (form.elements[name]?.value || "").trim().slice(0, Number(form.elements[name]?.maxLength) > 0 ? form.elements[name].maxLength : 1200);

  const setError = (name, message) => {
    const error = form.querySelector(`[data-error-for="${name}"]`);
    for (const control of form.querySelectorAll(`[name="${name}"]`)) {
      if (message) {
        control.setAttribute("aria-invalid", "true");
        if (error) control.setAttribute("aria-describedby", error.id);
      } else {
        control.removeAttribute("aria-invalid");
        control.removeAttribute("aria-describedby");
      }
    }
    if (error) {
      error.textContent = message || "";
      error.hidden = !message;
    }
  };

  const invalidFields = (step) =>
    required[step].filter((name) => (name === "name" ? !text("name") : values(name).length === 0));

  function show(step) {
    current = step;
    steps.forEach((fieldset) => (fieldset.hidden = Number(fieldset.dataset.step) !== step));
    back.hidden = step === 1;
    const label = next.querySelector("span");
    label.textContent = step === total ? next.dataset.labelReview : next.dataset.labelNext;
    progress.textContent = `${copy.progressLabel.replace("{step}", step).replace("{total}", total)} · ${copy.steps[step - 1]}`;
    bar.style.setProperty("--progress", String(step / total));
    dots.forEach((dot) => dot.classList.toggle("is-done", Number(dot.dataset.calcDot) <= step));
    status.replaceChildren();
    status.className = "form-status";
  }

  function focusStep() {
    const first = steps[current - 1].querySelector("input:checked, input, textarea");
    first?.focus({ preventScroll: true });
    form.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  function collect() {
    return {
      type: values("type")[0],
      pages: values("pages")[0],
      languages: values("languages"),
      features: values("features"),
      seo: values("seo")[0],
      care: values("care")[0],
      timeline: values("timeline")[0],
      budget: values("budget")[0],
      name: text("name"),
      company: text("company"),
      notes: text("notes"),
    };
  }

  function renderSummary() {
    answer = collect();
    const list = summary.querySelector("[data-calc-summary-list]");
    const join = (group, ids) => (ids.length ? ids.map((id) => labels[group][id]).join(", ") : copy.none);
    const rows = [
      [copy.labels.type, labels.types[answer.type]],
      [copy.labels.pages, labels.pages[answer.pages]],
      [copy.labels.languages, join("languages", answer.languages)],
      [copy.labels.features, join("features", answer.features)],
      [copy.labels.seo, labels.seo[answer.seo]],
      [copy.labels.care, labels.care[answer.care]],
      [copy.labels.timeline, labels.timeline[answer.timeline]],
      [copy.labels.budget, answer.budget ? labels.budget[answer.budget] : copy.notGiven],
    ];
    answer.rows = rows;
    list.replaceChildren(
      ...rows.flatMap(([term, value]) => {
        const dt = document.createElement("dt");
        dt.textContent = term;
        const dd = document.createElement("dd");
        dd.textContent = value;
        return [dt, dd];
      }),
    );

    steps.forEach((fieldset) => (fieldset.hidden = true));
    nav.hidden = true;
    form.querySelector(".calc-progress").hidden = true;
    status.replaceChildren();
    handoff.replaceChildren();
    summary.hidden = false;
    summary.focus({ preventScroll: true });
    form.scrollIntoView({ block: "start" });
    track("quote_configurator_complete", { service: answer.type, budget: answer.budget ? "given" : "not_given" });
  }

  form.addEventListener("focusin", () => {
    if (started) return;
    started = true;
    track("quote_configurator_start");
  });

  form.addEventListener("change", (event) => {
    const { name } = event.target;
    if (event.target.getAttribute("aria-invalid") === "true" || name === "languages") setError(name, "");
  });
  form.addEventListener("input", (event) => {
    if (event.target.name === "name" && event.target.value.trim()) setError("name", "");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = invalidFields(current);
    required[current].forEach((name) => setError(name, invalid.includes(name) ? copy.errors[name] : ""));
    if (invalid.length) {
      status.className = "form-status is-error";
      status.textContent = copy.errors.summary;
      form.querySelector(`[name="${invalid[0]}"]`)?.focus();
      return;
    }
    if (current < total) {
      show(current + 1);
      focusStep();
      track("quote_configurator_step", { step: String(current) });
    } else {
      renderSummary();
    }
  });

  back.addEventListener("click", () => {
    show(current - 1);
    focusStep();
  });

  summary.querySelector("[data-calc-edit]").addEventListener("click", () => {
    summary.hidden = true;
    nav.hidden = false;
    form.querySelector(".calc-progress").hidden = false;
    show(total);
    focusStep();
  });

  summary.querySelector("[data-calc-send]").addEventListener("click", () => {
    if (!answer) return;
    const details = briefLines([
      ...answer.rows,
      [copy.labels.name, answer.name],
      [copy.labels.company, answer.company],
      [copy.labels.notes, answer.notes],
    ]);
    openWhatsApp({
      base: cfg.whatsapp,
      text: [copy.briefIntro, details.join("\n"), copy.briefClosing].join("\n\n"),
      status: handoff,
      notice: copy.handoff,
      label: copy.openWhatsApp,
      track: "quote_whatsapp_handoff",
      project: answer.type,
    });
  });

  // Links like ?type=ecommerce#brief (service and case pages) preselect the project type.
  const preselect = (type) => {
    const radio = form.querySelector(`[name="type"][value="${CSS.escape(type)}"]`);
    if (!radio) return false;
    radio.checked = true;
    setError("type", "");
    return true;
  };
  const initial = new URLSearchParams(location.search).get("type");
  if (initial) preselect(initial);

  show(1);
  form.hidden = false;
  form.parentElement.querySelector("[data-form-fallback]").hidden = true;
}
