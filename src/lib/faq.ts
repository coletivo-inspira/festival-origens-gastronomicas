import { generalFaq } from '../data/site';
import { cities, getDays, type SiteState } from './editions';
import { formatRange, listPt, year } from './format';

export type FaqGroup = 'sobre' | 'visita' | 'contato';
export interface FaqItem { q: string; a: string; group: FaqGroup }

export const faqGroups: { id: FaqGroup; title: string }[] = [
  { id: 'visita', title: 'Indo ao festival' },
  { id: 'sobre', title: 'Sobre o festival' },
  { id: 'contato', title: 'Novidades e expositores' },
];

/** Perguntas do site conforme o momento: da edição atual/próxima (se houver) + gerais. */
export function buildFaq(s: SiteState): FaqItem[] {
  const out: FaqItem[] = [];
  const e = s.edition;
  if (e) {
    if (e.free) out.push({ group: 'visita', q: 'A entrada é paga?', a: 'Não. A entrada é gratuita. Consumo nas estações e bares é pago à parte.' });
    const days = getDays(e).filter((d) => d.hours);
    if (days.length) out.push({ group: 'visita', q: 'Quais os dias e horários?', a: days.map((d) => `${d.label} (${d.date}): ${d.hours}`).join(' · ') + '.' });
    out.push({ group: 'visita', q: 'Onde fica o festival?', a: [e.venue.name, e.venue.address, `${e.venue.city}/${e.venue.state}`].filter(Boolean).join(', ') + '.' });
    out.push(...(e.faq ?? []).map((x) => ({ ...x, group: 'visita' as const })));
    if (e.hotel?.code) out.push({ group: 'visita', q: 'Tem hospedagem com desconto?', a: `Sim. O ${e.hotel.name} é o hotel oficial. Use o código ${e.hotel.code}${e.hotel.discount ? ` e ganhe ${e.hotel.discount}` : ''}.` });
  } else if (s.featured) {
    const f = s.featured;
    out.push({ group: 'sobre', q: 'Quando e onde foi a última edição?', a: `${f.title}, em ${formatRange(f.start, f.end)} de ${year(f.start)}, no ${f.venue.name} (${f.venue.city}/${f.venue.state}).` });
  }
  const where = listPt(cities);
  out.push(...generalFaq
    .filter((g) => !(e?.free && g.q.startsWith('A entrada')))
    .map((g) => ({ group: g.group, q: g.q, a: g.a.replace('{n}', String(s.held)).replace('{cities}', where) })));
  return out;
}
