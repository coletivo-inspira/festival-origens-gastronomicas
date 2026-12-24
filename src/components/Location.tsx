import { useState } from 'react';
import { Check, Copy, MapPin, Navigation } from 'lucide-react';
import type { Edition } from '../data/types';
import { cn } from '../lib/cn';
import { mapsUrlFor, wazeUrlFor } from '../lib/editions';
import { trackEvent } from '../lib/analytics';
import { ui } from '../lib/ui';
import Section from './Section';

const Location = ({ edition }: { edition: Edition }) => {
  const [copied, setCopied] = useState(false);
  const hotel = edition.hotel;
  const copyCode = async () => {
    if (!hotel?.code) return;
    try { await navigator.clipboard.writeText(hotel.code); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* sem permissão de clipboard */ }
  };
  const parking = edition.amenities?.some((a) => /estacionamento/i.test(a));

  return (
    <Section id="como-chegar" kicker="Como chegar" title={hotel ? 'Local e hospedagem' : 'Como chegar'} tone="kraft">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className={cn(ui.card, 'p-6')}>
          <p className="flex items-start gap-2 font-display text-3xl leading-none md:text-4xl"><MapPin size={26} className="mt-0.5 shrink-0 text-tomato" />{edition.venue.name}</p>
          <p className="mt-3 text-ink/75">{edition.venue.address && <>{edition.venue.address}<br /></>}{edition.venue.city}/{edition.venue.state}</p>
          {parking && <p className="mt-2 text-sm font-bold text-leaf">Estacionamento no local.</p>}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:max-w-sm">
            <a href={mapsUrlFor(edition)} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('maps')} className={ui.btnPrimary}><Navigation size={17} /> Maps</a>
            <a href={wazeUrlFor(edition)} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('waze')} className={ui.btnOutline}>Waze</a>
          </div>
        </div>

        {hotel && (
          <div className="relative rounded-2xl border-2 border-dashed border-tomato/60 bg-cream p-6">
            <span aria-hidden className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-kraft" />
            <span aria-hidden className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-kraft" />
            <p className="text-xs font-bold uppercase tracking-widest text-tomato">Hotel oficial{hotel.discount ? ` · ${hotel.discount}` : ''}</p>
            <p className="mt-2 font-display text-3xl leading-none md:text-4xl">{hotel.name}</p>
            <p className="mt-2 text-sm text-ink/70">{hotel.note}</p>
            {hotel.code && (
              <>
                <button onClick={copyCode} aria-label={`Copiar código ${hotel.code}`} className="mt-5 flex h-12 w-full items-center justify-between rounded-full bg-night px-5 font-display text-xl tracking-widest text-mustard transition hover:bg-ink">
                  {hotel.code} {copied ? <Check size={20} /> : <Copy size={20} />}
                </button>
                <p aria-live="polite" className="mt-2 h-4 text-xs text-ink/60">{copied ? 'Código copiado!' : 'Toque para copiar o código'}</p>
              </>
            )}
            {hotel.url && <a href={hotel.url} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('hotel')} className={cn(ui.link, 'mt-1 inline-block text-sm')}>Reservar pelo hotel →</a>}
          </div>
        )}
      </div>
    </Section>
  );
};

export default Location;
