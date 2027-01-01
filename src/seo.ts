import { site } from './data/site';
import { allExhibitors, cities, editions, withSchedule, type SiteState } from './lib/editions';
import { formatRange, year } from './lib/format';

export const SITE_NAME = site.name;

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
}

export const notFoundMeta: RouteMeta = { path: '/404', title: `Página não encontrada | ${SITE_NAME}`, description: 'Página não encontrada.', noindex: true };

/** Títulos e descrições mudam conforme o momento (próxima edição x pós-evento) e geram uma página por edição. */
export function getRoutes(s: SiteState): RouteMeta[] {
  const e = s.edition;
  const sched = withSchedule(s);

  const home: RouteMeta = e
    ? {
        path: '/',
        title: `${SITE_NAME}: ${e.title.replace(/ — .*/, '')} em ${e.venue.city}`,
        description: `${SITE_NAME} apresenta ${e.title}: ${formatRange(e.start, e.end)} de ${year(e.start)} em ${e.venue.name}, ${e.venue.city}/${e.venue.state}.${e.free ? ' Entrada gratuita.' : ''}${e.stations ? ` Mais de ${e.stations} estações gastronômicas.` : ''}`,
      }
    : {
        // Título com até ~60 caracteres (o Google corta o resto) e descrição com até ~160.
        path: '/',
        title: `${SITE_NAME} | Festival gastronômico em BH`,
        description: `Festival gastronômico de BH e Minas: churrasco, comida mineira, pratos do mundo, chopp e música ao vivo, quase sempre com entrada gratuita. Já são ${s.held} edições.`,
      };

  const routes: RouteMeta[] = [
    home,
    { path: '/programacao', title: `${e ? 'Programação musical e horários' : 'Line-up da última edição'} | ${SITE_NAME}`, description: sched ? `Programação musical de ${sched.title}, em ${sched.venue.city}: ${formatRange(sched.start, sched.end)} de ${year(sched.start)}.` : 'A programação da próxima edição será divulgada em breve.' },
    { path: '/expositores', title: `Expositores | ${SITE_NAME}`, description: `${allExhibitors.length} cozinhas, chefs e marcas que já passaram pelo ${SITE_NAME}: churrasco, cozinha mineira, massas, cozinhas do mundo, doces e bebidas.` },
    { path: '/edicoes', title: `Edições do festival | ${SITE_NAME}`, description: `Histórico do ${SITE_NAME}: ${s.held} edições em ${cities.join(', ')}: fotos, datas, locais e o que teve em cada uma.` },
    { path: '/duvidas', title: `Dúvidas frequentes | ${SITE_NAME}`, description: `Respostas sobre o ${SITE_NAME}: entrada, horários, locais, próximas edições e como ser expositor.` },
    { path: '/avise-me', title: `Quero ser avisado da próxima edição | ${SITE_NAME}`, description: `Cadastre-se e receba primeiro as datas, o local, os expositores e as atrações da próxima edição do ${SITE_NAME}.` },
    { path: '/seja-expositor', title: `Seja expositor ou patrocinador | ${SITE_NAME}`, description: `Leve sua cozinha ou marca para o ${SITE_NAME}. Envie seu interesse para a organização.` },
    { path: '/privacidade', title: `Política de Privacidade | ${SITE_NAME}`, description: `Como o ${SITE_NAME} trata dados pessoais, em conformidade com a LGPD.` },
    { path: '/links', title: `Links | ${SITE_NAME}`, description: `Links rápidos do ${SITE_NAME}.`, noindex: true },
    ...editions.map((x) => ({
      path: `/edicoes/${x.id}`,
      title: `${x.number ? `${x.number}ª edição: ` : ''}${x.title} — ${x.venue.city}, ${formatRange(x.start, x.end)} de ${year(x.start)} | ${SITE_NAME}`,
      description: x.summary ?? `${x.title}: ${formatRange(x.start, x.end)} de ${year(x.start)} em ${x.venue.name}, ${x.venue.city}/${x.venue.state}.`,
    })),
  ];
  return routes;
}

export const findMeta = (pathname: string, s: SiteState): RouteMeta => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return getRoutes(s).find((r) => r.path === clean) ?? notFoundMeta;
};
