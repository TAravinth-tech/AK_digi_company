import Seo from "../components/Seo.jsx";
import { IMG } from "../data/images.js";
import { Cta, Faq, PageHero, ServiceCards, TextSections } from "../components/ui.jsx";
import { SERVICES } from "../data/services.js";
import { STATIC_PAGES } from "../data/pages.js";

export default function Services() {
  return (
    <>
      <Seo {...STATIC_PAGES[2]} path="/services" crumbs={[["Home", "/"], ["Services", "/services"]]} />
      <PageHero crumbs={[["Services"]]} eyebrow="What We Do" title={STATIC_PAGES[2].h1}
        lead={STATIC_PAGES[2].lead} actions={false} image={IMG.hero.services} />
      <section className="section"><div className="container"><div className="grid services-grid"><ServiceCards items={SERVICES} /></div></div></section>
      <TextSections items={STATIC_PAGES[2].sections} />
      <Faq faqs={STATIC_PAGES[2].faqs} />
      <Cta title="Not sure which service you need?" eyebrow="Free Guidance" />
    </>
  );
}
