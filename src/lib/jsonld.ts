import { contacts, site } from '../data/site';
import type { Edition } from '../data/types';
import { SITE_NAME } from '../seo';
import { buildFaq } from './faq';
import { editions, getSlots, type SiteState } from './editions';
import { bannerOf, coverOf } from './media';

/**
 * Dados estruturados (schema.org) por página, lidos pelo Google:
 * - Home: Organização + WebSite (+ Evento da edição a caminho, se houver).
 * - Cada edição: Evento (data, local, entrada gratuita, cartaz) + trilha de navegação.
 * - Dúvidas: FAQPage. Demais páginas: trilha de navegação.
 */
type Node = Record<string, unknown>;

const absUrl = (siteUrl: string, p: string) => (siteUrl ? `${siteUrl}${p}` : p);
const pageUrl = (siteUrl: string, path: string) => absUrl(siteUrl, path === '/' ? '/' : `${path}/`);

/** Imagem de compartilhamento da página: o cartaz oficial nas páginas de edição; senão a imagem padrão. */
export function routeImage(path: string): string {
  const m = path.match(/^\/edicoes\/([^/]+)$/);
  return (m && coverOf(m[1])) || '/og.jpg';
}

const organization = (siteUrl: string): Node => ({
  '@type': 'Organization',
  '@id': `${absUrl(siteUrl, '/')}#organizacao`,
  name: SITE_NAME,
  alternateName: ['Festival Origens', 'Festival Origens Gastronômicas BH'],
  description: site.tagline,
  ...(siteUrl ? { url: `${siteUrl}/`, logo: `${siteUrl}/logo.webp` } : {}),
  sameAs: [contacts.instagram, contacts.instagramBh, contacts.threads].filter(Boolean),
});

function eventNode(siteUrl: string, e: Edition, url: string): Node {
  const performers = Array.from(new Set(getSlots(e).filter((x) => x.kind === 'show' && x.title !== 'DJ' && !/papai noel/i.test(x.title)).map((x) => x.title)));
  const img = bannerOf(e.id) ?? coverOf(e.id);
  return {
    '@type': 'Event',
    name: `${SITE_NAME}: ${e.title}`,
    description: e.summary ?? `${SITE_NAME}: ${e.title}, em ${e.venue.city}/${e.venue.state}.`,
    startDate: e.start,
    endDate: e.end,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    url,
    image: [absUrl(siteUrl, img ?? '/og.jpg')],
    ...(e.free ? { isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL', availability: 'https://schema.org/InStock', url } } : {}),
    location: {
      '@type': 'Place',
      name: e.venue.name,
      address: { '@type': 'PostalAddress', ...(e.venue.address ? { streetAddress: e.venue.address } : {}), addressLocality: e.venue.city, addressRegion: e.venue.state, addressCountry: 'BR' },
    },
    ...(performers.length ? { performer: performers.map((name) => ({ '@type': 'PerformingGroup', name })) } : {}),
    organizer: { '@type': 'Organization', name: SITE_NAME, url: siteUrl ? `${siteUrl}/` : contacts.instagram },
  };
}

const crumbs = (siteUrl: string, items: [string, string][]): Node => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Início', '/'] as [string, string], ...items].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: pageUrl(siteUrl, p) })),
});

const NAMES: Record<string, string> = {
  '/edicoes': 'Edições', '/expositores': 'Expositores', '/duvidas': 'Dúvidas', '/programacao': 'Programação',
  '/avise-me': 'Quero ser avisado', '/seja-expositor': 'Seja expositor', '/privacidade': 'Privacidade',
};

export function routeJsonLd(siteUrl: string, s: SiteState, path: string): Node | null {
  const url = pageUrl(siteUrl, path);
  const graph: Node[] = [];

  if (path === '/') {
    graph.push(organization(siteUrl), { '@type': 'WebSite', name: SITE_NAME, alternateName: 'Festival Origens', inLanguage: 'pt-BR', ...(siteUrl ? { url: `${siteUrl}/` } : {}), publisher: { '@id': `${absUrl(siteUrl, '/')}#organizacao` } });
    if (s.edition) graph.push(eventNode(siteUrl, s.edition, url));
  } else if (path.startsWith('/edicoes/')) {
    const e = editions.find((x) => `/edicoes/${x.id}` === path);
    if (!e) return null;
    graph.push(eventNode(siteUrl, e, url), crumbs(siteUrl, [['Edições', '/edicoes'], [e.title, path]]));
  } else if (NAMES[path]) {
    graph.push(crumbs(siteUrl, [[NAMES[path], path]]));
    if (path === '/duvidas') {
      graph.push({ '@type': 'FAQPage', mainEntity: buildFaq(s).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
    }
  } else return null;

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Compatibilidade: dados da Home. */
export const buildJsonLd = (siteUrl: string, s: SiteState) => routeJsonLd(siteUrl, s, '/');
