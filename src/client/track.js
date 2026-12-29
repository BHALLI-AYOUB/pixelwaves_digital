// Page scripts (app-quote.js, app-audit.js) call the analytics of the shared bundle
// through this bridge, so Umami is loaded and configured once, by app.js.
export function track(name, props) {
  window.pwTrack?.(name, props);
}
