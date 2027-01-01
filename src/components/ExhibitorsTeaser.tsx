import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { allExhibitors } from '../lib/editions';
import { cn } from '../lib/cn';
import { ui } from '../lib/ui';
import Section from './Section';

/** Quem já serviu no festival: os 10 principais (mais edições) e um atalho para a lista completa. */
const TOP = 10;
const ExhibitorsTeaser = () => {
  if (!allExhibitors.length) return null;
  const names = [...allExhibitors]
    .sort((a, b) => b.editions.length - a.editions.length || a.name.localeCompare(b.name, 'pt-BR'))
    .slice(0, TOP);
  const rest = allExhibitors.length - names.length;
  return (
    <Section id="quem-faz" kicker="Expositores" title="Quem já passou por aqui" tone="kraft"
      intro={`${allExhibitors.length} cozinhas, chefs e marcas de Minas, do Brasil e do mundo já serviram no Festival Origens.`}>
      <ul className="flex flex-wrap gap-2">
        {names.map((x) => (
          <li key={x.key} className="rounded-full bg-cream px-3.5 py-2 text-sm font-semibold text-ink ring-1 ring-ink/10">{x.name}</li>
        ))}
        {rest > 0 && <li className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink/60">e mais {rest}</li>}
      </ul>
      <div className="mt-8 md:text-left">
        <Link to="/expositores/" className={cn(ui.btnPrimary, 'w-full justify-center sm:w-auto')}>Ver expositores e pratos <ArrowRight size={17} /></Link>
      </div>
    </Section>
  );
};

export default ExhibitorsTeaser;
