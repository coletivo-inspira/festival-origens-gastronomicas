import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '../lib/cn';
import { buildFaq, faqGroups } from '../lib/faq';
import { useSite } from '../lib/phase';

/** Perguntas frequentes agrupadas por assunto, em acordeão (uma aberta por vez). */
const Faq = () => {
  const { mode, edition, featured, past, held } = useSite();
  const items = useMemo(() => buildFaq({ mode, edition, featured, past, held }), [mode, edition, featured, past, held]);
  const [open, setOpen] = useState<string | null>(items[0]?.q ?? null);

  return (
    <div className="space-y-10">
      {faqGroups.map((g) => {
        const list = items.filter((x) => x.group === g.id);
        if (!list.length) return null;
        return (
          <div key={g.id}>
            <h2 className="mb-3 flex items-center gap-3 text-2xl leading-none md:text-[1.75rem]">
              {g.title}
              <span className="h-px flex-1 bg-ink/15" aria-hidden />
            </h2>
            <div className="space-y-2.5">
              {list.map((item) => {
                const isOpen = open === item.q;
                return (
                  <div key={item.q} className={cn('rounded-2xl bg-cream ring-1 transition', isOpen ? 'shadow-[0_10px_24px_-18px_rgba(42,26,16,0.5)] ring-tomato/30' : 'ring-ink/10 hover:ring-ink/25')}>
                    {/* h3 com estilo próprio: o padrão do site usa a fonte de título, ruim de ler em perguntas longas */}
                    <h3 style={{ fontFamily: 'var(--font-sans)', textTransform: 'none', letterSpacing: 0 }}>
                      <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : item.q)}
                        className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-[16px] font-bold leading-snug text-ink md:text-[17px]">
                        {item.q}
                        <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition', isOpen ? 'rotate-45 bg-tomato text-cream' : 'bg-paper text-tomato')}>
                          <Plus size={18} strokeWidth={2.6} />
                        </span>
                      </button>
                    </h3>
                    <div className={cn('grid transition-all duration-300', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                      <div className="overflow-hidden"><p className="px-5 pb-5 text-[15px] leading-relaxed text-ink/80 md:text-base">{item.a}</p></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Faq;
