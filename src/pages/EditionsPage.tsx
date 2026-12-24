import { useMemo, useState } from 'react';
import Layout from '../App';
import EditionCard from '../components/EditionCard';
import Section from '../components/Section';
import Waitlist from '../components/Waitlist';
import { cities, orderedEditions } from '../lib/editions';
import { cn } from '../lib/cn';
import { year } from '../lib/format';
import { useSite } from '../lib/phase';

const EditionsPage = () => {
  const { now, held } = useSite();
  const all = orderedEditions(now);
  const [city, setCity] = useState<string | null>(null);
  const list = city ? all.filter((e) => e.venue.city === city) : all;
  const years = useMemo(() => Array.from(new Set(list.map((e) => year(e.start)))), [list]);
  const count = (c: string) => all.filter((e) => e.venue.city === c).length;
  const chip = (active: boolean) => cn('h-10 shrink-0 rounded-full px-4 text-sm font-bold ring-1 transition', active ? 'bg-ink text-cream ring-ink' : 'bg-cream text-ink ring-ink/15 hover:ring-ink/40');

  return (
    <Layout>
      <Section as="h1" kicker="Histórico" title="Edições" className="pt-24 md:pt-32"
        intro={`${held} edições em ${cities.length} cidades de Minas. Toque numa edição para ver fotos, horários e o que teve.`}>
        <div role="group" aria-label="Filtrar por cidade" className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
          <button onClick={() => setCity(null)} aria-pressed={city === null} className={chip(city === null)}>Todas <span className="opacity-60">{all.length}</span></button>
          {cities.map((c) => (
            <button key={c} onClick={() => setCity(c)} aria-pressed={city === c} className={chip(city === c)}>{c} <span className="opacity-60">{count(c)}</span></button>
          ))}
        </div>
        {years.map((y) => (
          <div key={y} className="mb-10 last:mb-0">
            {years.length > 1 && <h2 className="mb-4 text-3xl">{y}</h2>}
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {list.filter((e) => year(e.start) === y).map((e) => <li key={e.id}><EditionCard edition={e} now={now} /></li>)}
            </ul>
          </div>
        ))}
      </Section>
      <Waitlist />
    </Layout>
  );
};

export default EditionsPage;
