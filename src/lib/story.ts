import type { Edition } from '../data/types';
import { site } from '../data/site';
import { getSlots } from './editions';
import { formatRange, listPt, year } from './format';

/**
 * Texto corrido de cada edição, montado a partir dos dados cadastrados (data, local, tema, expositores, shows e estrutura).
 * Serve para quem visita e para o Google: cada página de edição ganha um texto próprio, com a cidade e os nomes.
 * Nada é inventado: se um dado não existir, a frase correspondente não aparece.
 */
export function editionStory(e: Edition, past: boolean): string[] {
  const out: string[] = [];
  const when = `${formatRange(e.start, e.end)} de ${year(e.start)}`;
  const nth = e.number ? `a ${e.number}ª edição do ${site.name}` : `uma edição do ${site.name}`;
  const name = e.title.replace(/ — .*/, '');

  out.push(
    `${name} ${past ? 'foi' : 'é'} ${nth}, ${past ? 'realizada em' : 'marcada para'} ${when}. ` +
      `O local ${past ? 'foi' : 'é'} ${e.venue.name}, em ${e.venue.city}/${e.venue.state}${e.free ? ', com entrada gratuita' : ''}.` +
      `${e.theme ? ` Tema da edição: ${e.theme}.` : ''}` +
      `${e.stations ? ` ${past ? 'Foram' : 'Serão'} mais de ${e.stations} estações gastronômicas.` : ''}`,
  );

  const ex = e.exhibitors ?? [];
  if (ex.length) {
    const cats = Array.from(new Set(ex.map((x) => x.category.toLowerCase())));
    const names = ex.slice(0, 6).map((x) => x.name);
    const dishes = Array.from(new Set(ex.flatMap((x) => x.specialties.slice(0, 1)))).slice(0, 5).map((d) => d.toLowerCase());
    out.push(
      `${past ? 'Teve' : 'Tem'} ${listPt(cats.slice(0, 6))}. ` +
        `Entre os expositores, ${listPt(names)}${ex.length > names.length ? ', entre outros' : ''}.` +
        `${dishes.length ? ` No cardápio, ${listPt(dishes)}.` : ''}`,
    );
  }

  const shows = Array.from(new Set(getSlots(e).filter((s) => s.kind === 'show' && s.title !== 'DJ' && !/papai noel/i.test(s.title)).map((s) => s.title)));
  const extras = (e.amenities ?? []).filter((a) => !/esta[çc][õo]es|expositores/i.test(a)).slice(0, 4).map((a) => a.charAt(0).toLowerCase() + a.slice(1));
  if (shows.length || extras.length) {
    out.push(
      `${shows.length ? `No palco, ${listPt(shows)}. ` : ''}` +
        `${extras.length ? `A estrutura ${past ? 'teve' : 'tem'} ${listPt(extras)}.` : ''}`.trim(),
    );
  }
  return out.filter(Boolean);
}
