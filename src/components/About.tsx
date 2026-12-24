import { Beer, Music, Smile, UtensilsCrossed } from 'lucide-react';
import { aboutText, cities, maxStations } from '../lib/editions';
import { useSite } from '../lib/phase';
import { cn } from '../lib/cn';
import { ui } from '../lib/ui';
import Section from './Section';

const FEATURES = [
  { icon: UtensilsCrossed, title: 'Comida de todo canto', text: 'Churrasco, cozinha mineira, árabe, oriental, massas, doces e o que mais o tema da edição pedir.' },
  { icon: Music, title: 'Música ao vivo', text: 'Palco com bandas e artistas do começo ao fim, todos os dias de festival.' },
  { icon: Beer, title: 'Chopp, drinks e vinhos', text: 'Chopp gelado de cervejaria parceira, bares de drinks, vinhos e bebidas sem álcool.' },
  { icon: Smile, title: 'Para a família toda', text: 'Espaço kids, muitas mesas e cadeiras e área coberta na maioria das edições.' },
];

const COLORS = ['bg-tomato', 'bg-mustard', 'bg-leaf', 'bg-sky'];

const About = () => {
  const { held } = useSite();
  const stats = [
    { big: String(held), label: 'edições' },
    { big: String(cities.length), label: 'cidades' },
    ...(maxStations ? [{ big: `+${maxStations}`, label: 'estações (recorde)' }] : []),
  ];
  return (
    <Section id="sobre" kicker="O festival" title="Como é o festival" intro={aboutText(held)}>
      <dl className="mb-8 grid max-w-xl grid-cols-3 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-night px-3 py-4 text-center text-cream">
            <dt className="font-display text-[clamp(2rem,8vw,3.25rem)] leading-none text-mustard">{s.big}</dt>
            <dd className="mt-1.5 text-[11px] font-semibold uppercase tracking-wider text-cream/75">{s.label}</dd>
          </div>
        ))}
      </dl>
      <ul className="grid grid-cols-2 gap-2.5 md:gap-3 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className={cn(ui.card, 'p-4 md:p-5')}>
            <span className={cn('flex h-10 w-10 items-center justify-center rounded-full text-cream', COLORS[i], i === 1 && 'text-ink')}><Icon size={22} /></span>
            <h3 className="mt-3 text-xl leading-none md:text-2xl">{title}</h3>
            <p className="mt-2 text-sm leading-snug text-ink/75 md:text-[15px]">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default About;
