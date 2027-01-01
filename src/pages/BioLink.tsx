import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, Music, Navigation, UtensilsCrossed } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import Logo from '../components/Logo';
import Marquee from '../components/Marquee';
import { contacts, site } from '../data/site';
import { locationLine, mapsUrlFor, withExhibitors } from '../lib/editions';
import { formatRange } from '../lib/format';
import { useSite } from '../lib/phase';
import { cn } from '../lib/cn';
import { ui } from '../lib/ui';

const row = cn(ui.btnOutline, 'h-14 w-full bg-cream text-base');

const BioLink = () => {
  const s = useSite();
  const e = s.edition;
  return (
    <div className="min-h-screen bg-paper text-center text-ink">
      <div className="mx-auto max-w-md px-4 pb-10 pt-10">
        <Logo priority className="mx-auto w-44" />
        {e ? (
          <>
            <p className={cn(ui.tag, 'mt-4 bg-tomato text-cream')}>{s.mode === 'live' ? 'Acontecendo agora' : 'Próxima edição'}</p>
            <h1 className="mt-3 text-5xl leading-[0.9]">{e.title.replace(/ — .*/, '')}</h1>
            <p className="mt-3 text-ink/75">{formatRange(e.start, e.end)} · {e.venue.name}, {locationLine(e)}</p>
            {e.free && <p className={cn(ui.tag, 'mt-3 bg-mustard text-ink')}>Entrada gratuita</p>}
          </>
        ) : (
          <>
            <h1 className="mt-4 text-5xl leading-[0.9]">Festival <span className="text-tomato">Origens</span></h1>
            <p className="mt-3 text-ink/75">{site.tagline}</p>
          </>
        )}

        <div className="mt-8 space-y-2.5">
          {e && <a href={mapsUrlFor(e)} target="_blank" rel="noopener noreferrer" className={cn(ui.btnPrimary, 'h-14 w-full text-base')}><Navigation size={19} /> Ir para o local</a>}
          {e?.schedule?.length ? <Link to="/programacao/" className={row}><Music size={19} /> Programação</Link> : null}
          {withExhibitors(s) ? <Link to="/expositores/" className={row}><UtensilsCrossed size={19} /> Expositores</Link> : null}
          {e ? <a href="/#como-chegar" className={row}><MapPin size={19} /> Como chegar</a> : null}
          <Link to="/edicoes/" className={row}><CalendarDays size={19} /> Edições e fotos</Link>
          <a href="/avise-me/" className={row}>Quero ser avisado</a>
          <a href={contacts.instagram} target="_blank" rel="noopener noreferrer" className={row}><FaInstagram size={19} /> Instagram</a>
        </div>
      </div>
      <Marquee items={[site.name, `${s.held} edições`, 'Gastronomia', 'Música ao vivo']} />
    </div>
  );
};

export default BioLink;
