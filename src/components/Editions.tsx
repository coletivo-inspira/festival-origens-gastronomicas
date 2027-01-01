import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { cities, orderedEditions } from '../lib/editions';
import { useSite } from '../lib/phase';
import EditionCard from './EditionCard';
import Section from './Section';

const SPEED = 0.35; // px por quadro na rolagem automática

/** Faixa de edições (Home): rola sozinha devagar, pausa ao passar o mouse/tocar; setas deslizam suave. */
const Editions = () => {
  const { now, held } = useSite();
  const list = orderedEditions(now);
  const track = useRef<HTMLUListElement>(null);
  const paused = useRef(false);
  const anim = useRef<number | null>(null);

  // rolagem automática contínua; volta ao início ao chegar no fim
  useEffect(() => {
    let raf = 0;
    let pos = 0;
    const tick = () => {
      const el = track.current;
      if (el && !paused.current && anim.current === null) {
        const max = el.scrollWidth - el.clientWidth;
        pos = Math.abs(pos - el.scrollLeft) > 2 ? el.scrollLeft : pos; // respeita rolagem manual
        pos += SPEED;
        if (pos >= max) pos = 0;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // deslizamento suave das setas (animação própria, sem "teleporte")
  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const from = el.scrollLeft;
    const max = el.scrollWidth - el.clientWidth;
    let to = from + dir * el.clientWidth * 0.75;
    if (to > max + 5) to = 0;
    if (to < -5) to = max;
    to = Math.max(0, Math.min(max, to));
    const start = performance.now();
    const dur = 700;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      el.scrollLeft = from + (to - from) * ease;
      if (p < 1) anim.current = requestAnimationFrame(step);
      else anim.current = null;
    };
    if (anim.current) cancelAnimationFrame(anim.current);
    anim.current = requestAnimationFrame(step);
  };

  const pause = () => { paused.current = true; };
  const resume = () => { paused.current = false; };
  const arrow = 'absolute top-[38%] z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-cream shadow-lg transition hover:scale-105 hover:bg-tomato md:flex';

  return (
    <Section id="edicoes" kicker="Por onde passamos" title="Edições do festival" tone="kraft"
      intro={`${held} edições em ${cities.length} cidades, cada uma com um tema. Passe o mouse para pausar.`}
      action={<Link to="/edicoes/" className="hidden items-center gap-2 font-bold text-tomato hover:text-ink md:inline-flex">Ver todas <ArrowRight size={18} /></Link>}>
      <div className="relative" onMouseEnter={pause} onMouseLeave={resume}>
        <button type="button" onClick={() => move(-1)} aria-label="Edições anteriores" className={arrow + ' -left-4'}><ChevronLeft size={24} /></button>
        <button type="button" onClick={() => move(1)} aria-label="Mais edições" className={arrow + ' -right-4'}><ChevronRight size={24} /></button>
        <ul ref={track} onTouchStart={pause} onTouchEnd={() => setTimeout(resume, 2500)}
          className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-3 md:-mx-8 md:gap-4 md:px-8">
          {list.map((e) => (
            <li key={e.id} className="w-[62%] shrink-0 sm:w-[40%] md:w-[27%] lg:w-[22%]">
              <EditionCard edition={e} now={now} />
            </li>
          ))}
        </ul>
      </div>
      <Link to="/edicoes/" className="mt-5 inline-flex items-center gap-2 font-bold text-tomato md:hidden">Ver todas as edições <ArrowRight size={18} /></Link>
    </Section>
  );
};

export default Editions;
