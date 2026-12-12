// Shared SEO builder: used by <Seo/> in the browser AND by scripts/postbuild.mjs at build time,
// so the pre-rendered HTML and the runtime head are always identical.
import { SITE } from "./site.js";

export const pageUrl = (path) => SITE.base + (path === "/" ? "/" : path);

// only real profile URLs (skip placeholder homepages such as https://www.instagram.com/)
const socials = () => Object.values(SITE.social).filter((u) => { try { return new URL(u).pathname.replace(/\//g, "") !== ""; } catch { return false; } });

const organization = () => ({
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": `${SITE.base}/#business`,
  name: SITE.brand,
  url: `${SITE.base}/`,
  image: `${SITE.base}/images/og-cover.jpg`,
  logo: `${SITE.base}/images/logo-mark.png`,
  description: "Madurai-based digital marketing, creative media and technology agency: SEO, Google Ads, Meta Ads, websites, social media, video production, drone filming, mobile apps and custom software.",
  inLanguage: "en-IN",
  telephone: SITE.phoneTel,
  email: SITE.email,
  priceRange: "Contact for pricing",
  address: {
    "@type": "PostalAddress", streetAddress: "Surya Nagar, Alagar Kovil Main Road",
    addressLocality: "Madurai", addressRegion: "Tamil Nadu", postalCode: "625007", addressCountry: "IN",
  },
  areaServed: [{ "@type": "City", name: "Madurai" }, { "@type": "State", name: "Tamil Nadu" }],
  ...(socials().length ? { sameAs: socials() } : {}),
});

const website = () => ({
  "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE.base}/#website`,
  url: `${SITE.base}/`, name: SITE.brand, inLanguage: "en-IN", publisher: { "@id": `${SITE.base}/#business` },
});

const webpage = (url, title, desc) => ({
  "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`,
  url, name: title, description: desc, inLanguage: "en-IN",
  isPartOf: { "@id": `${SITE.base}/#website` }, about: { "@id": `${SITE.base}/#business` },
});

/** Returns { title, canonical, meta: [[attr, key, content], ...], jsonLd: [object, ...] } */
export function buildSeo({ title, desc, path, crumbs, faqs, keywords, noindex = false }) {
  const url = pageUrl(path);
  const image = `${SITE.base}/images/og-cover.jpg`;
  const meta = [
    ["name", "description", desc],
    ...(keywords ? [["name", "keywords", keywords]] : []),
    ["name", "robots", noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"],
    ["property", "og:type", "website"],
    ["property", "og:locale", "en_IN"],
    ["property", "og:site_name", SITE.brand],
    ["property", "og:title", title],
    ["property", "og:description", desc],
    ["property", "og:url", url],
    ["property", "og:image", image],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", title],
    ["name", "twitter:description", desc],
    ["name", "twitter:image", image],
  ];
  const jsonLd = [organization(), website(), webpage(url, title, desc)];
  if (crumbs) jsonLd.push({
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.base + p })),
  });
  if (faqs && faqs.length) jsonLd.push({
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  });
  return { title, canonical: url, meta, jsonLd };
}
