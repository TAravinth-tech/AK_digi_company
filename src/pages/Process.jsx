import Seo from "../components/Seo.jsx";
import { IMG } from "../data/images.js";
import { Cta, Faq, PageHero, Steps, TextSections } from "../components/ui.jsx";
import { STEPS } from "../data/content.js";
import { STATIC_PAGES } from "../data/pages.js";

export default function Process() {
  return (
    <>
      <Seo {...STATIC_PAGES[5]} path="/process" crumbs={[["Home", "/"], ["Process", "/process"]]} />
      <PageHero crumbs={[["Process"]]} eyebrow="Our Work Process" title={STATIC_PAGES[5].h1}
        lead={STATIC_PAGES[5].lead} actions={false} image={IMG.hero.process} />
      <section className="section"><div className="container"><div className="grid steps"><Steps items={STEPS} /></div></div></section>
      <TextSections items={STATIC_PAGES[5].sections} />
      <Faq faqs={STATIC_PAGES[5].faqs} />
      <Cta />
    </>
  );
}
