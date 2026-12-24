import { defineEdition } from '../types';

export default defineEdition({
  id: '2026-06-sete-lagoas',
  number: 4,
  title: 'Festa Junina',
  theme: 'Festa Junina',
  start: '2026-06-05T17:00:00-03:00',
  end: '2026-06-07T20:00:00-03:00',
  venue: { name: 'Shopping Sete Lagoas (estacionamento)', city: 'Sete Lagoas', state: 'MG' },
  days: [
    { iso: '2026-06-05', hours: '17h às 23h' },
    { iso: '2026-06-06', hours: '11h às 23h' },
    { iso: '2026-06-07', hours: '11h às 20h' },
  ],
  amenities: ['Comidas típicas e doces juninos', 'Bar de drinks e vinhos', 'Chopp Krug Bier', 'Touro mecânico e brincadeiras juninas', 'Música ao vivo', 'Espaço para toda a família'],
  exhibitors: [
    { name: 'Churros do Kiel', category: 'Doces e sorvetes', specialties: ['Churros artesanais'] },
    { name: 'Bocão Lanches', category: 'Lanches e hambúrgueres', specialties: ['Hot dog 30 cm', 'Hambúrguer', 'Nuggets'] },
    { name: 'Pastel Cabuloso', category: 'Pastéis e salgados', specialties: ['Pastéis'] },
    { name: 'Família Simão', category: 'Culinária mineira', specialties: ['Tropeiro', 'Galinhada', 'Caldos'] },
    { name: 'B&L Sweet Roll', category: 'Doces e sorvetes', specialties: ['Sabores juninos: paçoca, milho, cocada'] },
    { name: 'Acarajé do Kiel', category: 'Peixes e frutos do mar', specialties: ['Acarajé'] },
    { name: 'Churrascos na Chapa', category: 'Carnes e churrasco', specialties: ['Espetos'] },
    { name: 'Olívias Gourmet', category: 'Petiscos e porções', specialties: ['Produtos de milho'] },
    { name: 'Rita Alchaar Buffet', category: 'Massas e pizzas', specialties: ['Caldos'] },
    { name: 'Renata Neves Confeitaria', category: 'Doces e sorvetes', specialties: ['Festival de fatias'] },
  ],
  summary: 'Festa junina gastronômica no estacionamento do Shopping Sete Lagoas, com um pedacinho da Volta ao Mundo, música ao vivo e diversão para a família.',
  instagram: 'https://www.instagram.com/stories/highlights/17914825386396465/',
});
