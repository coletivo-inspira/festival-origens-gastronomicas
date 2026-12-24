import Layout from '../App';
import AllExhibitors from '../components/AllExhibitors';
import Exhibitors from '../components/Exhibitors';
import Waitlist from '../components/Waitlist';
import { useSite } from '../lib/phase';

/** Expositores: os da próxima edição (quando já divulgados) e todos que já passaram pelo festival. */
const ExhibitorsPage = () => {
  const s = useSite();
  const next = s.edition?.exhibitors?.length ? s.edition : null;
  return (
    <Layout>
      {next && <Exhibitors edition={next} standalone />}
      <AllExhibitors first={!next} />
      <Waitlist />
    </Layout>
  );
};

export default ExhibitorsPage;
