import { Link, useLocation } from 'react-router-dom';
import { Bell, CalendarDays, House, MapPin, Music, UtensilsCrossed } from 'lucide-react';
import { cn } from '../lib/cn';
import { bottomItems } from '../lib/nav';
import { useSite } from '../lib/phase';

const icons = { home: House, music: Music, food: UtensilsCrossed, map: MapPin, calendar: CalendarDays, bell: Bell } as const;

/** Atalhos fixos no celular. Mudam conforme o momento do festival (evento x pós-evento). */
const BottomNav = () => {
  const { pathname: raw } = useLocation();
  const pathname = raw.length > 1 ? raw.replace(/\/+$/, '') : raw; // /programacao/ (GitHub Pages) = /programacao
  const s = useSite();
  const items = bottomItems(s);
  return (
    <nav aria-label="Atalhos" className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map(({ label, to, icon }) => {
          const Icon = icons[icon];
          const target = to.length > 1 ? to.replace(/\/+$/, '') : to; // links terminam em / (padrão do GitHub Pages)
          const active = target === pathname || (target === '/edicoes' && pathname.startsWith('/edicoes'));
          const cls = cn('relative flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-bold', active ? 'text-tomato' : 'text-ink/65');
          const bar = active && <span aria-hidden className="absolute inset-x-6 top-0 h-[3px] rounded-b-full bg-tomato" />;
          return (
            <li key={label}>
              {to.includes('#')
                ? <a href={to} className={cls}>{bar}<Icon size={21} />{label}</a>
                : <Link to={to} className={cls} aria-current={active ? 'page' : undefined}>{bar}<Icon size={21} />{label}</Link>}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default BottomNav;
