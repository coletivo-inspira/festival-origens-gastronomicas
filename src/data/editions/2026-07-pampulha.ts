import { defineEdition } from '../types';

export default defineEdition({
  id: '2026-07-pampulha',
  number: 6,
  title: 'Frio & Fogo — Festival de Inverno',
  theme: 'Inverno',
  start: '2026-07-18T10:00:00-03:00',
  end: '2026-07-19T20:00:00-03:00',
  venue: { name: 'Aeroporto da Pampulha', city: 'Belo Horizonte', state: 'MG' },
  free: true,
  days: [
    { iso: '2026-07-18', hours: '10h às 22h' },
    { iso: '2026-07-19', hours: '10h às 20h' },
  ],
  amenities: ['Estações de vinhos, drinks e chopp', 'Comidas típicas de inverno', 'Música ao vivo durante todo o evento', 'Espaço Kids', 'Ampla estrutura com tendas, mesas e cadeiras'],
  exhibitors: [
    { name: 'Bocão Lanches', category: 'Lanches e hambúrgueres', specialties: ['Hot dog', 'Sanduíches', 'Nuggets'] },
    { name: 'Chef Madrid', category: 'Massas e pizzas', specialties: ['Pizzas italianas'] },
    { name: 'Acarajé do Kiel', category: 'Peixes e frutos do mar', specialties: ['Acarajé'] },
    { name: 'Deliciê & Cia', category: 'Petiscos e porções', specialties: ['Torresmo de rolo com mandioca'] },
    { name: 'B&L Sweet Roll', category: 'Doces e sorvetes', specialties: ['Sorvete na chapa'] },
    { name: 'Rita Alchaar Buffet', category: 'Massas e pizzas', specialties: ['Massa na roda de parmesão'] },
    { name: 'Che Cocina', category: 'Cozinhas do mundo', specialties: ['Empanadas argentinas'] },
    { name: 'Adega Wine', category: 'Bebidas', specialties: ['Vinhos e drinks'] },
    { name: 'Va Bene Massas', category: 'Massas e pizzas', specialties: ['Massas italianas no pote'] },
    { name: 'Renata Neves Confeitaria', category: 'Doces e sorvetes', specialties: ['Fondue de chocolate com frutas'] },
    { name: 'Crepe Food BH', category: 'Lanches e hambúrgueres', specialties: ['Crepes salgados e doces'] },
    { name: 'Simil Gastrô', category: 'Petiscos e porções', specialties: ['Paella mineira'] },
    { name: 'Break Brasa', category: 'Carnes e churrasco', specialties: ['Fogo de chão e carnes na parrilha'] },
  ],
  summary: 'O inverno mais saboroso de BH no Aeroporto da Pampulha: comidas típicas de inverno, vinhos, drinks, chopp e música ao vivo, com entrada gratuita.',
  instagram: 'https://www.instagram.com/stories/highlights/18103503995140479/',
});
