// Opens WhatsApp with a prepared message and leaves a visible link in the status area,
// in case the browser blocks the new tab. Nothing is sent until the visitor taps send
// in WhatsApp, so this records intent, never a delivered message.
export function openWhatsApp({ base, text, status, notice, label, track, project }) {
  const url = new URL(base);
  url.searchParams.set("text", text);
  const link = document.createElement("a");
  link.href = url.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  if (track) {
    link.dataset.track = track;
    if (project) link.dataset.trackProject = project;
  }
  link.textContent = label;
  status.className = "form-status is-handoff";
  status.replaceChildren(notice, " ", link);
  link.click();
}

// "Label: value" lines, skipping empty answers.
export function briefLines(entries) {
  return entries.filter(([, value]) => value).map(([label, value]) => (value.includes("\n") ? `${label}:\n${value}` : `${label}: ${value}`));
}
