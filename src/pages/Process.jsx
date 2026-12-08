import Seo from "../components/Seo.jsx";
import { IMG } from "../data/images.js";
import { Cta, PageHero, Steps } from "../components/ui.jsx";
import { STEPS } from "../data/content.js";
import { STATIC_PAGES } from "../data/pages.js";

export default function Process() {
  return (
    <>
      <Seo {...STATIC_PAGES[5]} path="/process" crumbs={[["Home", "/"], ["Process", "/process"]]} />
      <PageHero crumbs={[["Process"]]} eyebrow="Our Work Process" title="From First Conversation to Better Growth"
        lead="A clear, simple process so you always know what happens next." actions={false} image={IMG.hero.process} />
      <section className="section"><div className="container"><div className="grid steps"><Steps items={STEPS} /></div></div></section>
      <Cta />
    </>
  );
}
