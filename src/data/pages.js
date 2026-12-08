// SEO metadata for every route. Used by <Seo/> at runtime and by scripts/postbuild.mjs.
import { SERVICES } from "./services.js";

export const STATIC_PAGES = [
  { path: "/", title: "Digital Marketing Agency in Madurai | AK Digital Media",
    desc: "AK Digital Media helps Madurai businesses grow with website development, SEO, social media marketing, video production, drone shoots and custom software." },
  { path: "/about", title: "About AK Digital Media | Digital Growth Partner in Madurai",
    desc: "AK Digital Media is a complete digital solutions and creative media agency in Madurai combining technology, marketing and production." },
  { path: "/services", title: "Our Services | Marketing, Websites, Video | AK Digital Media",
    desc: "Explore all AK Digital Media services in Madurai: websites, SEO, social media, ads, video, drone, models, software, apps, AI video and design." },
  { path: "/portfolio", title: "Our Portfolio | Websites, Campaigns & Videos",
    desc: "Browse AK Digital Media's creative portfolio: websites, digital campaigns, business videos, model-based ads, drone shoots and software projects." },
  { path: "/industries", title: "Industries We Serve | AK Digital Media Madurai",
    desc: "We help real estate, education, healthcare, restaurants, retail, tourism, manufacturing and startups grow digitally in Madurai." },
  { path: "/process", title: "Our Work Process | AK Digital Media",
    desc: "Our simple 4-step process: understand your business, plan the strategy, create and execute, then grow and optimise." },
  { path: "/contact", title: "Contact AK Digital Media | Free Consultation in Madurai",
    desc: "Contact AK Digital Media in Madurai for a free consultation on websites, digital marketing, video production, drone shoots and software." },
  { path: "/privacy", title: "Privacy Policy | AK Digital Media",
    desc: "How AK Digital Media collects and uses enquiry information.", sitemap: false },
];

export const serviceUrl = (slug) => `/${slug}`;

export const ALL_PAGES = [
  ...STATIC_PAGES,
  ...SERVICES.map((s) => ({ path: serviceUrl(s.slug), title: s.title, desc: s.desc })),
];

export const NOT_FOUND = { title: "Page Not Found | AK Digital Media", desc: "Page not found.", noindex: true };
export const pageFor = (path) => ALL_PAGES.find((p) => p.path === path);
