import { createContext, useContext, useEffect } from "react";
import { buildSeo } from "../data/seo.js";

/** Used by the build-time prerenderer to collect each page's SEO props while rendering. */
export const SeoCollector = createContext(null);

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", content);
}

/**
 * Per-page <head> management (title, description, canonical, Open Graph, robots, JSON-LD).
 * crumbs: [[name, path], ...]   faqs: [{q, a}, ...]
 * At build time the same data is written into each page's static HTML (scripts/postbuild.mjs);
 * in the browser this keeps the head correct during client-side navigation.
 */
export default function Seo(props) {
  const collect = useContext(SeoCollector);
  if (collect) collect(props); // build-time only (render phase)

  const { title, desc, path, crumbs, faqs, keywords, noindex = false } = props;
  useEffect(() => {
    const seo = buildSeo({ title, desc, path, crumbs, faqs, keywords, noindex });
    document.title = seo.title;
    seo.meta.forEach(([attr, key, content]) => setMeta(attr, key, content));

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
    link.href = seo.canonical;

    // replace any JSON-LD that was pre-rendered into the static HTML or left by the previous page
    document.head.querySelectorAll("script[data-seo]").forEach((n) => n.remove());
    seo.jsonLd.forEach((g) => {
      const s = document.createElement("script");
      s.type = "application/ld+json"; s.dataset.seo = "1"; s.text = JSON.stringify(g);
      document.head.appendChild(s);
    });
    return () => document.head.querySelectorAll("script[data-seo]").forEach((n) => n.remove());
  }, [title, desc, path, crumbs, faqs, keywords, noindex]);
  return null;
}
