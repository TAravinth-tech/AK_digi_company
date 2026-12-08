// Local images (public/images/…). To swap one for a real photo, drop a file with the same
// name into the same folder — no code change needed.
export const serviceImg = (slug) => `/images/services/${slug}.jpg`;

export const IMG = {
  homeAbout: "/images/sections/home-about.jpg",
  aboutApproach: "/images/sections/about-approach.jpg",
  hero: {
    about: "/images/pages/about.jpg",
    services: "/images/pages/services.jpg",
    portfolio: "/images/pages/portfolio.jpg",
    industries: "/images/pages/industries.jpg",
    process: "/images/pages/process.jpg",
    contact: "/images/pages/contact.jpg",
  },
};

// Portfolio card key (see WORKS in content.js) → image file
export const WORK_IMG = {
  web: serviceImg("website-development-company-madurai"),
  mkt: serviceImg("digital-marketing-agency-madurai"),
  video: serviceImg("video-production-company-madurai"),
  model: serviceImg("model-based-advertising-madurai"),
  drone: serviceImg("drone-shooting-services-madurai"),
  soft: serviceImg("customized-software-development-madurai"),
};

// Original stock photos (Unsplash). Each has the local illustration above as a backup if it fails to load.
export const unsplash = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
export const PHOTO_ID = {
  web: "1467232004584-a241de8bcf5d",
  mkt: "1558655146-d09347e92766",
  video: "1492619375914-88005aa9e8fb",
  model: "1516321318423-f06f85e504b3",
  drone: "1473968512647-3e447244af8f",
  soft: "1551288049-bebda4e38f71",
  team: "1521737711867-e3b97375f902",
  office: "1522071820081-009f0129c71c",
};
export const photo = (key, w = 900) => unsplash(PHOTO_ID[key], w);
