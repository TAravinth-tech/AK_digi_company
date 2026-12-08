import { useEffect, useState } from "react";

export default function Preloader() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const finish = () => setTimeout(() => setDone(true), 250);
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const cap = setTimeout(() => setDone(true), 3000);
    return () => { clearTimeout(cap); window.removeEventListener("load", finish); };
  }, []);
  useEffect(() => { if (done) { const t = setTimeout(() => setGone(true), 700); return () => clearTimeout(t); } }, [done]);
  if (gone) return null;
  return (
    <div className={`preloader${done ? " done" : ""}`} aria-hidden="true">
      <img src="/images/logo-mark.png" alt="" /><span />
    </div>
  );
}
