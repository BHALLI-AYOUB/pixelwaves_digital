const http = require("http");
const fsp = require("fs/promises");
const path = require("path");
const zlib = require("zlib");

const host = "127.0.0.1";
const port = Number(process.env.PORT) || 3000;
// SITE_ROOT serves another build folder, e.g. .preview/ for the testimonial preview.
const rootDir = process.env.SITE_ROOT ? path.resolve(__dirname, process.env.SITE_ROOT) : __dirname;

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".jfif": "image/jpeg",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

const compressibleTypes = [".css", ".html", ".js", ".json", ".svg", ".txt", ".webmanifest", ".xml"];

function sendResponse(res, statusCode, body, headers = {}) {
  res.writeHead(statusCode, headers);
  res.end(body);
}

function resolvePath(urlPath) {
  const decodedPath = decodeURIComponent((urlPath || "/").split("?")[0]);
  const safePath = path.normalize(decodedPath).replace(/^(\.\.[/\\])+/, "");
  const requestedPath = safePath === path.sep ? "index.html" : safePath.replace(/^[/\\]/, "");
  const absolutePath = path.resolve(rootDir, requestedPath);

  if (!absolutePath.startsWith(`${rootDir}${path.sep}`)) {
    return null;
  }

  return absolutePath;
}

const pageDirectory = /^(?:\/fr|\/(?:fr\/)?(?:services|solutions|blog)|\/(?:get-a-quote|free-website-audit|fr\/demander-un-devis|fr\/audit-site-web-gratuit)|\/(?:work|fr\/projets|(?:fr\/)?(?:services|solutions|blog))\/[^/.]+)$/;
const rootAssets = /^\/(?:index\.html|404\.html|mentions-legales\.html|confidentialite\.html|app(?:-quote|-audit)?\.js|styles\.css|favicon\.ico|robots\.txt|sitemap\.xml|site\.webmanifest)$/;

function canonicalPath(pathname) {
  if (pathname === "/index.html") return "/";
  if (pathname.endsWith("/index.html") && pageDirectory.test(pathname.slice(0, -11))) return pathname.slice(0, -10);
  if (pageDirectory.test(pathname)) return `${pathname}/`;
  return pathname;
}

function getCacheControl(filePath, url) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".html") return "no-cache";
  // app.js and styles.css are referenced with a content hash (?v=...) in production builds.
  if (/[?&]v=/.test(url)) return "public, max-age=31536000, immutable";
  if ([".css", ".js"].includes(ext)) return "no-cache";
  if ([".png", ".jpg", ".jpeg", ".jfif", ".svg", ".webp", ".avif", ".woff2", ".ico"].includes(ext)) {
    return "public, max-age=604800, stale-while-revalidate=2592000";
  }
  return "public, max-age=3600";
}

async function serveStaticFile(req, res) {
  const absolutePath = resolvePath(req.url || "/");

  if (!absolutePath) {
    sendResponse(res, 403, "Forbidden", {
      "Content-Type": "text/plain; charset=utf-8",
    });
    return;
  }

  try {
    const relative = "/" + path.relative(rootDir, absolutePath);
    if (!rootAssets.test(relative) && !/^\/(?:public|fr|services|solutions|blog|work|get-a-quote|free-website-audit)(?:\/|$)/.test(relative)) throw new Error("File not public");
    const stats = await fsp.stat(absolutePath);
    const filePath = stats.isDirectory() ? path.join(absolutePath, "index.html") : absolutePath;
    const data = await fsp.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const headers = {
      "Content-Type": contentTypes[ext] || "application/octet-stream",
      "Cache-Control": getCacheControl(filePath, req.url || ""),
      Vary: "Accept-Encoding",
    };
    const accepts = String(req.headers["accept-encoding"] || "");

    if (compressibleTypes.includes(ext) && data.length > 1024) {
      if (/\bbr\b/.test(accepts)) {
        sendResponse(res, 200, zlib.brotliCompressSync(data, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }), { ...headers, "Content-Encoding": "br" });
        return;
      }
      if (/\bgzip\b/.test(accepts)) {
        sendResponse(res, 200, zlib.gzipSync(data), { ...headers, "Content-Encoding": "gzip" });
        return;
      }
    }

    sendResponse(res, 200, data, headers);
  } catch (error) {
    const notFound = await fsp.readFile(path.join(rootDir, "404.html")).catch(() => null);
    sendResponse(res, 404, notFound || "Not found", {
      "Content-Type": notFound ? "text/html; charset=utf-8" : "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    });
  }
}

const server = http.createServer(async (req, res) => {
  const pathname = (req.url || "/").split("?")[0];

  const canonical = canonicalPath(pathname);
  if ((req.method === "GET" || req.method === "HEAD") && canonical !== pathname) {
    sendResponse(res, 308, "", { Location: canonical + (req.url || "").slice(pathname.length) });
    return;
  }

  try {
    await serveStaticFile(req, res);
  } catch (error) {
    if (!(error instanceof URIError)) throw error;
    sendResponse(res, 400, "Bad request", { "Content-Type": "text/plain; charset=utf-8" });
  }
});

server.listen(port, host, () => {
  console.log(`PixelWaves Digital is running at http://${host}:${port}`);
});
