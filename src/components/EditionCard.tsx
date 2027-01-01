import { Link } from 'react-router-dom';
import type { Edition } from '../data/types';
import { cn } from '../lib/cn';
import { editionStatus } from '../lib/editions';
import { shortRange, year } from '../lib/format';
import { Camera, MapPin as Pin } from 'lucide-react';
import { coverOf, editionGallery } from '../lib/media';
import { ui } from '../lib/ui';
import Logo from './Logo';

interface Props { edition: Edition; now: number; className?: string }

/** Cartão de edição: foto real de capa, nº, data em etiqueta, tema e cidade. */
const EditionCard = ({ edition: e, now, className }: Props) => {
  const cover = coverOf(e.id);
  const count = editionGallery(e.id).length;
  const status = editionStatus(e, now);
  return (
    <Link to={`/edicoes/${e.id}/`} className={cn(ui.card, 'group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-22px_rgba(42,26,16,0.6)]', className)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-night">
        {cover
          ? <img src={cover} alt={`Foto da edição ${e.title}`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
          : <div className="flex h-full items-center justify-center p-8"><Logo small className="w-3/4" /></div>}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
        {e.number && <span className="absolute left-2.5 top-2.5 rounded-full bg-cream px-2.5 py-1 text-xs font-bold text-ink shadow">{e.number}ª</span>}
        {status !== 'Encerrada' && <span className="absolute right-2.5 top-2.5 rounded-full bg-tomato px-2.5 py-1 text-xs font-bold text-cream shadow">{status === 'Em breve' ? 'Próxima' : 'Agora'}</span>}
        <span className="absolute bottom-3 left-3 -rotate-2 bg-mustard px-2.5 py-1 font-display text-lg uppercase leading-none text-ink shadow">{shortRange(e.start, e.end)} <span className="text-ink/60">{String(year(e.start)).slice(2)}</span></span>
      </div>
      <div className="flex flex-1 flex-col p-3.5 md:p-4">
        {e.theme && <p className="text-[11px] font-bold uppercase tracking-wider text-leaf">{e.theme}</p>}
        <h3 className="mt-1 text-[1.35rem] leading-[0.98] md:text-2xl">{e.title.replace(/ — .*/, '')}</h3>
        <p className="mt-auto flex items-center justify-between gap-2 pt-2 text-sm text-ink/70">
          <span className="flex items-center gap-1.5"><Pin size={14} className="shrink-0 text-tomato" />{e.venue.city}</span>
          {count > 1 && <span className="flex items-center gap-1 text-xs font-semibold"><Camera size={13} />{count}</span>}
        </p>
      </div>
    </Link>
  );
};

export default EditionCard;
