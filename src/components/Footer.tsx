import { Link } from 'react-router-dom';
import { FaInstagram } from 'react-icons/fa';
import { contacts, site } from '../data/site';
import { analyticsConfigured } from '../lib/analytics';
import { openCookiePrefs } from '../lib/consent';
import Logo from './Logo';

const Footer = () => (
  <footer className="bg-night">
    <div className="border-t-4 border-tomato pb-10 pt-12 text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[1.3fr_1fr_1fr] md:px-8">
        <div className="flex items-center gap-4">
          <Logo small className="h-20 w-auto" />
          <p className="text-sm text-cream/75"><span className="font-display text-xl uppercase text-cream">{site.name}</span><br />{site.tagline}.</p>
        </div>
        <ul className="space-y-2.5 text-[15px] font-semibold">
          <li><Link to="/edicoes/" className="hover:text-mustard">Edições</Link></li>
          <li><Link to="/expositores/" className="hover:text-mustard">Expositores</Link></li>
          <li><Link to="/duvidas/" className="hover:text-mustard">Dúvidas</Link></li>
          <li><Link to="/avise-me/" className="hover:text-mustard">Quero ser avisado</Link></li>
          <li><Link to="/seja-expositor/" className="text-mustard hover:underline">Seja expositor ou patrocinador →</Link></li>
          <li><Link to="/privacidade/" className="text-sm font-normal text-cream/70 hover:text-mustard">Política de Privacidade</Link></li>
          {analyticsConfigured && <li><button onClick={openCookiePrefs} className="text-left text-sm font-normal text-cream/70 hover:text-mustard">Preferências de cookies</button></li>}
        </ul>
        <ul className="space-y-2.5 text-[15px] font-semibold">
          <li><a href={contacts.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-mustard"><FaInstagram size={18} /> {contacts.instagramHandle}</a></li>
          <li><a href={contacts.instagramBh} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-mustard"><FaInstagram size={18} /> {contacts.instagramBhHandle}</a></li>
          {contacts.email && <li><a href={`mailto:${contacts.email}`} className="hover:text-mustard">{contacts.email}</a></li>}
        </ul>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-4 text-xs text-cream/45 md:px-8">© {new Date().getFullYear()} {site.name}. Fotos: Instagram oficial do festival.</p>
    </div>
  </footer>
);

export default Footer;
