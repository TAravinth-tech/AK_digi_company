import Seo from "../components/Seo.jsx";
import { IMG } from "../data/images.js";
import { Cta, Faq, Industries as IndustryCards, PageHero, TextSections } from "../components/ui.jsx";
import { INDUSTRIES } from "../data/content.js";
import { STATIC_PAGES } from "../data/pages.js";

export default function Industries() {
  return (
    <>
      <Seo {...STATIC_PAGES[4]} path="/industries" crumbs={[["Home", "/"], ["Industries", "/industries"]]} />
      <PageHero crumbs={[["Industries"]]} eyebrow="Industries We Serve" title={STATIC_PAGES[4].h1}
        lead={STATIC_PAGES[4].lead} actions={false} image={IMG.hero.industries} />
      <section className="section"><div className="container"><div className="grid industries"><IndustryCards items={INDUSTRIES} /></div></div></section>
      <TextSections items={STATIC_PAGES[4].sections} />
      <Faq faqs={STATIC_PAGES[4].faqs} />
      <Cta title="Is your industry here?" eyebrow="Let's Talk" />
    </>
  );
}
