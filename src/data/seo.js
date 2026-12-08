// Shared SEO builder: used by <Seo/> in the browser AND by scripts/postbuild.mjs at build time,
// so the pre-rendered HTML and the runtime head are always identical.
import { SITE } from "./site.js";

export const pageUrl = (path) => SITE.base + (path === "/" ? "/" : path);

const organization = () => ({
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": `${SITE.base}/#business`,
  name: SITE.brand,
  url: `${SITE.base}/`,
  image: `${SITE.base}/images/og-cover.jpg`,
  logo: `${SITE.base}/images/logo-mark.png`,
  description: "Digital marketing, website development, video production, drone shooting and custom software in Madurai.",
  telephone: SITE.phoneTel,
  email: SITE.email,
  priceRange: "Contact for pricing",
  address: {
    "@type": "PostalAddress", streetAddress: "Surya Nagar, Alagar Kovil Main Road",
    addressLocality: "Madurai", addressRegion: "Tamil Nadu", postalCode: "625007", addressCountry: "IN",
  },
  areaServed: [{ "@type": "City", name: "Madurai" }, { "@type": "State", name: "Tamil Nadu" }],
  sameAs: Object.values(SITE.social),
});

/** Returns { title, canonical, meta: [[attr, key, content], ...], jsonLd: [object, ...] } */
export function buildSeo({ title, desc, path, crumbs, faqs, noindex = false }) {
  const url = pageUrl(path);
  const image = `${SITE.base}/images/og-cover.jpg`;
  const meta = [
    ["name", "description", desc],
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
  const jsonLd = [organization()];
  if (crumbs) jsonLd.push({
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.base + p })),
  });
  if (faqs) jsonLd.push({
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  });
  return { title, canonical: url, meta, jsonLd };
}
