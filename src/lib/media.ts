// Mídia: basta colocar os arquivos em src/assets/media/ e eles aparecem sozinhos no site.
//   edicoes/<id-da-edicao>/1.webp, 2.webp…  -> fotos da edição (1 = capa)
//   gallery/qualquer-nome.webp               -> fotos extras da galeria geral
//   expositores/<nome-em-slug>.webp          -> foto no cartão do expositor (ex.: break-brasa.webp)
//   banners/<id-da-edicao>.webp              -> arte oficial (cartaz) da edição: capa do cartão e destaque
import { editions } from './editions';

const files = import.meta.glob('../assets/media/**/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

const entries = Object.entries(files).map(([k, url]) => ({ rel: k.replace('../assets/media/', ''), url })).sort((a, b) => a.rel.localeCompare(b.rel));
const byPrefix = (re: RegExp) => entries.find((e) => re.test(e.rel))?.url;

export const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const exhibitorImage = (name: string) => byPrefix(new RegExp(`^expositores/${slug(name)}\\.(webp|jpe?g|png|avif)$`));

/** Fotos de uma edição: src/assets/media/edicoes/<id>/ (em ordem alfabética; a primeira é a capa). */
export const editionGallery = (id: string) => entries.filter((e) => e.rel.startsWith(`edicoes/${id}/`)).map((e) => e.url);
/** Arte oficial (cartaz com a logo) da edição: src/assets/media/banners/<id>.webp */
export const bannerOf = (id: string) => byPrefix(new RegExp(`^banners/${id}\\.(webp|jpe?g|png|avif)$`));
/** Capa do cartão: o cartaz oficial; sem cartaz, a primeira foto. */
export const coverOf = (id: string) => bannerOf(id) ?? editionGallery(id)[0];

export interface Photo { src: string; editionId?: string }

/** Todas as fotos: das edições (mais recentes primeiro) + gallery/. */
export const allPhotos: Photo[] = [
  ...editions.flatMap((e) => editionGallery(e.id).map((src) => ({ src, editionId: e.id }))),
  ...entries.filter((e) => e.rel.startsWith('gallery/')).map((e) => ({ src: e.url })),
];

/** Fotos do topo da Home: as escolhidas abaixo (se existirem); senão as primeiras disponíveis. */
const HERO_PICKS = [
  'edicoes/2026-10-pampulha/1', // paella
  'edicoes/2026-04-pampulha/1', // massa na roda de queijo
  'edicoes/2026-11-lagoa-santa/1', // costela no fogo
  'edicoes/2026-05-pedro-leopoldo/1', // pizza
  'edicoes/2026-06-sete-lagoas/1', // acarajé
  'edicoes/2026-09-lagoa-santa/1', // doces
  'edicoes/2026-11-lagoa-santa/2', // torresmo e batatas
  'edicoes/2026-09-pampulha/1', // tacos
  'edicoes/2026-08-pampulha/1', // chopp
];
export const heroPhotos: string[] = (() => {
  const picked = HERO_PICKS.map((p) => byPrefix(new RegExp(`^${p}\\.`))).filter(Boolean) as string[];
  return (picked.length >= 3 ? picked : allPhotos.map((p) => p.src)).slice(0, 9);
})();
