import { useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import { Cta, Counter, Faq, Industries, InfoCards, Particles, SectionHead, ServiceCards, Steps, TextSections, Typed, VisualPanel, WorkGrid } from "../components/ui.jsx";
import { SERVICES } from "../data/services.js";
import { INDUSTRIES, STEPS, WHY, WORKS } from "../data/content.js";
import { STATIC_PAGES } from "../data/pages.js";
import { IMG, WORK_IMG, photo } from "../data/images.js";

const WORDS = ["Transform Your Business.", "Build Your Brand.", "Grow Digitally."];
const QUOTES = [
  "The team understood our requirements and helped us present our business more professionally.",
  "Communication was clear and the creative output matched the direction we discussed.",
  "We appreciated having website, content and marketing support coordinated in one place.",
];
const CHECKS = ["Complete digital solutions under one roof", "Creative & professional production team", "Customized business solutions", "Result-oriented marketing strategies", "Affordable business packages"];
const works = WORKS.map((w) => ({ ...w, src: photo(w.img), fallback: WORK_IMG[w.img] }));
const meta = STATIC_PAGES[0];

export default function Home() {
  const [videoOk, setVideoOk] = useState(true);
  return (
    <>
      <Seo {...meta} path="/" />
      <section className="hero">
        {videoOk && (
          <video className="hero-video" autoPlay muted loop playsInline preload="metadata" onError={() => setVideoOk(false)}>
            <source src="/video/hero-showreel.mp4" type="video/mp4" onError={() => setVideoOk(false)} />
          </video>
        )}
        <Particles />
        <div className="orb o1" /><div className="orb o2" />
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="eyebrow fade-up">Madurai • Creative • Technology • Growth</div>
            <h1>
              <span className="line-in"><span>Digital Marketing Agency in Madurai</span></span>
              <span className="line-in"><span className="gradient-text">That Connects Marketing, Creative &amp; Technology</span></span>
            </h1>
            <Typed words={WORDS} className="typed-line fade-up" style={{ animationDelay: ".4s" }} />
            <p className="sub-text fade-up" style={{ animationDelay: ".5s" }}>
              From stunning websites and powerful digital marketing to professional video production, drone shoots and customized software — everything your business needs to grow, all under one roof.
            </p>
            <div className="hero-actions fade-up" style={{ animationDelay: ".65s" }}>
              <Link className="btn" to="/contact">Get a Free Consultation ↗</Link>
              <Link className="btn btn-outline" to="/services">Explore Our Services</Link>
            </div>
            <div className="trust-line fade-up" style={{ animationDelay: ".8s" }}>
              <span>All-in-one solutions</span><span>Creative production</span><span>Business-focused strategy</span>
            </div>
          </div>
          <div className="orbit fade-up" style={{ animationDelay: ".5s" }} aria-hidden="true">
            <div className="ring"><span className="chip c1">SEO</span><span className="chip c3">Video</span></div>
            <div className="ring r2"><span className="chip c2">Drone</span><span className="chip c4">Software</span></div>
            <div className="core"><img src="/images/logo-mark.png" alt="" /></div>
          </div>
        </div>
        <div className="scroll-hint" aria-hidden="true" />
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...SERVICES, ...SERVICES].map((s, i) => <span key={i}>{s.name}</span>)}
        </div>
      </div>

      <section className="section">
        <div className="container split">
          <div className="reveal left">
            <div className="eyebrow">About AK Digital Media</div>
            <h2>Your Complete Digital Growth Partner in Madurai</h2>
            <p className="lead">{meta.lead}</p>
            <p className="muted">We combine technology, marketing and creative production to build a strong brand presence and generate more customers, all under one roof.</p>
            <div className="check-list">{CHECKS.map((c) => <span key={c}>{c}</span>)}</div>
            <p><Link className="arrow-link" to="/about">Know more about us <span>→</span></Link></p>
          </div>
          <VisualPanel src={photo("office", 1100)} fallback={IMG.homeAbout} alt="Website, video, marketing, drone and software services connected around AK Digital Media"
            title="One partner. Multiple capabilities." sub="From strategy to execution." />
        </div>
      </section>

      <section className="section alt" id="services">
        <div className="container">
          <SectionHead eyebrow="What We Do" title="Complete Services. Connected Growth.">
            Everything your business needs to build a brand, reach customers and operate smarter.
          </SectionHead>
          <div className="grid services-grid"><ServiceCards items={SERVICES} /></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Why Choose Us" title="Creative Thinking. Practical Execution.">
            We bring the right people, ideas and technology together around your business goals.
          </SectionHead>
          <div className="grid services-grid"><InfoCards items={WHY} /></div>
          <div className="stats">
            <div className="stat reveal"><Counter to={SERVICES.length} /><span>Service areas</span></div>
            <div className="stat reveal"><Counter to={INDUSTRIES.length} /><span>Industry groups served</span></div>
            <div className="stat reveal"><Counter to={STEPS.length} /><span>Step project process</span></div>
            <div className="stat reveal"><Counter to={1} /><span>Connected growth partner</span></div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Our Creative Portfolio" title="Ideas Made Visible.">
            Illustrative visuals shown here. Replace them with real client-approved project photos and videos.
          </SectionHead>
          <WorkGrid works={works} />
          <p style={{ marginTop: 26 }}><Link className="arrow-link" to="/portfolio">View full portfolio <span>→</span></Link></p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Industries We Serve" title="Built for Different Business Needs." />
          <div className="grid industries"><Industries items={INDUSTRIES} /></div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionHead eyebrow="Our Work Process" title="From First Conversation to Better Growth." />
          <div className="grid steps"><Steps items={STEPS} /></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Client Feedback" title="Trust Is Built Through Good Work.">
            Sample placeholders. Publish only after replacing them with genuine client feedback and permission.
          </SectionHead>
          <div className="grid quote-grid">
            {QUOTES.map((q) => (
              <div className="quote reveal" key={q}>
                <span className="sample">SAMPLE — REPLACE</span>
                <div className="stars">★★★★★</div>
                <p>“{q}”</p>
                <span className="avatar">C</span><strong>Client Name</strong>
                <div className="muted">Business category</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <TextSections items={meta.sections} />
      <Faq faqs={meta.faqs} />
      <Cta />
    </>
  );
}
