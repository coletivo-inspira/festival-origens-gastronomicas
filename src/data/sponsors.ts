/**
 * Patrocinadores e apoiadores exibidos na Home.
 * - tier 'patrocinador' aparece em destaque (cartão grande); 'apoio' aparece em cartões menores.
 * - Logo (opcional): salve em src/assets/media/patrocinadores/<slug>.webp (ou .png/.svg). Sem logo, o nome aparece escrito.
 * - Lista vazia = a seção some do site.
 */
export interface Sponsor {
  slug: string;
  name: string;
  tier: 'patrocinador' | 'apoio';
  description?: string;
  url?: string; // site ou Instagram
}

export const sponsors: Sponsor[] = [
  // ⚠️ CONFIRMAR com a organização antes de publicar.
  { slug: 'laut', name: 'Chopp Läut', tier: 'patrocinador', description: 'Chopp oficial do festival.' },
];
