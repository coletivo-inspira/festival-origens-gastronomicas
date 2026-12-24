import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import type { Edition } from '../data/types';
import { cn } from '../lib/cn';
import { categoriesOf } from '../lib/editions';
import { exhibitorImage } from '../lib/media';
import { ui } from '../lib/ui';
import Section from './Section';

interface Props { edition: Edition; archive?: boolean; standalone?: boolean; limit?: number; moreHref?: string }

const Exhibitors = ({ edition, archive = false, standalone = false, limit, moreHref }: Props) => {
  const all = useMemo(() => edition.exhibitors ?? [], [edition]);
  const categories = useMemo(() => ['Todos', ...categoriesOf(all)], [all]);
  const [cat, setCat] = useState('Todos');
  const [q, setQ] = useState('');
  if (!all.length) return null;

  const list = all
    .filter((e) => cat === 'Todos' || e.category === cat)
    .filter((e) => (e.name + ' ' + e.specialties.join(' ')).toLowerCase().includes(q.trim().toLowerCase()));
  const shown = limit ? list.slice(0, limit) : list;
  const name = edition.title.replace(/ — .*/, '');

  const intro = archive
    ? `Expositores da edição ${name}${edition.stations ? ` (mais de ${edition.stations} estações gastronômicas)` : ''}.`
    : edition.stations ? `Mais de ${edition.stations} estações gastronômicas. Os demais expositores entram aqui conforme forem anunciados.` : undefined;

  return (
    <Section id="expositores" as={standalone ? 'h1' : 'h2'} kicker={archive ? `Expositores · ${name}` : 'Expositores'} title={archive ? 'Quem participou' : 'O que tem pra comer'} tone="paper" className={standalone ? 'pt-24 md:pt-32' : ''} intro={intro}>
      {standalone && (
        <div className="mb-8 space-y-3">
          <label className="relative block max-w-xl">
            <span className="sr-only">Buscar expositor ou prato</span>
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/45" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar expositor ou prato…" className="h-12 w-full rounded-full border border-ink/20 bg-white pl-11 pr-4 text-base text-ink placeholder:text-ink/45 focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/30" />
          </label>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filtrar por categoria">
            {categories.map((c) => (
              <button key={c} onClick={() => setCat(c)} aria-pressed={c === cat} className={cn('h-10 shrink-0 rounded-full px-4 text-sm font-bold ring-1 transition', c === cat ? 'bg-ink text-cream ring-ink' : 'bg-cream text-ink ring-ink/15 hover:ring-ink/40')}>{c}</button>
            ))}
          </div>
        </div>
      )}

      {shown.length === 0 ? (
        <p className="text-ink/70">Nenhum expositor encontrado.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((e) => (
            <li key={e.name} className={cn(ui.card, 'overflow-hidden')}>
              {exhibitorImage(e.name) && <img src={exhibitorImage(e.name)} alt={`Pratos de ${e.name}`} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />}
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className={cn(ui.tag, 'bg-leaf/10 text-leaf')}>{e.category}</p>
                  {(e.stands ?? 1) > 1 && <p className="text-[11px] font-bold uppercase tracking-wider text-tomato">{e.stands} estações</p>}
                </div>
                <h3 className="mt-3 text-[1.75rem] leading-[0.95]">{e.name}</h3>
                <p className="mt-2 text-[15px] leading-snug text-ink/75">{e.specialties.length ? e.specialties.join(' · ') : 'Cardápio em breve'}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {moreHref && !standalone && <Link to={moreHref} className={cn(ui.btnOutline, 'mt-8 w-full md:w-auto')}>Ver todos os expositores</Link>}
    </Section>
  );
};

export default Exhibitors;
