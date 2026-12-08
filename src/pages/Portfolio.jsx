import Seo from "../components/Seo.jsx";
import { PageHero, WorkGrid } from "../components/ui.jsx";
import { WORKS } from "../data/content.js";
import { STATIC_PAGES } from "../data/pages.js";
import { IMG, WORK_IMG, photo } from "../data/images.js";

const works = WORKS.map((w) => ({ ...w, src: photo(w.img), fallback: WORK_IMG[w.img] }));

export default function Portfolio() {
  return (
    <>
      <Seo {...STATIC_PAGES[3]} path="/portfolio" crumbs={[["Home", "/"], ["Portfolio", "/portfolio"]]} />
      <PageHero crumbs={[["Portfolio"]]} eyebrow="Our Creative Portfolio" title="Ideas Made Visible"
        lead="A look at the kind of work we create across websites, marketing, video, drone and software." actions={false} image={IMG.hero.portfolio} />
      <section className="section">
        <div className="container">
          <WorkGrid works={works} filterable />
          
        </div>
      </section>
    </>
  );
}
