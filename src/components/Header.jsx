import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { SITE } from "../data/site.js";
import { SERVICES } from "../data/services.js";
import { useScrolledPast } from "./ScrollUI.jsx";

const link = ({ isActive }) => (isActive ? "active" : undefined);

export default function Header() {
  const [open, setOpen] = useState(false);
  const shrink = useScrolledPast(40);
  const { pathname } = useLocation();
  const onServices = pathname === "/services" || SERVICES.some((s) => pathname === `/${s.slug}`);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 920 && setOpen(false);
    window.addEventListener("keydown", onKey); window.addEventListener("resize", onResize);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, [open]);

  return (
    <header className={`site-header${shrink ? " shrink" : ""}`}>
      <div className="container nav-wrap">
        <Link className="brand" to="/" aria-label={`${SITE.brand} home`}>
          <img src="/images/logo-mark.png" width="48" height="48" alt={`${SITE.brand} crown logo`} />
          <span><b>{SITE.brand}</b><small>Madurai</small></span>
        </Link>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen((o) => !o)}><i /></button>
        <nav className={`nav-links${open ? " open" : ""}`} aria-label="Main">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/about" className={link}>About</NavLink>
          <div className="has-sub">
            <Link to="/services" className={onServices ? "active" : undefined} aria-current={onServices ? "page" : undefined}>Services</Link>
            <div className="sub">
              {SERVICES.map((s) => (
                <Link key={s.slug} to={`/${s.slug}`}><i>{s.icon}</i>{s.name}</Link>
              ))}
            </div>
          </div>
          <NavLink to="/portfolio" className={link}>Portfolio</NavLink>
          <NavLink to="/industries" className={link}>Industries</NavLink>
          <NavLink to="/process" className={link}>Process</NavLink>
          <NavLink to="/contact" className={link}>Contact</NavLink>
        </nav>
        <Link className="nav-cta" to="/contact">Free Consultation ↗</Link>
      </div>
    </header>
  );
}
