import { Link } from 'react-router-dom';
import { ArrowRight, Bell, Store, type LucideIcon } from 'lucide-react';
import { cn } from '../lib/cn';
import { useSite } from '../lib/phase';

/**
 * Fechamento das páginas: dois caminhos, cada um com sua página de cadastro.
 * Público (/avise-me) e expositor (/seja-expositor) ficam separados: dados e consentimentos diferentes (LGPD).
 */
const Card = ({ to, icon: Icon, title, text, cta, strong }: { to: string; icon: LucideIcon; title: string; text: string; cta: string; strong?: boolean }) => (
  <Link to={to} className={cn('group flex flex-col rounded-3xl p-6 text-left ring-1 transition hover:-translate-y-1 md:p-8',
    strong ? 'bg-tomato text-cream ring-tomato shadow-[0_14px_30px_-14px_rgba(194,59,35,0.7)]' : 'bg-cream text-ink ring-ink/10 shadow-[0_10px_24px_-16px_rgba(42,26,16,0.45)]')}>
    <span className={cn('flex h-12 w-12 items-center justify-center rounded-full', strong ? 'bg-cream/15 text-cream' : 'bg-mustard text-ink')}><Icon size={22} /></span>
    <span className="mt-5 block font-display text-[1.9rem] uppercase leading-[0.95] md:text-4xl">{title}</span>
    <span className={cn('mt-2 block text-[15px] leading-relaxed', strong ? 'text-cream/85' : 'text-ink/70')}>{text}</span>
    <span className={cn('mt-6 inline-flex items-center gap-2 text-[15px] font-bold', strong ? 'text-cream' : 'text-tomato')}>
      {cta} <ArrowRight size={18} className="transition group-hover:translate-x-1" />
    </span>
  </Link>
);

const Waitlist = () => {
  const { mode } = useSite();
  const archive = mode === 'archive';
  return (
    <section id="proxima" className="bg-kraft px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-tomato">{archive ? 'Próxima edição' : 'Fique por dentro'}</p>
          <h2 className="mt-3 text-[clamp(2.3rem,8vw,4rem)] leading-[0.95]">{archive ? 'Quer saber da próxima?' : 'Receba as novidades'}</h2>
        </div>
        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-5">
          <Card strong to="/avise-me/" icon={Bell} title="Quero ser avisado" text="Receba primeiro a data, o local, os expositores e as atrações da próxima edição." cta="Cadastrar meu contato" />
          <Card to="/seja-expositor/" icon={Store} title="Sou expositor ou marca" text="Quer levar sua cozinha ou sua marca para o festival? Fale com a organização." cta="Quero expor" />
        </div>
      </div>
    </section>
  );
};

export default Waitlist;
