// Runs after `vite build && vite build --ssr`. Turns the SPA into a true multi-page site:
// for every route it pre-renders the React page to static HTML (content + <head> SEO tags + JSON-LD)
// and writes dist/<route>/index.html. It also writes sitemap.xml, robots.txt and 404.html.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ALL_PAGES, NOT_FOUND } from "../src/data/pages.js";
import { SITE } from "../src/data/site.js";
import { buildSeo } from "../src/data/seo.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");
const { render } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);
const template = readFileSync(join(dist, "index.html"), "utf8");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const jsonSafe = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

async function build(url, fallbackMeta) {
  const { html, seo } = await render(url);
  const s = buildSeo({ path: url, ...fallbackMeta, ...(seo || {}) });
  const head = [
    ...s.meta.filter(([, key]) => key !== "description").map(([attr, key, c]) => `<meta ${attr}="${key}" content="${esc(c)}" />`),
    `<link rel="canonical" href="${s.canonical}" />`,
    ...s.jsonLd.map((g) => `<script type="application/ld+json" data-seo="1">${jsonSafe(g)}</script>`),
  ].join("\n    ");
  const desc = s.meta.find(([, k]) => k === "description")[2];
  return template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(s.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(desc)}" />`)
    .replace("</head>", `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
}

for (const page of ALL_PAGES) {
  const out = await build(page.path, page);
  if (page.path === "/") writeFileSync(join(dist, "index.html"), out);
  else {
    mkdirSync(join(dist, page.path), { recursive: true });
    writeFileSync(join(dist, page.path, "index.html"), out);
  }
}
// 404.html: rendered from a path that no page matches, so the 404 component is what gets baked in.
writeFileSync(join(dist, "404.html"), await build("/page-not-found", { path: "/404", ...NOT_FOUND, noindex: true }));

const today = new Date().toISOString().slice(0, 10);
const urls = ALL_PAGES.filter((p) => p.sitemap !== false)
  .map((p) => `<url><loc>${SITE.base}${p.path === "/" ? "/" : p.path}</loc><lastmod>${today}</lastmod></url>`).join("");
writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE.base}/sitemap.xml\n`);

rmSync(ssrDir, { recursive: true, force: true });
console.log(`postbuild: ${ALL_PAGES.length} pre-rendered pages, 404.html, sitemap.xml, robots.txt`);
