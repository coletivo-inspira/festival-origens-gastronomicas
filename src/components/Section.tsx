import type { ReactNode } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { cn } from '../lib/cn';

type Tone = 'paper' | 'kraft' | 'night' | 'cream';

const tones: Record<Tone, string> = {
  paper: 'bg-paper text-ink',
  kraft: 'bg-kraft text-ink',
  night: 'bg-night text-cream',
  cream: 'bg-cream text-ink',
};

interface Props {
  id?: string;
  kicker?: string;
  title: string;
  intro?: ReactNode;
  action?: ReactNode; // ex.: link "Ver todas" ao lado do título
  children: ReactNode;
  tone?: Tone;
  className?: string;
  as?: 'h1' | 'h2';
}

const Section = ({ id, kicker, title, intro, action, children, tone = 'paper', className, as: H = 'h2' }: Props) => {
  const night = tone === 'night';
  return (
    <section id={id} className={cn('py-14 md:py-20', tones[tone], className)}>
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <header className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            {kicker && (
              <p className={cn('mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]', night ? 'text-mustard' : 'text-tomato')}>
                <UtensilsCrossed aria-hidden size={14} strokeWidth={2.5} />{kicker}
              </p>
            )}
            <H className="text-[clamp(2.2rem,8vw,4rem)] leading-[0.95]">{title}</H>
            {intro && <p className={cn('mt-3 max-w-2xl text-base leading-relaxed md:text-lg', night ? 'text-cream/75' : 'text-ink/75')}>{intro}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </header>
        {children}
      </div>
    </section>
  );
};

export default Section;
