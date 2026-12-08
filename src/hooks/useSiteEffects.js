import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Scroll to top (or #hash) on every route change. */
export function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
}

/** Reveal-on-scroll for every .reveal / .step element, re-armed on each route. */
export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    const els = [...document.querySelectorAll(".reveal, .steps, .step")];
    document.querySelectorAll(".grid, .service-list, .stats").forEach((g) =>
      g.querySelectorAll(".reveal").forEach((el, i) => el.style.setProperty("--d", `${Math.min(i, 8) * 0.07}s`))
    );
    if (reduced() || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}

/** Desktop pointer effects via event delegation: card spotlight, portfolio tilt, magnetic buttons, cursor glow. */
export function usePointerEffects() {
  useEffect(() => {
    if (reduced() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const glow = document.querySelector(".cursor-glow");
    let tiltEl = null, magEl = null;
    const reset = (el) => { if (el) el.style.transform = ""; };

    const onMove = (e) => {
      if (glow) { glow.classList.add("on"); glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }
      const t = e.target instanceof Element ? e.target : null;
      if (!t) return;

      const card = t.closest(".card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      }
      const work = t.closest(".work-card");
      if (work !== tiltEl) { reset(tiltEl); tiltEl = work; }
      if (work) {
        const r = work.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        work.style.transform = `perspective(800px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg)`;
      }
      const btn = t.closest(".btn, .nav-cta");
      if (btn !== magEl) { reset(magEl); magEl = btn; }
      if (btn) {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}
