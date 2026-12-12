import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export function Breadcrumbs({ items = [] }) {
  return (
    <div className="breadcrumbs">
      <Link to="/">Home</Link>
      {items.map(([name, to]) => (
        <span key={name}> / {to ? <Link to={to}>{name}</Link> : name}</span>
      ))}
    </div>
  );
}

// Illustrated banners behind page titles are switched off (original look). Set to true to show them again.
const SHOW_HERO_BANNERS = false;

export function PageHero({ crumbs, eyebrow, title, lead, actions = true, image: bannerImage }) {
  const image = SHOW_HERO_BANNERS ? bannerImage : undefined;
  return (
    <section className={`page-hero${image ? " has-img" : ""}`} style={image ? { "--hero-img": `url(${image})` } : undefined}>
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <div className="eyebrow fade-up">{eyebrow}</div>
        <h1 className="fade-up" style={{ animationDelay: ".1s" }}>{title}</h1>
        <p className="lead fade-up" style={{ animationDelay: ".2s" }}>{lead}</p>
        {actions && (
          <div className="hero-actions">
            <Link className="btn" to="/contact">Discuss Your Project ↗</Link>
            <Link className="btn btn-outline" to="/portfolio">View Our Work</Link>
          </div>
        )}
      </div>
    </section>
  );
}

/** Image panel used next to text blocks. Falls back to the brand gradient if the image is missing. */
export function VisualPanel({ src, fallback, alt, title, sub = "Strategy • Creative • Technology" }) {
  return (
    <div className="visual-panel reveal right">
      <img src={src} alt={alt} width="1200" height="900" loading="lazy" decoding="async" onError={(e) => { const el = e.currentTarget; if (fallback && el.src !== new URL(fallback, location.href).href) el.src = fallback; else el.style.display = "none"; }} />
      <div className="floating-note"><strong>{title}</strong><br /><span className="muted">{sub}</span></div>
    </div>
  );
}

export function SectionHead({ eyebrow, title, children }) {
  return (
    <div className="section-head">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function Cta({ title = "Ready to move your business forward?", eyebrow = "Let's Talk Growth" }) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-band reveal">
          <div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2></div>
          <Link className="btn btn-outline" to="/contact">Get a Free Consultation ↗</Link>
        </div>
      </div>
    </section>
  );
}

export function ServiceCards({ items }) {
  return items.map((s) => (
    <article className="card reveal" key={s.slug}>
      <div className="icon-box">{s.icon}</div>
      <h3>{s.name}</h3>
      <p>{s.short}</p>
      <Link className="arrow-link" to={`/${s.slug}`}>Explore service <span>→</span></Link>
    </article>
  ));
}

export function InfoCards({ items }) {
  return items.map((w) => (
    <div className="card reveal" key={w.title}>
      <div className="icon-box">✦</div><h3>{w.title}</h3><p>{w.text}</p>
    </div>
  ));
}

/** On-page SEO copy blocks: [{ h, p }, ...] rendered as H2 + paragraph cards. */
export function TextSections({ items, eyebrow, title }) {
  if (!items || !items.length) return null;
  return (
    <section className="section">
      <div className="container">
        {title && <SectionHead eyebrow={eyebrow} title={title} />}
        <div className="copy-grid">
          {items.map(({ h, p }) => (
            <article className="card reveal" key={h}><h2>{h}</h2><p>{p}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ faqs }) {
  return (
    <section className="section alt faq">
      <div className="container">
        <SectionHead eyebrow="FAQs" title="Frequently asked questions" />
        {faqs.map(({ q, a }) => (
          <details key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </div>
    </section>
  );
}

export function Industries({ items }) {
  return items.map((i) => (
    <div className="industry reveal" key={i.name}><i>{i.icon}</i>{i.name}</div>
  ));
}

export function Steps({ items }) {
  return items.map((s) => (
    <div className="step" key={s.title}><h3>{s.title}</h3><p className="muted">{s.text}</p></div>
  ));
}

/** Animated number that counts up when scrolled into view. */
export function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) { setN(to); return; }
    let raf;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / 1400, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <strong ref={ref}>{n}{suffix}</strong>;
}

/** Typewriter that cycles through `words`. */
export function Typed({ words, className = "typed-line", style }) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { setText(words[0]); return; }
    let wi = 0, ci = 0, del = false, timer;
    const tick = () => {
      const w = words[wi];
      setText(w.slice(0, ci));
      if (!del && ci === w.length) { del = true; timer = setTimeout(tick, 1600); return; }
      if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; timer = setTimeout(tick, 350); return; }
      ci += del ? -1 : 1;
      timer = setTimeout(tick, del ? 38 : 75);
    };
    tick();
    return () => clearTimeout(timer);
  }, [words]);
  return <div className={className} style={style} aria-label={words.join(" ")}>{text}</div>;
}

/** Floating gold particles for the hero background. */
export function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, dots = [], raf = 0, visible = true;
    const size = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = Array.from({ length: Math.round(Math.min(70, W / 18)) }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + 0.4,
        vx: (Math.random() - 0.5) * 0.25, vy: -(Math.random() * 0.35 + 0.1), a: Math.random() * 0.6 + 0.2,
      }));
    };
    const draw = () => {
      if (!visible) { raf = 0; return; }
      ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.y < -5) { d.y = H + 5; d.x = Math.random() * W; }
        if (d.x < -5) d.x = W + 5; if (d.x > W + 5) d.x = -5;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.2832);
        ctx.fillStyle = `rgba(240,201,112,${d.a})`; ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    size(); draw();
    window.addEventListener("resize", size);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) draw(); });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}

/** Portfolio cards with optional category filter buttons. */
export function WorkGrid({ works, filterable = false }) {
  const [cat, setCat] = useState("all");
  return (
    <>
      {filterable && (
        <div className="filters">
          <button className={cat === "all" ? "on" : ""} onClick={() => setCat("all")}>All</button>
          {works.map((w) => (
            <button key={w.cat} className={cat === w.cat ? "on" : ""} onClick={() => setCat(w.cat)}>{w.title}</button>
          ))}
        </div>
      )}
      <div className="grid portfolio-grid">
        {works.map((w) => (
          <div className={`work-card reveal${cat !== "all" && cat !== w.cat ? " hide" : ""}`} key={w.cat}>
            <img loading="lazy" decoding="async" style={{ aspectRatio: "3 / 2", height: "auto" }} src={w.src} alt={w.alt}
              onError={(e) => { const el = e.currentTarget; if (w.fallback && !el.src.endsWith(w.fallback)) el.src = w.fallback; }} />
            <div><h3>{w.title}</h3><p>{w.text}</p></div>
          </div>
        ))}
      </div>
    </>
  );
}
