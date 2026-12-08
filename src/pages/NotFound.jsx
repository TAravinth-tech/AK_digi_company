import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import { NOT_FOUND } from "../data/pages.js";

export default function NotFound() {
  return (
    <>
      <Seo {...NOT_FOUND} path="/404" />
      <section className="page-hero notfound">
        <div className="container">
          <div className="eyebrow">Error 404</div>
          <h1>This page could not be found</h1>
          <p className="lead">The page may have moved. Let&apos;s get you back on track.</p>
          <div className="hero-actions">
            <Link className="btn" to="/">Go to Home ↗</Link>
            <Link className="btn btn-outline" to="/contact">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
