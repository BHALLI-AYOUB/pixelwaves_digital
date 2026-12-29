// Loaded only on /free-website-audit/ and /fr/audit-site-web-gratuit/, after app.js.
import { initAudit } from "./audit.js";

const form = document.querySelector("[data-audit-form]");
if (form) initAudit(form);
