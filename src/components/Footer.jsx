import { Link } from "react-router-dom";
import { SITE } from "../data/site.js";
import { SERVICES } from "../data/services.js";

const ICONS = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.7V21h3.1z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="5.2" cy="5.2" r="2.1" /><rect x="3.3" y="9" width="3.8" height="11.7" rx=".6" />
      <path d="M10 9h3.6v1.7c.6-1.1 1.9-2 3.7-2 3.4 0 4.2 2.2 4.2 5.2v6.8h-3.8v-6c0-1.4-.1-2.7-1.7-2.7s-2 1.2-2 2.6v6.1H10V9z" />
    </svg>
  ),
};

export default function Footer() {
  const { social } = SITE;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="brand" to="/">
              <img src="/images/logo-mark.png" width="48" height="48" alt={`${SITE.brand} logo`} loading="lazy" />
              <span><b>{SITE.brand}</b><small>Madurai</small></span>
            </Link>
            <p>Technology, creativity and marketing, connected to help businesses grow.</p>
            <p>{SITE.address}</p>
            <div className="socials">
              {[["instagram", "Instagram"], ["facebook", "Facebook"], ["youtube", "YouTube"], ["linkedin", "LinkedIn"]].map(([k, label]) => (
                <a key={k} className={`soc-${k}`} href={social[k]} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>{ICONS[k]}</a>
              ))}
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <Link to="/">Home</Link><Link to="/about">About Us</Link><Link to="/services">All Services</Link>
            <Link to="/portfolio">Portfolio</Link><Link to="/industries">Industries</Link><Link to="/process">Our Process</Link>
          </div>
          <div>
            <h4>Our Services</h4>
            {SERVICES.map((s) => <Link key={s.slug} to={`/${s.slug}`}>{s.name}</Link>)}
          </div>
          <div>
            <h4>Get in Touch</h4>
            <Link to="/contact">Contact Us</Link>
            <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
          </div>
        </div>
        <div className="copyright">
          <span suppressHydrationWarning>© {new Date().getFullYear()} {SITE.brand}. All rights reserved.</span>
          <span><Link to="/privacy">Privacy Policy</Link></span>
        </div>
      </div>
    </footer>
  );
}
