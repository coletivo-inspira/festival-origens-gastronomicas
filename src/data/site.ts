// Dados permanentes do festival (valem para qualquer edição).
// Número de edições e cidades são calculados sozinhos a partir de src/data/editions/.

export const site = {
  name: 'Festival Origens Gastronômicas',
  // Endereço oficial do site (sitemap, canonical, imagens de compartilhamento). A variável VITE_SITE_URL, se definida, tem prioridade.
  url: 'https://festivalorigensgastronomicas.inspira.dev.br',
  tagline: 'O maior e melhor festival gastronômico de Minas',
  // Frase de abertura do "Sobre". {cities} e {n} são preenchidos sozinhos.
  about:
    'O Festival Origens Gastronômicas nasceu em Belo Horizonte, em março de 2026, para reunir num só lugar cozinhas de todo canto: churrasco no fogo de chão, comida mineira, pratos do Brasil inteiro e do mundo, doces, chopp gelado e música ao vivo. Cada edição tem um tema (Brasilidades, Volta ao Mundo, Festa Junina, Frio & Fogo, Frutas do Mundo, Texas Country, Comidas de Boteco, Churrasco, Natal) e já são {n} edições em {cities}, quase sempre com entrada gratuita.',
};

export const contacts = {
  // Perfil principal (o de mais seguidores) e o perfil de BH.
  instagram: 'https://www.instagram.com/festivalorigensgastronomicas/',
  instagramHandle: '@festivalorigensgastronomicas',
  instagramBh: 'https://www.instagram.com/festivalorigensgastronomicasbh/',
  instagramBhHandle: '@festivalorigensgastronomicasbh',
  threads: 'https://www.threads.net/@festivalorigensgastronomicas',
  // ⚠️ A preencher pelo organizador. Enquanto `null`, o botão de WhatsApp fica oculto.
  whatsapp: null as string | null, // formato: '5531999999999'
  email: null as string | null,
};

// Perguntas que valem sempre (as específicas de cada edição ficam no arquivo da edição).
/** Perguntas gerais. group: 'sobre' (o festival), 'visita' (ir ao festival), 'contato' (novidades e expositores). */
export const generalFaq = [
  { group: 'sobre', q: 'O que é o Festival Origens Gastronômicas?', a: 'Uma feira gastronômica de Minas Gerais com dezenas de cozinhas, chopp, drinks, música ao vivo e espaço para a família. Cada edição tem um tema diferente, e já são {n} edições.' },
  { group: 'sobre', q: 'Onde as edições acontecem?', a: 'Já aconteceram em {cities}. O local de cada edição é divulgado aqui no site e no Instagram do festival.' },
  { group: 'visita', q: 'A entrada é paga?', a: 'Na maioria das edições a entrada é gratuita; o consumo nas cozinhas e bares é pago à parte. A página de cada edição informa.' },
  { group: 'visita', q: 'Preciso retirar ingresso?', a: 'Depende da edição. Em algumas é preciso retirar um ingresso gratuito antes, pelo link da bio do Instagram (foi assim na A Grande Celebração, pelo Sympla); em outras é só chegar (como na Vila de Natal). O Instagram do festival sempre avisa.' },
  { group: 'visita', q: 'Quais são as bandas e atrações?', a: 'A programação de shows é divulgada no Instagram do festival perto de cada edição e aparece aqui no site, na página da edição.' },
  { group: 'visita', q: 'Tem espaço para crianças?', a: 'Sim, a maioria das edições tem espaço kids, e algumas têm atrações extras, como a mini fazendinha da Vila de Natal. O que cada edição oferece aparece na página dela.' },
  { group: 'visita', q: 'Tem estacionamento?', a: 'Depende do local. Quando há estacionamento no local, isso é informado na página da edição e nos posts do Instagram.' },
  { group: 'contato', q: 'Como saber da próxima edição?', a: 'Cadastre-se na página "Quero ser avisado" ou siga o Instagram do festival. Data, local, expositores e atrações são anunciados por lá primeiro.' },
  { group: 'contato', q: 'Como ser expositor ou patrocinador?', a: 'Envie seu interesse pela página "Seja expositor"; a organização entra em contato.' },
] as const;
