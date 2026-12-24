import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Edition } from '../data/types';
import { cn } from '../lib/cn';
import { currentSlot } from '../lib/editions';
import { dateLabel, weekday } from '../lib/format';
import { useSite } from '../lib/phase';
import { ui } from '../lib/ui';
import Section from './Section';

interface Props { edition: Edition; archive?: boolean; standalone?: boolean; moreHref?: string }

/** Programação do palco, por dia (seção escura, "noite de show"). */
const Schedule = ({ edition, archive = false, standalone = false, moreHref }: Props) => {
  const site = useSite();
  const live = site.mode === 'live' && site.edition?.id === edition.id;
  const current = live ? currentSlot(edition, site.now) : undefined;
  const days = edition.schedule ?? [];
  const [picked, setPicked] = useState<string | null>(null);
  const activeIso = picked ?? current?.iso ?? days[0]?.iso;
  const day = days.find((d) => d.iso === activeIso) ?? days[0];
  if (!day) return null;
  const name = edition.title.replace(/ — .*/, '');

  return (
    <Section id="programacao" as={standalone ? 'h1' : 'h2'} kicker={archive ? `Line-up · ${name}` : 'Palco'} title={archive ? 'Quem se apresentou' : 'Programação musical'} tone="night" className={standalone ? 'pt-24 md:pt-32' : ''}>
      <div role="tablist" aria-label="Dias do festival" className="sticky top-16 z-20 -mx-4 mb-6 flex gap-2 bg-night/95 px-4 py-3 backdrop-blur md:static md:mx-0 md:bg-transparent md:px-0 md:py-0">
        {days.map((d) => (
          <button key={d.iso} role="tab" aria-selected={d.iso === day.iso} onClick={() => setPicked(d.iso)}
            className={cn('h-12 flex-1 rounded-full px-4 font-display text-lg uppercase leading-none transition md:flex-none md:px-6', d.iso === day.iso ? 'bg-mustard text-ink' : 'text-cream ring-1 ring-cream/30 hover:ring-cream/70')}>
            {weekday(d.iso, true)} {dateLabel(d.iso).slice(0, 2)}
          </button>
        ))}
      </div>

      <ol className="space-y-2">
        {day.shows.map((s) => {
          const isNow = current && current.iso === day.iso && current.time === s.time;
          return (
            <li key={s.time + s.title} className={cn('flex items-center gap-4 rounded-2xl px-4 py-3.5', isNow ? 'bg-tomato' : s.headliner ? 'bg-cream/10 ring-1 ring-mustard/50' : 'bg-cream/[0.04]')}>
              <span className={cn('w-16 shrink-0 font-display text-2xl leading-none md:w-20 md:text-3xl', s.kind === 'show' ? 'text-mustard' : 'text-cream/45', isNow && 'text-cream')}>{s.time}</span>
              <div className="min-w-0">
                <p className={s.kind === 'show' ? 'font-display text-2xl leading-none md:text-3xl' : 'text-sm font-semibold uppercase tracking-widest text-cream/55'}>{s.title}</p>
                {isNow && <p className="mt-1 text-xs font-bold uppercase tracking-widest">No palco agora</p>}
                {s.headliner && !isNow && <p className="mt-1 text-[11px] font-bold uppercase tracking-widest text-mustard">Atração principal</p>}
              </div>
            </li>
          );
        })}
      </ol>
      {!archive && <p className="mt-4 text-xs text-cream/55">Horários divulgados pela organização; podem mudar. Acompanhe o Instagram do festival.</p>}
      {moreHref && !standalone && <Link to={moreHref} className={cn(ui.btnLight, 'mt-6 w-full md:w-auto')}>{archive ? 'Ver a edição completa' : 'Abrir programação completa'}</Link>}
    </Section>
  );
};

export default Schedule;
