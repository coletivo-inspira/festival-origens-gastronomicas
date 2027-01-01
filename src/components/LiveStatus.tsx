import { Link } from 'react-router-dom';
import type { Edition } from '../data/types';
import { currentSlot } from '../lib/editions';
import { useMounted } from '../lib/phase';
import Countdown from './Countdown';

interface Props { edition: Edition; live: boolean; now: number }

/** Antes do início: contagem regressiva. Durante: o que está rolando no palco. */
const LiveStatus = ({ edition, live, now }: Props) => {
  if (!useMounted()) return <div className="h-[4.5rem]" aria-hidden />;

  if (!live) {
    return (
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-ink/60">Faltam</p>
        <Countdown to={edition.start} />
      </div>
    );
  }

  const current = currentSlot(edition, now);
  if (!current) return <p className="rounded-xl bg-paper p-3 font-semibold">O festival está aberto. Aproveite!</p>;
  return (
    <Link to="/programacao/" className="block rounded-xl bg-night p-4 text-cream transition hover:bg-ink">
      <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-mustard"><span className="live-dot h-2 w-2 rounded-full bg-tomato" /> No palco agora · desde {current.time}</p>
      <p className="mt-1 font-display text-3xl leading-none">{current.title}</p>
      <p className="mt-2 text-sm font-semibold text-cream/80">Ver a programação do dia →</p>
    </Link>
  );
};

export default LiveStatus;
