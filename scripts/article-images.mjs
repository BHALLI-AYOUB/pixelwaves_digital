import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { articles, categories } from "../src/site/data/articles.mjs";

const dir = "public/editorial";
const fontfile = "src/assets/fonts/bricolage-display-bold.ttf";
const logo = await sharp("public/brand/logo-compact.png").resize({ width: 260 }).toBuffer();
const escape = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function text(value, size, color) {
  return sharp({ text: {
    text: `<span foreground="${color}">${escape(value)}</span>`,
    font: `Bricolage Grotesque 96pt, Bold ${size}`,
    fontfile, width: 950, rgba: true, dpi: 72,
  } }).png().toBuffer();
}

const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><radialGradient id="glow"><stop stop-color="#4c1d95"/><stop offset="1" stop-color="#090712"/></radialGradient></defs><rect width="1200" height="630" fill="url(#glow)"/><circle cx="1070" cy="306" r="290" fill="none" stroke="#a78bfa" opacity=".45"/><circle cx="1070" cy="306" r="275" fill="none" stroke="#6d28d9"/></svg>`);

await fs.mkdir(dir, { recursive: true });
for (const article of articles) {
  for (const locale of ["fr", "en"]) {
    const title = article[locale].title;
    const heading = await text(title, title.length > 82 ? 55 : 63, "#ffffff");
    const category = await text(categories[article.category][locale], 30, "#ddd6fe");
    await sharp(background).composite([
      { input: logo, left: 70, top: 65 },
      { input: category, left: 70, top: 220 },
      { input: heading, left: 70, top: 287 },
    ]).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(dir, `${article.id}-${locale}.jpg`));
  }
}
console.log(`Generated ${articles.length * 2} bilingual article share images`);
