import { useState } from "react";
import Seo from "../components/Seo.jsx";
import { IMG } from "../data/images.js";
import { Faq, PageHero, TextSections } from "../components/ui.jsx";
import { SERVICES } from "../data/services.js";
import { STATIC_PAGES } from "../data/pages.js";
import { SITE } from "../data/site.js";

const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent("Surya Nagar Alagar Kovil Main Road Madurai 625007")}&output=embed`;

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget, f = new FormData(form);
    const g = (k) => (f.get(k) || "").toString().trim();
    const lines = ["Hello AK Digital Media, I'd like a free consultation.", "", `Name: ${g("name")}`, `Phone: ${g("phone")}`];
    if (g("email")) lines.push(`Email: ${g("email")}`);
    if (g("business")) lines.push(`Business: ${g("business")}`);
    lines.push(`Service: ${g("service")}`);
    if (g("message")) lines.push(`Message: ${g("message")}`);

    if (SITE.formEndpoint) {
      fetch(SITE.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: f }).catch(() => {});
    }
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    setSent(true);
    form.reset();
  };

  return (
    <>
      <Seo {...STATIC_PAGES[6]} path="/contact" crumbs={[["Home", "/"], ["Contact", "/contact"]]} />
      <PageHero crumbs={[["Contact"]]} eyebrow="Let's Connect" title={STATIC_PAGES[6].h1}
        lead={STATIC_PAGES[6].lead} actions={false} image={IMG.hero.contact} />
      <section className="section">
        <div className="container contact-grid">
          <div className="reveal left">
            <div className="eyebrow">Contact Details</div>
            <h2>Tell us what you have in mind.</h2>
            <p className="muted">Share your requirements and we will get back to you to discuss a suitable solution.</p>
            <div className="contact-info">
              <div className="contact-item"><strong>Call Us</strong><p><a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></p></div>
              <div className="contact-item"><strong>Email</strong><p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></div>
              <div className="contact-item"><strong>Location</strong><p>{SITE.address}</p></div>
              <div className="contact-item"><strong>WhatsApp</strong><p><a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">Chat with our team →</a></p></div>
            </div>
          </div>
          <div className="reveal right">
            <form className="card form" id="leadForm" onSubmit={onSubmit}>
              <div className="field"><label htmlFor="name">Name *</label><input id="name" name="name" required autoComplete="name" /></div>
              <div className="field"><label htmlFor="phone">Phone Number *</label><input id="phone" name="phone" required inputMode="tel" autoComplete="tel" /></div>
              <div className="field"><label htmlFor="email">Email Address</label><input id="email" name="email" type="email" autoComplete="email" /></div>
              <div className="field"><label htmlFor="business">Business Name</label><input id="business" name="business" /></div>
              <div className="field full">
                <label htmlFor="service">Select Your Required Service *</label>
                <select id="service" name="service" required defaultValue="">
                  <option value="">Select a service</option>
                  {[...SERVICES.map((s) => s.name), "Other / Not Sure"].map((n) => <option key={n}>{n}</option>)}
                </select>
              </div>
              <div className="field full"><label htmlFor="message">Message</label><textarea id="message" name="message" placeholder="Tell us briefly about your requirement" /></div>
              <div className="field full">
                <button className="btn" type="submit">Get a Free Consultation ↗</button>
                <small className="muted form-note">Submitting opens WhatsApp with your enquiry so our team can reply quickly.</small>
              </div>
            </form>
            <div className={`form-ok${sent ? " show" : ""}`} role="status">Thank you! Please press Send in WhatsApp to complete your enquiry.</div>
          </div>
        </div>
      </section>
      <TextSections items={STATIC_PAGES[6].sections.filter((x) => x.h === "What to include in your enquiry")} />
      <Faq faqs={STATIC_PAGES[6].faqs} />
      <section className="section alt">
        <div className="container">
          <div className="section-head"><h2>Find Us in Madurai</h2><p>{SITE.address}</p></div>
          <iframe className="map-frame reveal" title="Map showing AK Digital Media, Madurai, Tamil Nadu" src={MAP_SRC} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </section>
    </>
  );
}
