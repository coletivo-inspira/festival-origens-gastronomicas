import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock, MapPin, Navigation } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import Layout from '../App';
import Exhibitors from '../components/Exhibitors';
import Gallery from '../components/Gallery';
import Location from '../components/Location';
import Logo from '../components/Logo';
import Schedule from '../components/Schedule';
import Waitlist from '../components/Waitlist';
import type { Edition } from '../data/types';
import { cn } from '../lib/cn';
import { editionStatus, findEdition, getDays, mapsUrlFor, neighbors, ordinal } from '../lib/editions';
import { formatRange, shortRange, year } from '../lib/format';
import { bannerOf, coverOf, editionGallery } from '../lib/media';
import { useSite } from '../lib/phase';
import { editionStory } from '../lib/story';
import { ui } from '../lib/ui';
import NotFound from './NotFound';

const NeighborLink = ({ e, dir }: { e?: Edition; dir: 'prev' | 'next' }) => {
  if (!e) return <span />;
  const cover = coverOf(e.id);
  return (
    <Link to={`/edicoes/${e.id}/`} className={cn(ui.card, 'group flex items-center gap-3 p-3', dir === 'next' && 'flex-row-reverse text-right')}>
      {cover ? <img src={cover} alt="" loading="lazy" className="h-16 w-14 shrink-0 rounded-lg object-cover" /> : <span className="h-16 w-14 shrink-0 rounded-lg bg-kraft" />}
      <span className="min-w-0">
        <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-ink/55" style={{ justifyContent: dir === 'next' ? 'flex-end' : undefined }}>
          {dir === 'prev' ? <><ArrowLeft size={13} /> Anterior</> : <>Próxima <ArrowRight size={13} /></>}
        </span>
        <span className="mt-0.5 block truncate font-display text-xl uppercase leading-tight group-hover:text-tomato">{e.title.replace(/ — .*/, '')}</span>
        <span className="block text-xs text-ink/60">{shortRange(e.start, e.end)} · {e.venue.city}</span>
      </span>
    </Link>
  );
};

/** Página de uma edição (/edicoes/<id>): retrospectiva com fotos ou página da próxima edição. */
const EditionPage = () => {
  const { id = '' } = useParams();
  const { now } = useSite();
  const e = findEdition(id);
  if (!e) return <NotFound />;
  const status = editionStatus(e, now);
  const past = status === 'Encerrada';
  const photos = editionGallery(e.id);
  const banner = bannerOf(e.id);
  const days = getDays(e);
  const { prev, next } = neighbors(e);
  const statusCls = past ? 'bg-ink text-cream' : 'bg-tomato text-cream';

  return (
    <Layout>
      <section className="bg-paper pb-12 pt-20 md:pb-16 md:pt-28">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <Link to="/edicoes/" className="inline-flex items-center gap-1.5 text-sm font-bold text-ink/70 hover:text-tomato"><ArrowLeft size={16} /> Todas as edições</Link>
          <div className="mt-5 grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-start md:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={cn(ui.tag, statusCls)}>{status}</span>
                <span className={cn(ui.tag, 'bg-cream text-ink ring-1 ring-ink/15')}>{ordinal(e.number)}</span>
                {e.theme && <span className={cn(ui.tag, 'bg-leaf/10 text-leaf')}>{e.theme}</span>}
              </div>
              <h1 className="mt-4 text-[clamp(2.6rem,10vw,5.5rem)] leading-[0.9]">{e.title}</h1>
              <ul className="mt-5 space-y-2 text-[17px] text-ink/85">
                <li className="flex items-start gap-2.5"><CalendarDays size={20} className="mt-0.5 shrink-0 text-tomato" />{formatRange(e.start, e.end)} de {year(e.start)}</li>
                <li className="flex items-start gap-2.5"><MapPin size={20} className="mt-0.5 shrink-0 text-tomato" />{e.venue.name}, {e.venue.city}/{e.venue.state}</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {e.free && <span className={cn(ui.tag, 'bg-mustard text-ink')}>Entrada gratuita</span>}
                {e.stations ? <span className={cn(ui.tag, 'bg-cream text-ink ring-1 ring-ink/15')}>+{e.stations} estações</span> : null}
              </div>
              {e.summary && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">{e.summary}</p>}

              {days.some((d) => d.hours) && (
                <ul className="mt-6 grid max-w-lg gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(days.length, 4)}, minmax(0, 1fr))` }}>
                  {days.map((d) => (
                    <li key={d.iso} className="rounded-xl bg-cream px-2 py-2.5 text-center ring-1 ring-ink/10">
                      <p className="font-display text-xl leading-none">{d.short} {d.date.slice(0, 2)}</p>
                      <p className="mt-1 flex items-center justify-center gap-1 text-xs font-semibold text-ink/70"><Clock size={12} />{d.hours}</p>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                {!past && <a href={mapsUrlFor(e)} target="_blank" rel="noopener noreferrer" className={ui.btnPrimary}><Navigation size={17} /> Ir para o local</a>}
                {e.instagram && <a href={e.instagram} target="_blank" rel="noopener noreferrer" className={past ? ui.btnPrimary : ui.btnOutline}><FaInstagram size={18} /> {past ? 'Ver os stories da edição' : 'Ver no Instagram'}</a>}
                {past && <a href="/avise-me/" className={ui.btnOutline}>Avise-me da próxima</a>}
              </div>
            </div>

            <div className="relative order-first md:order-none">
              {banner
                ? <img src={banner} alt={`Cartaz oficial: ${e.title}`} fetchPriority="high" className="mx-auto w-[80%] -rotate-1 rounded-2xl shadow-[0_24px_50px_-24px_rgba(42,26,16,0.8)] md:w-full" />
                : photos[0]
                ? <img src={photos[0]} alt={`Foto da edição ${e.title}`} fetchPriority="high" className="aspect-[4/3] w-full rounded-3xl object-cover md:aspect-[4/5]" />
                : <div className="flex aspect-[4/3] items-center md:aspect-[4/5] justify-center rounded-3xl bg-night p-10"><Logo className="w-3/4" /></div>}
              <span className="absolute -bottom-3 left-4 -rotate-2 bg-mustard px-3 py-1.5 font-display text-2xl uppercase leading-none text-ink shadow">{shortRange(e.start, e.end)} {year(e.start)}</span>
            </div>
          </div>

          <div className="mt-12 max-w-3xl">
            <h2 className="text-3xl leading-none md:text-4xl">{past ? 'Como foi' : 'Como vai ser'} em {e.venue.city}</h2>
            {editionStory(e, past).map((p) => <p key={p.slice(0, 40)} className="mt-4 text-[17px] leading-relaxed text-ink/80">{p}</p>)}
          </div>

          {e.amenities?.length ? (
            <div className="mt-12">
              <h2 className="text-3xl leading-none md:text-4xl">{past ? 'O que teve' : 'O que vai ter'}</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {e.amenities.map((a) => (
                  <li key={a} className="flex items-start gap-2.5 rounded-xl bg-cream px-4 py-3 text-[15px] ring-1 ring-ink/10"><Check size={18} className="mt-0.5 shrink-0 text-leaf" strokeWidth={3} />{a}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {photos.length > (banner ? 0 : 1) && <Gallery photos={(banner ? photos : photos.slice(1)).map((src) => ({ src }))} title="Fotos da edição" kicker={e.title.replace(/ — .*/, '')} captions={false} />}
      {e.schedule?.length ? <Schedule edition={e} archive={past} /> : null}
      {e.exhibitors?.length ? <Exhibitors edition={e} archive={past} /> : null}
      {!past && <Location edition={e} />}

      <section className="bg-paper py-10">
        <div className="mx-auto grid max-w-6xl gap-3 px-4 sm:grid-cols-2 md:px-8">
          <NeighborLink e={prev} dir="prev" />
          <NeighborLink e={next} dir="next" />
        </div>
      </section>
      <Waitlist />
    </Layout>
  );
};

export default EditionPage;
