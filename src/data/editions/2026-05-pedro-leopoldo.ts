import { defineEdition } from '../types';

export default defineEdition({
  id: '2026-05-pedro-leopoldo',
  number: 3,
  title: 'Brasilidades em Pedro Leopoldo',
  theme: 'Brasilidades',
  start: '2026-05-15T12:00:00-03:00',
  end: '2026-05-17T18:00:00-03:00',
  venue: { name: 'Praça da Estação', city: 'Pedro Leopoldo', state: 'MG' },
  days: [
    { iso: '2026-05-15' },
    { iso: '2026-05-16' },
    { iso: '2026-05-17' },
  ],
  amenities: ['Mais de 40 expositores', 'Chopp Krug Bier', 'Shows ao vivo durante todo o evento', 'Espaço Kids', 'Bares de drinks e vinhos'],
  exhibitors: [
    { name: 'Nossa Casa Vivi', category: 'Lanches e hambúrgueres', specialties: ['Pão com pernil', 'Pão com linguiça'] },
    { name: 'Cozinha Mineira', category: 'Culinária mineira', specialties: ['Tropeiro'] },
    { name: 'Rita Alchaar Buffet', category: 'Massas e pizzas', specialties: ['Massa na roda de queijo'] },
    { name: 'Origem do Sabor', category: 'Pastéis e salgados', specialties: ['Salgados'] },
    { name: 'Na Brasa', category: 'Carnes e churrasco', specialties: ['Sanduíche de pão de alho com churrasco'] },
    { name: 'Paraíso do Coco', category: 'Doces e sorvetes', specialties: ['Sorvete no coco'] },
    { name: 'Break Brasa', category: 'Carnes e churrasco', specialties: ['Carnes na parrilha'] },
    { name: 'Acarajé do Kiel', category: 'Peixes e frutos do mar', specialties: ['Acarajé'] },
    { name: 'B&L Sweet Roll', category: 'Doces e sorvetes', specialties: ['Sorvete na chapa'] },
  ],
  summary: 'Uma viagem gastronômica pelo Brasil na Praça da Estação, com mais de 40 expositores, shows ao vivo e espaço kids.',
  instagram: 'https://www.instagram.com/stories/highlights/17879806470455176/',
});
