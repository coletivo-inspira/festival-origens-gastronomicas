// Classes reutilizadas (botões, cartões, etiquetas) para manter o visual consistente.
const btn = 'inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-bold transition active:scale-[0.98]';
export const ui = {
  btnPrimary: `${btn} bg-tomato text-cream hover:bg-ink`,
  btnOutline: `${btn} border-2 border-ink text-ink hover:bg-ink hover:text-cream`,
  btnLight: `${btn} border-2 border-cream/70 text-cream hover:bg-cream hover:text-ink`,
  btnMustard: `${btn} bg-mustard text-ink hover:bg-cream`,
  card: 'rounded-2xl bg-cream ring-1 ring-ink/10 shadow-[0_12px_30px_-20px_rgba(42,26,16,0.45)]',
  tag: 'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider',
  link: 'font-bold text-tomato underline decoration-2 underline-offset-4 hover:text-ink',
};
