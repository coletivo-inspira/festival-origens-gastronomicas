import Layout from '../App';
import Hero from '../components/Hero';
import About from '../components/About';
import Gallery from '../components/Gallery';
import Schedule from '../components/Schedule';
import Exhibitors from '../components/Exhibitors';
import Location from '../components/Location';
import FoodRibbon from '../components/FoodRibbon';
import ExhibitorsTeaser from '../components/ExhibitorsTeaser';
import Waitlist from '../components/Waitlist';
import Sponsors from '../components/Sponsors';
import { allPhotos, type Photo } from '../lib/media';
import { useSite } from '../lib/phase';

/** Uma foto de cada edição (de preferência não a capa, que já aparece nos cartões), depois o resto. */
const mixedPhotos = (limit: number): Photo[] => {
  const byEdition = new Map<string, Photo[]>();
  allPhotos.forEach((p) => { const k = p.editionId ?? p.src; byEdition.set(k, [...(byEdition.get(k) ?? []), p]); });
  const first = [...byEdition.values()].map((list) => list[1] ?? list[0]);
  const rest = allPhotos.filter((p) => !first.includes(p));
  return [...first, ...rest].slice(0, limit);
};

/** A Home muda sozinha: edição a caminho/acontecendo (programação, expositores, local) ou site institucional pós-evento. */
const Home = () => {
  const s = useSite();
  const e = s.edition;
  const photos = mixedPhotos(12);

  if (e) {
    return (
      <Layout>
        <Hero />
        <FoodRibbon />
        {e.schedule?.length ? <Schedule edition={e} moreHref="/programacao/" /> : null}
        {e.exhibitors?.length ? <Exhibitors edition={e} limit={6} moreHref="/expositores/" /> : null}
        <Location edition={e} />
        <About />
        <Sponsors />
        <ExhibitorsTeaser />
        <Gallery photos={photos} captions={false} intro="Um pouco do que rolou nas edições." />
        <Waitlist />
      </Layout>
    );
  }

  return (
    <Layout>
      <Hero />
      <FoodRibbon />
      <About />
      <Sponsors />
      <ExhibitorsTeaser />
      <Gallery photos={photos} captions={false} intro="Um pouco do que rolou nas edições." />
      <Waitlist />
    </Layout>
  );
};

export default Home;
