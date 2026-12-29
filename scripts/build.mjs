// Renders the JSX in src/site to static HTML (index.html, fr/index.html, legal pages,
// sitemap, robots, manifest) and bundles the small client script in src/client to app.js.
// No React ships to the browser. Use --watch during development.
import crypto from "crypto";
import * as esbuild from "esbuild";
import fs from "fs/promises";
import path from "path";
import { pathToFileURL } from "url";

const rootDir = process.cwd();

const watch = process.argv.includes("--watch");
const deploy = process.argv.includes("--deploy");
// --preview-testimonials renders draft testimonials (marked "Pending approval") into
// .preview/ for local review only. It can never be combined with a deploy build.
const previewTestimonials = process.argv.includes("--preview-testimonials");
if (previewTestimonials && (deploy || process.env.VERCEL)) {
  console.error("[site] --preview-testimonials is local only and cannot be used for a deploy build.");
  process.exit(1);
}
if (deploy) process.env.PW_DEPLOY_BUILD = "1";
if (previewTestimonials) process.env.PW_TESTIMONIALS_PREVIEW = "1";
else delete process.env.PW_TESTIMONIALS_PREVIEW;
const renderBundle = path.join(rootDir, ".build", previewTestimonials ? "render-preview.mjs" : "render.mjs");
const outputDir = deploy ? path.join(rootDir, ".build", "static") : previewTestimonials ? path.join(rootDir, ".preview") : rootDir;

if (previewTestimonials) {
  // Same static files as the real site, linked rather than copied.
  await fs.rm(outputDir, { recursive: true, force: true });
  await fs.mkdir(outputDir, { recursive: true });
  for (const file of ["public", "favicon.ico", "styles.css"]) await fs.symlink(path.join(rootDir, file), path.join(outputDir, file));
}

if (deploy) {
  await fs.rm(outputDir, { recursive: true, force: true });
  await fs.mkdir(outputDir, { recursive: true });
  await fs.cp("public", path.join(outputDir, "public"), { recursive: true });
  await fs.copyFile("favicon.ico", path.join(outputDir, "favicon.ico"));
  await fs.copyFile("styles.css", path.join(outputDir, "styles.css"));
}

async function assetUrl(file) {
  if (watch) return `/${file}`;
  const source = path.join(outputDir, file);
  const content = await fs.readFile(source);
  const hash = crypto.createHash("sha1").update(content).digest("hex").slice(0, 10);
  if (deploy) {
    const { name, ext } = path.parse(file);
    const fingerprinted = `${name}.${hash}${ext}`;
    await fs.rename(source, path.join(outputDir, fingerprinted));
    return `/${fingerprinted}`;
  }
  return `/${file}?v=${hash}`;
}

async function writePages() {
  const { renderPages } = await import(`${pathToFileURL(renderBundle).href}?t=${Date.now()}`);
  const assets = {
    css: await assetUrl("styles.css"),
    js: await assetUrl("app.js"),
    // Page-specific scripts, loaded after app.js only where their form is.
    pageJs: { quote: await assetUrl("app-quote.js"), audit: await assetUrl("app-audit.js") },
  };
  const pages = renderPages({ assets });
  for (const page of pages) {
    const target = path.join(outputDir, page.path);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, page.content);
  }
  console.log(`[site] rendered ${pages.length} files`);
}

const renderPlugin = {
  name: "render-pages",
  setup(build) {
    build.onEnd(async (result) => {
      if (result.errors.length) return;
      try {
        await writePages();
      } catch (error) {
        console.error("[site] render failed:", error);
        if (!watch) process.exitCode = 1;
      }
    });
  },
};

const clientOptions = {
  entryPoints: { app: "src/client/main.js", "app-quote": "src/client/quote-page.js", "app-audit": "src/client/audit-page.js" },
  outdir: outputDir,
  entryNames: "[name]",
  bundle: true,
  minify: !watch,
  format: "iife",
  target: ["es2019"],
  legalComments: "none",
  logLevel: "warning",
};

const renderOptions = {
  entryPoints: ["src/site/render.jsx"],
  outfile: renderBundle,
  bundle: true,
  platform: "node",
  format: "esm",
  jsx: "automatic",
  packages: "external",
  logLevel: "warning",
  plugins: [renderPlugin],
};

if (watch) {
  const contexts = await Promise.all([esbuild.context(clientOptions), esbuild.context(renderOptions)]);
  await Promise.all(contexts.map((context) => context.watch()));
  console.log("[site] watching src/ for changes");
} else {
  await esbuild.build(clientOptions);
  await esbuild.build(renderOptions);
}
