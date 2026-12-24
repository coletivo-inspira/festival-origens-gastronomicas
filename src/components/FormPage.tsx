import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../lib/cn';
import { ui } from '../lib/ui';

interface Props {
  kicker: string;
  title: string;
  intro: string;
  perks: { icon: LucideIcon; text: string }[];
  children: ReactNode; // o formulário
  aside?: ReactNode; // atalho para a outra página de cadastro
}

/** Layout das páginas de cadastro (avise-me e seja expositor): texto e vantagens à esquerda, formulário à direita. No celular, empilha. */
const FormPage = ({ kicker, title, intro, perks, children, aside }: Props) => (
  <section className="bg-paper px-4 pb-16 pt-24 md:px-8 md:pb-24 md:pt-32">
    <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-12">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-tomato">{kicker}</p>
        <h1 className="mt-3 text-[clamp(2.4rem,9vw,4.2rem)] leading-[0.95]">{title}</h1>
        <p className="mt-4 text-base leading-relaxed text-ink/75 md:text-lg">{intro}</p>
        <ul className="mt-6 space-y-3">
          {perks.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3 text-[15px] font-semibold leading-snug text-ink">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mustard/90 text-ink"><Icon size={17} strokeWidth={2.4} /></span>
              <span className="pt-2">{text}</span>
            </li>
          ))}
        </ul>
        {aside && <div className="mt-8 hidden md:block">{aside}</div>}
      </div>
      <div className={cn(ui.card, 'self-start p-5 md:p-7')}>{children}</div>
      {aside && <div className="md:hidden">{aside}</div>}
    </div>
  </section>
);

export default FormPage;
