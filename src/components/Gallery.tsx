import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/cn';
import { findEdition } from '../lib/editions';
import type { Photo } from '../lib/media';
import Section from './Section';

interface Props { photos: Photo[]; title?: string; kicker?: string; intro?: string; captions?: boolean }

// Mosaico compacto: fotos grandes e pequenas encaixadas (padrão fixo, igual no HTML pré-gerado e no navegador).
// Desktop (4 colunas): encaixe exato de 12 fotos em 5 linhas. Celular (2 colunas): uma foto larga a cada 3.
const SPAN_LG = [
  'lg:col-span-2 lg:row-span-2', '', '', '', '',
  'lg:row-span-2', 'lg:col-span-2', 'lg:row-span-2', '', '',
  'lg:col-span-2', 'lg:col-span-2',
];
const spanFor = (i: number) => cn(i % 3 === 0 ? 'col-span-2 lg:col-span-1' : '', SPAN_LG[i % SPAN_LG.length]);
const ROT = [-1.5, 1, -1, 1.5, -0.5, 1, -1.5, 0.5, 1, -1, 0.5, -1];

/** Mural de fotos em mosaico; uma foto por vez ganha destaque (a cada 3,5 s) e o mouse/toque destaca a foto. */
const Gallery = ({ photos, title = 'Clima do festival', kicker = 'Fotos', intro, captions = true }: Props) => {
  const [auto, setAuto] = useState(0);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    if (photos.length < 2) return;
    const id = window.setInterval(() => setAuto((i) => (i + 1) % photos.length), 3500);
    return () => window.clearInterval(id);
  }, [photos.length]);

  if (!photos.length) return null;

  return (
    <Section id="galeria" kicker={kicker} title={title} tone="night" intro={intro}>
      <ul className="grid auto-rows-[10rem] grid-flow-dense grid-cols-2 gap-2.5 sm:auto-rows-[13rem] md:gap-3 lg:auto-rows-[12rem] lg:grid-cols-4">
        {photos.map((p, i) => {
          const e = p.editionId ? findEdition(p.editionId) : undefined;
          const active = hover === i || (hover === null && auto === i);
          const rot = ROT[i % ROT.length];
          const tile = (
            <div className={cn('h-full rounded-2xl bg-cream p-1.5 transition-all duration-700 ease-out md:p-2',
              active ? 'shadow-[0_28px_60px_rgba(0,0,0,0.6)]' : 'shadow-[0_8px_24px_rgba(0,0,0,0.35)]')}>
              <img src={p.src} alt={e ? `Festival Origens Gastronômicas: ${e.title}, ${e.venue.city}/${e.venue.state}` : `Festival Origens Gastronômicas, foto ${i + 1}`} loading="lazy" decoding="async"
                className="h-full w-full rounded-xl object-cover" />
            </div>
          );
          return (
            <li key={p.src}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
              onTouchStart={() => setHover(i)} onTouchEnd={() => window.setTimeout(() => setHover(null), 1500)}
              className={cn('relative transition-all duration-700 ease-out', spanFor(i), active ? 'z-20' : 'z-0')}
              style={{ transform: active ? `scale(1.05) rotate(${rot}deg)` : `rotate(${rot * 0.4}deg)` }}>
              {e && captions ? <Link to={`/edicoes/${e.id}/`} className="block h-full">{tile}</Link> : tile}
            </li>
          );
        })}
      </ul>
    </Section>
  );
};

export default Gallery;
