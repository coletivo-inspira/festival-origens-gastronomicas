import { Link, NavLink } from 'react-router-dom';
import { FaInstagram } from 'react-icons/fa';
import { contacts } from '../data/site';
import { cn } from '../lib/cn';
import { navItems } from '../lib/nav';
import { useSite } from '../lib/phase';
import Logo from './Logo';

const Navbar = () => {
  const s = useSite();
  const links = navItems(s);
  const linkCls = 'text-sm font-semibold text-ink/75 transition hover:text-tomato';

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8" aria-label="Principal">
        <Link to="/" aria-label="Festival Origens Gastronômicas — início" className="flex items-center gap-2">
          <Logo small priority className="h-11 w-auto" />
          <span className="hidden font-display text-lg uppercase leading-[0.9] sm:block">Festival<br /><span className="text-tomato">Origens</span></span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => l.to
            ? <NavLink key={l.name} to={l.to} className={({ isActive }) => cn(linkCls, isActive && 'text-tomato')}>{l.name}</NavLink>
            : <a key={l.name} href={l.href} className={linkCls}>{l.name}</a>)}
          <a href={contacts.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram do festival" className="text-ink/75 hover:text-tomato"><FaInstagram size={20} /></a>
          <Link to="/seja-expositor/" className="inline-flex h-10 items-center rounded-full bg-tomato px-4 text-sm font-bold text-cream transition hover:bg-ink">Seja expositor</Link>
        </div>
        <a href={contacts.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram do festival" className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-ink/15 md:hidden"><FaInstagram size={21} /></a>
      </nav>
    </header>
  );
};

export default Navbar;
