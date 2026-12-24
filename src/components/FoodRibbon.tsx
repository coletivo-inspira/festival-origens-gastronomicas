import { allPhotos } from '../lib/media';
import { cn } from '../lib/cn';

const TILT = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-0'];
const SIZE = ['h-40 md:h-56', 'h-48 md:h-64', 'h-36 md:h-52', 'h-44 md:h-60'];

/** Uma faixa de fotos reais deslizando para a direita (decorativo; pausa com "reduzir movimento"). */
const FoodRibbon = () => {
  const photos = allPhotos.map((p) => p.src);
  if (photos.length < 6) return null;
  const rows = [photos];
  return (
    <section aria-label="Fotos das edições" className="overflow-hidden bg-night py-6 md:py-10">
      {rows.map((row, r) => (
        <div key={r} className={'ribbon-rev flex w-max'} aria-hidden>
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 items-center gap-3 pr-3 md:gap-5 md:pr-5">
              {row.map((src, i) => (
                <li key={src + k} className={cn('shrink-0', TILT[(i + r) % TILT.length])}>
                  <img src={src} alt="" decoding="async"
                    className={cn('w-auto rounded-xl object-cover shadow-[0_14px_30px_-12px_rgba(0,0,0,0.8)] ring-4 ring-cream', SIZE[(i + r * 2) % SIZE.length])} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </section>
  );
};

export default FoodRibbon;
