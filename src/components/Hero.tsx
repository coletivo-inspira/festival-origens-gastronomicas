import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Clock, MapPin, Navigation } from 'lucide-react';
import type { Edition } from '../data/types';
import { cn } from '../lib/cn';
import { editions, getDays, mapsUrlFor, ordinal, todayIso } from '../lib/editions';
import { formatRange, year } from '../lib/format';
import { bannerOf } from '../lib/media';
import { trackEvent } from '../lib/analytics';
import { useSite } from '../lib/phase';
import { ui } from '../lib/ui';
import Logo from './Logo';
import LiveStatus from './LiveStatus';

/** Cartão com a edição do momento: a próxima, a que está acontecendo ou a última. */
const StatusCard = ({ e, mode, now }: { e: Edition; mode: 'before' | 'live' | 'archive'; now: number }) => {
  const days = getDays(e);
  const today = mode === 'live' ? todayIso(e, now) : undefined;
  const label = mode === 'before' ? 'Próxima edição' : mode === 'live' ? 'Acontecendo agora' : 'Última edição';
  return (
    <div className={cn(ui.card, 'relative mx-auto mt-6 max-w-md p-5 text-ink md:p-6')}>
      <p className={cn(ui.tag, 'absolute -top-3 left-5 shadow', mode === 'archive' ? 'bg-mustard text-ink' : 'bg-tomato text-cream')}>
        {mode === 'live' && <span className="live-dot mr-1 h-2 w-2 rounded-full bg-cream" />}{label}
      </p>
      <p className="text-xs font-bold uppercase tracking-wider text-leaf">{ordinal(e.number)}{e.theme ? ` · ${e.theme}` : ''}</p>
      <h2 className="mt-1 text-[clamp(1.9rem,7vw,2.6rem)] leading-[0.95]">{e.title.replace(/ — .*/, '')}</h2>
      <ul className="mt-3 space-y-1.5 text-[15px] text-ink/80">
        <li className="flex items-start gap-2"><CalendarDays size={17} className="mt-0.5 shrink-0 text-tomato" />{formatRange(e.start, e.end)} de {year(e.start)}{e.free ? ' · entrada gratuita' : ''}</li>
        <li className="flex items-start gap-2"><MapPin size={17} className="mt-0.5 shrink-0 text-tomato" />{e.venue.name}, {e.venue.city}/{e.venue.state}</li>
      </ul>

      {mode !== 'archive' && days.some((d) => d.hours) && (
        <ul className="mt-4 grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(days.length, 4)}, minmax(0, 1fr))` }}>
          {days.slice(0, 4).map((d) => (
            <li key={d.iso} className={cn('rounded-xl px-2 py-2 text-center ring-1', today === d.iso ? 'bg-mustard ring-mustard' : 'bg-paper ring-ink/10')}>
              <p className="font-display text-lg leading-none">{d.short} {d.date.slice(0, 2)}</p>
              <p className="mt-1 flex items-center justify-center gap-1 text-[11px] font-semibold text-ink/70"><Clock size={11} />{d.hours}</p>
            </li>
          ))}
        </ul>
      )}

      {mode !== 'archive' && <div className="mt-5"><LiveStatus edition={e} live={mode === 'live'} now={now} /></div>}

      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
        {mode === 'archive' ? (
          <>
            <Link to={`/edicoes/${e.id}/`} className={ui.btnPrimary}>Ver como foi <ArrowRight size={17} /></Link>
            <a href="/avise-me/" className={ui.btnOutline}>Quero saber da próxima</a>
          </>
        ) : (
          <>
            <a href={mapsUrlFor(e)} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('hero_local')} className={ui.btnPrimary}><Navigation size={17} /> Ir para o local</a>
            {e.schedule?.length
              ? <Link to="/programacao/" className={ui.btnOutline}>Programação</Link>
              : <a href="/avise-me/" className={ui.btnOutline}>Quero ser avisado</a>}
          </>
        )}
      </div>
      {mode === 'before' && !e.schedule?.length && <p className="mt-3 text-sm text-ink/60">Programação e expositores serão divulgados em breve.</p>}
    </div>
  );
};

/** "Mural" de cartazes oficiais: o da edição em destaque na frente, dois anteriores atrás. */
const PosterWall = ({ featured }: { featured: Edition }) => {
  const others = editions.filter((x) => x.id !== featured.id && bannerOf(x.id)).slice(0, 2);
  const main = bannerOf(featured.id);
  if (!main) return null;
  return (
    <div className="relative mx-auto w-[70%] max-w-[19rem] py-4 md:py-6">
      {others[1] && (
        <img src={bannerOf(others[1].id)} alt="" aria-hidden loading="lazy"
          className="absolute left-[-14%] top-[12%] w-[62%] -rotate-[9deg] rounded-xl opacity-80 shadow-2xl ring-1 ring-cream/10" />
      )}
      {others[0] && (
        <img src={bannerOf(others[0].id)} alt="" aria-hidden loading="lazy"
          className="absolute right-[-14%] top-[4%] w-[62%] rotate-[8deg] rounded-xl opacity-90 shadow-2xl ring-1 ring-cream/10" />
      )}
      <Link to={`/edicoes/${featured.id}/`} className="group relative block -rotate-1 transition duration-300 hover:rotate-0 hover:scale-[1.02]">
        <img src={main} alt={`Cartaz oficial: ${featured.title}`} fetchPriority="high"
          className="w-full rounded-2xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] ring-1 ring-cream/15" />
        <span className="absolute -bottom-3 right-4 rotate-2 rounded-full bg-mustard px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink shadow">Cartaz oficial · {ordinal(featured.number)}</span>
      </Link>
    </div>
  );
};

const Hero = () => {
  const { mode, edition, featured, now } = useSite();
  const e = mode === 'archive' ? featured : edition;

  return (
    <section id="inicio" className="relative overflow-hidden bg-night pt-16 text-cream">
      {/* brilho quente de brasa */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-tomato/25 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-mustard/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 pb-12 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center md:gap-12 md:px-8 md:pb-20 md:pt-12">
        {/* esquerda: logo em destaque + sobre o festival */}
        <div className="text-center md:text-left">
          <Logo priority className="mx-auto h-52 w-auto drop-shadow-[0_22px_36px_rgba(0,0,0,0.65)] md:mx-0 md:h-80" />
          {/* O nome do festival faz parte do título principal (h1): é o sinal mais forte para a busca pelo nome no Google. */}
          <h1 className="mt-6">
            <span className="block font-sans text-xs font-bold uppercase tracking-[0.18em] text-mustard md:text-sm">Festival Origens Gastronômicas</span>
            <span className="mt-2 block text-[clamp(2.2rem,8vw,3.6rem)] leading-[0.92]">Comida boa de <span className="text-mustard">todo canto</span>, num só lugar.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base text-cream/80 md:mx-0 md:text-lg">
            Sabores que contam histórias. Tradições que unem gerações. Gastronomia, música e diversão para a família inteira.
          </p>
        </div>

        {/* direita: cartaz da edição + quadro da edição */}
        {e && (
          <div>
            <PosterWall featured={e} />
            <StatusCard e={e} mode={mode} now={now} />
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
