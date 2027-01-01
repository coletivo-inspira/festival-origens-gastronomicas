import { Link } from 'react-router-dom';
import { ArrowRight, Award } from 'lucide-react';
import { sponsors, type Sponsor } from '../data/sponsors';
import { cn } from '../lib/cn';

const logos = import.meta.glob<string>('../assets/media/patrocinadores/*.{webp,png,svg,jpg}', { eager: true, import: 'default' });
const logoOf = (slug: string) => Object.entries(logos).find(([p]) => p.split('/').pop()!.replace(/\.\w+$/, '') === slug)?.[1];

const Mark = ({ s, big }: { s: Sponsor; big?: boolean }) => {
  const logo = logoOf(s.slug);
  return logo
    ? <img src={logo} alt={s.name} loading="lazy" className={cn('w-auto object-contain', big ? 'max-h-24 md:max-h-28' : 'max-h-14')} />
    : <span className={cn('font-display uppercase leading-none text-ink', big ? 'text-5xl md:text-6xl' : 'text-2xl')}>{s.name}</span>;
};

const Wrap = ({ s, className, children }: { s: Sponsor; className: string; children: React.ReactNode }) =>
  s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" className={className}>{children}</a> : <div className={className}>{children}</div>;

/** Patrocinadores em destaque na Home. Os dados ficam em data/sponsors.ts. */
const Sponsors = () => {
  if (!sponsors.length) return null;
  const main = sponsors.filter((s) => s.tier === 'patrocinador');
  const support = sponsors.filter((s) => s.tier === 'apoio');
  return (
    <section id="patrocinadores" className="bg-cream px-4 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-tomato"><Award size={14} strokeWidth={2.5} />Quem faz acontecer</p>
          <h2 className="mt-3 text-[clamp(2.2rem,8vw,3.6rem)] leading-[0.95]">Patrocinadores</h2>
        </div>

        {main.length > 0 && (
          <div className={cn('mx-auto mt-8 grid gap-4 md:mt-10', main.length > 1 ? 'max-w-4xl md:grid-cols-2' : 'max-w-2xl')}>
            {main.map((s) => (
              <Wrap key={s.slug} s={s} className="group flex flex-col items-center rounded-3xl bg-paper px-6 py-9 text-center ring-1 ring-ink/10 transition hover:-translate-y-0.5 hover:ring-mustard md:py-12">
                <span className="mb-5 rounded-full bg-mustard px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-ink">Patrocinador oficial</span>
                <Mark s={s} big />
                {s.description && <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink/70">{s.description}</p>}
              </Wrap>
            ))}
          </div>
        )}

        {support.length > 0 && (
          <>
            <p className="mt-10 text-center text-xs font-bold uppercase tracking-[0.18em] text-ink/55">Apoio</p>
            <ul className="mx-auto mt-4 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {support.map((s) => (
                <li key={s.slug}>
                  <Wrap s={s} className="flex h-24 items-center justify-center rounded-2xl bg-paper px-4 text-center ring-1 ring-ink/10 transition hover:ring-ink/30"><Mark s={s} /></Wrap>
                </li>
              ))}
            </ul>
          </>
        )}

        <p className="mt-8 text-center text-[15px] text-ink/70">
          Quer ver sua marca aqui?{' '}
          <Link to="/seja-expositor/" className="inline-flex items-center gap-1 font-bold text-tomato hover:underline">Seja patrocinador <ArrowRight size={16} /></Link>
        </p>
      </div>
    </section>
  );
};

export default Sponsors;
