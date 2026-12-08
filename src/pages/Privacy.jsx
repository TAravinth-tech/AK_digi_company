import Seo from "../components/Seo.jsx";
import { PageHero } from "../components/ui.jsx";
import { STATIC_PAGES } from "../data/pages.js";
import { SITE } from "../data/site.js";

export default function Privacy() {
  return (
    <>
      <Seo {...STATIC_PAGES[7]} path="/privacy" />
      <PageHero crumbs={[["Privacy Policy"]]} eyebrow="Legal" title="Privacy Policy" lead="How we handle information you share with us." actions={false} />
      <section className="section">
        <div className="container legal">
          <p className="muted">Template text. Please have it reviewed for your business before launch.</p>
          <h3>Information we collect</h3>
          <p>When you contact us through the enquiry form, WhatsApp, phone or email, we receive the details you choose to share, such as your name, phone number, email address, business name and message.</p>
          <h3>How we use it</h3>
          <p>We use this information only to respond to your enquiry, discuss your requirements and provide our services. We do not sell your personal information.</p>
          <h3>Analytics and cookies</h3>
          <p>This website may use analytics tools such as Google Analytics to understand how visitors use the site. You can control cookies through your browser settings.</p>
          <h3>Contact</h3>
          <p>Questions? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call {SITE.phoneDisplay}.</p>
        </div>
      </section>
    </>
  );
}
