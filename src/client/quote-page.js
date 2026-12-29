// Loaded only on /get-a-quote/ and /fr/demander-un-devis/, after app.js.
import { initConfigurator } from "./configurator.js";

const form = document.querySelector("[data-quote-configurator]");
if (form) initConfigurator(form);
