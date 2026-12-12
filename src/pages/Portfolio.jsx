import Seo from "../components/Seo.jsx";
import { Cta, Faq, PageHero, WorkGrid } from "../components/ui.jsx";
import { WORKS } from "../data/content.js";
import { STATIC_PAGES } from "../data/pages.js";
import { IMG, WORK_IMG, photo } from "../data/images.js";

const works = WORKS.map((w) => ({ ...w, src: photo(w.img), fallback: WORK_IMG[w.img] }));

export default function Portfolio() {
  return (
    <>
      <Seo {...STATIC_PAGES[3]} path="/portfolio" crumbs={[["Home", "/"], ["Portfolio", "/portfolio"]]} />
      <PageHero crumbs={[["Portfolio"]]} eyebrow="Our Creative Portfolio" title={STATIC_PAGES[3].h1}
        lead={STATIC_PAGES[3].lead} actions={false} image={IMG.hero.portfolio} />
      <section className="section">
        <div className="container">
          <WorkGrid works={works} filterable />
          
        </div>
      </section>
      <Faq faqs={STATIC_PAGES[3].faqs} />
      <Cta title="Want relevant examples?" eyebrow="Let's Talk" />
    </>
  );
}
