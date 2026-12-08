# AK Digital Media — React + Vite

Marketing website for AK Digital Media, Madurai. React 19, React Router 7, Vite. Plain CSS, no UI framework.

## Quick start

Requires **Node.js 18+** (`node -v`).

```bash
npm install        # once
npm run dev        # dev server with hot reload → http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve dist/ locally → http://localhost:4173
```

## Project structure

```
├── index.html                 # Vite entry (fonts, favicons, default meta)
├── vite.config.js
├── vercel.json                # SPA rewrite for Vercel
├── scripts/
│   └── postbuild.mjs          # pre-renders every route to static HTML + sitemap.xml + robots.txt + 404.html
├── public/                    # copied as-is to dist/
│   ├── images/                # logo, favicons, og-cover.jpg  (PLACEHOLDERS — replace)
│   │   ├── services/          # one image per service page  (<service-slug>.jpg)
│   │   ├── sections/          # home-about.jpg, about-approach.jpg (text + image panels)
│   │   └── pages/             # banner image for each page hero
│   ├── video/                 # drop hero-showreel.mp4 here (optional)
│   ├── site.webmanifest
│   ├── _headers               # Netlify/Cloudflare security + cache headers
│   └── _redirects             # Netlify/Cloudflare SPA fallback
└── src/
    ├── main.jsx               # browser entry: hydrates the pre-rendered HTML
    ├── entry-server.jsx       # build-time entry used to pre-render each route
    ├── App.jsx                # route table (secondary pages are lazy-loaded)
    ├── data/
    │   ├── site.js            # ★ phone, email, address, social links, domain, form endpoint
    │   ├── images.js          # maps pages/services/portfolio cards to image files
    │   ├── services.js        # ★ the 11 services: copy, offers, FAQs
    │   ├── content.js         # industries, process steps, "why us", portfolio items
    │   ├── pages.js           # SEO title/description for every route
    │   └── seo.js             # builds meta tags + JSON-LD (shared by Seo.jsx and the build)
    ├── components/            # Layout, Header, Footer, Seo, Preloader, FloatingActions, ScrollUI, ui.jsx
    ├── hooks/useSiteEffects.js# reveal-on-scroll, pointer effects, scroll-to-top
    ├── pages/                 # Home, About, Services, ServiceDetail, Portfolio, Industries, Process, Contact, Privacy, NotFound
    └── styles/
        ├── global.css         # design tokens + all styling
        └── react-extras.css
```

## Common edits

| Change | File |
|---|---|
| Phone, email, address, social links, domain (`base`), form endpoint | `src/data/site.js` |
| Service text, offers, FAQs; add/remove a service | `src/data/services.js`  |
| Page titles/descriptions | `src/data/pages.js` |
| Colours, fonts, spacing | `:root` in `src/styles/global.css` |
| Replace any image with a real photo | Overwrite the file in `public/images/…` keeping the same name (1200×900 JPG). Mapping lives in `src/data/images.js` |

A new service added to `services.js` automatically gets a page, a nav/footer entry, a sitemap entry and SEO metadata.

## URLs & SEO (multi-page output)

`npm run build` produces a true multi-page static site: every route is pre-rendered by React to its own HTML file
(`dist/index.html`, `dist/about/index.html`, `dist/seo-company-madurai/index.html`, …). Each file already contains the
page content, `<title>`, description, canonical, Open Graph / Twitter tags and JSON-LD (business, breadcrumbs, FAQ),
so crawlers, AI bots and link previews see everything without running JavaScript. In the browser React then hydrates
the page and client-side navigation stays instant.

- Clean URLs: `/about`, `/seo-company-madurai` … (the old static site used `.html`; if it is already live, add redirects).
- SEO data lives in `src/data/pages.js`, `src/data/services.js` and `src/data/seo.js`; `components/Seo.jsx` keeps the head correct while navigating.
- `sitemap.xml`, `robots.txt` and `404.html` (noindex) are generated from `site.js` + `pages.js` — set the real domain first.
- Build pipeline: `vite build` (client) → `vite build --ssr` (server bundle) → `scripts/postbuild.mjs` (prerender).
- `npm run dev` still runs as a normal SPA. To test the real multi-page output use `npm run build` then serve `dist/` with any static server (`npm run preview` falls back to the home page for sub-routes, so use e.g. `npx serve dist`).

## Deploy

Upload/publish the `dist/` folder, or connect the repo:

- **Netlify / Cloudflare Pages**: build `npm run build`, publish `dist` (`_redirects` and `_headers` are included).
- **Vercel**: framework preset *Vite* (`vercel.json` included).
- **Any static host/Apache/Nginx**: serve `dist/` and fall back unknown paths to `index.html`.

## Before launch

- [ ] Replace placeholder logo / favicons / `og-cover.jpg` in `public/images/` (same file names).
- [ ] Set the real domain and social URLs in `src/data/site.js`.
- [ ] Add `public/video/hero-showreel.mp4` (H.264, 1080p, < 8 MB) — optional; the hero hides the video if missing.
- [ ] Replace the illustrated placeholder images in `public/images/` with real photos, and the SAMPLE testimonials with real, approved ones.
- [ ] Optional: connect Formspree via `formEndpoint` in `site.js`.
- [ ] Review the privacy policy text.
