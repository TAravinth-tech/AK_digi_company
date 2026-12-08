import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import { Cta, Faq, InfoCards, PageHero, SectionHead, VisualPanel } from "../components/ui.jsx";
import { IMG, photo } from "../data/images.js";
import { WHY } from "../data/content.js";
import { STATIC_PAGES } from "../data/pages.js";

const meta = STATIC_PAGES[1];
const CRUMBS = [["Home", "/"], ["About", "/about"]];
const APART = ["Complete digital solutions under one roof", "Creative & professional production team", "Customized business solutions", "Result-oriented marketing strategies", "Affordable business packages", "Clear communication and project updates"];
const FAQS = [
  { q: "How do I get a quote?", a: "Contact us with your business details, requirements and preferred timeline. We will discuss the scope before sharing a proposal." },
  { q: "Do you work with businesses outside Madurai?", a: "Yes. We are based in Madurai and can discuss suitable projects with businesses in other locations." },
  { q: "Can I combine multiple services?", a: "Yes. We can plan a coordinated package of website, marketing, video and software services." },
];

export default function About() {
  return (
    <>
      <Seo {...meta} path="/about" crumbs={CRUMBS} />
      <PageHero crumbs={[["About"]]} eyebrow="AK Digital Media • Madurai" title="Your Complete Digital Growth Partner in Madurai"
        lead="We combine technology, creativity and marketing to help businesses build a strong brand presence and generate meaningful enquiries." image={IMG.hero.about} />
      <section className="section">
        <div className="container split">
          <div className="reveal left">
            <div className="eyebrow">Our Approach</div>
            <h2>More Than a Marketing Agency</h2>
            <p className="lead">Our approach connects strategy, design, production and performance. Whether you are a startup or an established business, we build practical digital solutions around your goals.</p>
            <p className="muted">We start by understanding your business, audience and objectives. Then we recommend a clear scope, create the solution and support the next steps.</p>
            <Link className="btn" to="/contact">Request a Consultation ↗</Link>
          </div>
          <VisualPanel src={photo("team", 1100)} fallback={IMG.aboutApproach} alt="Strategy, creative and technology working together towards your business goals" title="Designed around your goals" />
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="What Sets Us Apart" title="Everything under one roof." />
          <div className="service-list">{APART.map((x) => <div className="reveal" key={x}>{x}</div>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why Choose Us" title="A reliable partner from planning to delivery." />
          <div className="grid services-grid"><InfoCards items={WHY.slice(0, 6)} /></div>
        </div>
      </section>
      <Faq faqs={FAQS} />
      <Cta title="Have a project in mind?" eyebrow="Let's Build Something Better" />
    </>
  );
}
