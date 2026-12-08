import { useEffect, useState } from "react";

/** Top progress bar. */
export function ScrollProgress() {
  const [w, setW] = useState(0);
  useEffect(() => {
    let tick = false;
    const on = () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setW(max > 0 ? (window.scrollY / max) * 100 : 0); tick = false;
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return <div className="progress" style={{ width: `${w}%` }} />;
}

/** Returns true once the page is scrolled past `px`. */
export function useScrolledPast(px) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const on = () => setPast(window.scrollY > px);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [px]);
  return past;
}
