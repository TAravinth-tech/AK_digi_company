import { Link, useParams } from "react-router-dom";
import NotFound from "./NotFound.jsx";
import Seo from "../components/Seo.jsx";
import { Cta, Faq, PageHero, SectionHead, ServiceCards, TextSections, VisualPanel } from "../components/ui.jsx";
import { SERVICES } from "../data/services.js";
import { IMG, serviceImg, photo } from "../data/images.js";

const WHY = [
  ["Business-first thinking", "Recommendations based on your goals and audience."],
  ["Connected capabilities", "Creative, marketing and technology under one roof."],
  ["Clear communication", "Defined scope, practical timelines and regular updates."],
];
const QUOTE_FAQ = { q: "How do I get a quote?", a: "Contact us with your requirements and timeline. We discuss the scope first, then share a clear proposal." };

export default function ServiceDetail() {
  const { slug } = useParams();
  const i = SERVICES.findIndex((s) => s.slug === slug);
  if (i < 0) return <NotFound />;
  const s = SERVICES[i];
  const related = [1, 2, 3].map((k) => SERVICES[(i + k) % SERVICES.length]);
  const faqs = [...s.faqs, QUOTE_FAQ];
  return (
    <>
      <Seo title={s.title} desc={s.desc} keywords={s.keywords} path={`/${s.slug}`} faqs={faqs}
        crumbs={[["Home", "/"], ["Services", "/services"], [s.name, `/${s.slug}`]]} />
      <PageHero crumbs={[["Services", "/services"], [s.name]]} eyebrow="AK Digital Media • Madurai" title={s.h1} lead={s.lead} image={IMG.hero.services} />
      <section className="section">
        <div className="container split">
          <div className="reveal left">
            <div className="eyebrow">Our Approach</div>
            <h2>{s.h2}</h2>
            <p className="lead">{s.body}</p>
            <p className="muted">We start by understanding your business, audience and objectives. Then we recommend a clear scope, create the solution and support the next steps.</p>
            <Link className="btn" to="/contact">Request a Consultation ↗</Link>
          </div>
          <VisualPanel src={photo(s.img, 1100)} fallback={serviceImg(s.slug)} alt={`${s.name} in Madurai`} title={s.name} />
        </div>
      </section>
      <TextSections items={s.sections} />
      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="What We Offer" title="Solutions and deliverables">Choose the support that matches your current business requirement.</SectionHead>
          <div className="service-list">{s.offers.map((o) => <div className="reveal" key={o}>{o}</div>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why AK Digital Media" title="A reliable partner from planning to delivery." />
          <div className="grid services-grid">
            {WHY.map(([t, d]) => <div className="card reveal" key={t}><div className="icon-box">✦</div><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>
      <Faq faqs={faqs} />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Explore More" title="Related services" />
          <div className="grid services-grid"><ServiceCards items={related} /></div>
        </div>
      </section>
      <Cta title="Have a project in mind?" eyebrow="Let's Build Something Better" />
    </>
  );
}
