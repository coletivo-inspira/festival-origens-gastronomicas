import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/cn';
import { allExhibitors, editions } from '../lib/editions';
import { shortRange } from '../lib/format';
import { exhibitorImage } from '../lib/media';
import { ui } from '../lib/ui';
import Section from './Section';

const chip = (active: boolean) =>
  cn('h-10 shrink-0 rounded-full px-4 text-sm font-bold ring-1 transition', active ? 'bg-ink text-cream ring-ink' : 'bg-cream text-ink ring-ink/15 hover:ring-ink/40');

/** Todos os expositores que já passaram pelo festival, com filtro por categoria. */
const AllExhibitors = ({ first = true }: { first?: boolean }) => {
  const [cat, setCat] = useState<string | null>(null);
  const withExh = editions.filter((e) => e.exhibitors?.length);
  const categories = useMemo(() => Array.from(new Set(allExhibitors.map((x) => x.category))).sort((a, b) => a.localeCompare(b, 'pt-BR')), []);

  const list = allExhibitors
    .filter((x) => !cat || x.category === cat);

  return (
    <Section as={first ? 'h1' : 'h2'} id="todos-expositores" kicker="Expositores" title="Quem já passou pelo festival" tone={first ? 'paper' : 'kraft'} className={first ? 'pt-24 md:pt-32' : ''}
      intro={`${allExhibitors.length} cozinhas, chefs e marcas já serviram no Festival Origens em ${withExh.length} edições.`}>
      <div className="mb-8">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filtrar por categoria">
          <button onClick={() => setCat(null)} aria-pressed={!cat} className={chip(!cat)}>Todas as categorias</button>
          {categories.map((c) => <button key={c} onClick={() => setCat(c === cat ? null : c)} aria-pressed={c === cat} className={chip(c === cat)}>{c}</button>)}
        </div>
      </div>

      <p className="mb-4 text-sm font-semibold text-ink/60">{list.length} {list.length === 1 ? 'expositor' : 'expositores'}</p>
      {list.length === 0 ? <p className="text-ink/70">Nenhum expositor encontrado.</p> : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((x) => {
            const img = exhibitorImage(x.name);
            return (
              <li key={x.key} className={cn(ui.card, 'flex flex-col overflow-hidden')}>
                {img && <img src={img} alt={`Pratos de ${x.name}`} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className={cn(ui.tag, 'bg-leaf/10 text-leaf')}>{x.category}</p>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-tomato">{x.editions.length} {x.editions.length === 1 ? 'edição' : 'edições'}</p>
                  </div>
                  <h3 className="mt-3 text-[1.65rem] leading-[0.95]">{x.name}</h3>
                  {x.specialties.length > 0 && <p className="mt-2 text-[15px] leading-snug text-ink/75">{x.specialties.slice(0, 4).join(' · ')}</p>}
                  <div className="mt-auto flex flex-wrap gap-1 pt-4">
                    {x.editions.map((e) => (
                      <Link key={e.id} to={`/edicoes/${e.id}/`} title={e.title} className="rounded-full bg-paper px-2 py-0.5 text-[11px] font-bold text-ink/70 ring-1 ring-ink/10 hover:text-tomato">{e.number ? `${e.number}ª` : shortRange(e.start, e.end)}</Link>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
};

export default AllExhibitors;
