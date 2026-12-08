import Seo from "../components/Seo.jsx";
import { IMG } from "../data/images.js";
import { Cta, PageHero, ServiceCards } from "../components/ui.jsx";
import { SERVICES } from "../data/services.js";
import { STATIC_PAGES } from "../data/pages.js";

export default function Services() {
  return (
    <>
      <Seo {...STATIC_PAGES[2]} path="/services" crumbs={[["Home", "/"], ["Services", "/services"]]} />
      <PageHero crumbs={[["Services"]]} eyebrow="What We Do" title="Complete Digital & Creative Services Under One Roof"
        lead="Pick one service or combine several into a coordinated growth plan." actions={false} image={IMG.hero.services} />
      <section className="section"><div className="container"><div className="grid services-grid"><ServiceCards items={SERVICES} /></div></div></section>
      <Cta title="Not sure which service you need?" eyebrow="Free Guidance" />
    </>
  );
}
