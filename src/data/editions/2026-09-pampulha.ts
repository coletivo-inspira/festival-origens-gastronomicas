import { defineEdition } from '../types';

export default defineEdition({
  id: '2026-09-pampulha',
  number: 9,
  title: 'Já que Minas não tem mar',
  theme: 'Boteco',
  start: '2026-09-19T10:00:00-03:00',
  end: '2026-09-20T21:00:00-03:00',
  venue: { name: 'Aeroporto da Pampulha', city: 'Belo Horizonte', state: 'MG' },
  free: true,
  days: [
    { iso: '2026-09-19', hours: '10h às 22h' },
    { iso: '2026-09-20', hours: '10h às 20h' },
  ],
  amenities: ['Botecos renomados de BH e região', 'Chopp Läut gelado', 'Drinks e vinhos', 'Shows ao vivo', 'Espaço Kids', 'Ampla área coberta', 'Muitas mesas e cadeiras'],
  exhibitors: [
    { name: 'Cozinha da Gi', category: 'Culinária mineira', specialties: ['Estufa de boteco'] },
    { name: 'Simil Gastrô', category: 'Petiscos e porções', specialties: ['Porções', 'Paella mineira', 'Arroz de camarão'] },
    { name: 'Cozinha Mineira', category: 'Culinária mineira', specialties: ['Tropeiro', 'Galinhada', 'Arroz com costelinha'] },
    { name: 'Annaká Hamburgueria', category: 'Lanches e hambúrgueres', specialties: ['Hambúrguer artesanal'] },
    { name: 'Break Brasa', category: 'Carnes e churrasco', specialties: ['Parrilha e fogo de chão'] },
    { name: 'Tacomtudo', category: 'Cozinhas do mundo', specialties: ['Gastronomia mexicana'] },
    { name: 'Crepe Food BH', category: 'Lanches e hambúrgueres', specialties: ['Crepes artesanais'] },
    { name: 'Origem do Sabor', category: 'Pastéis e salgados', specialties: ['Entradinhas de boteco'] },
    { name: 'Olívias Gourmet', category: 'Petiscos e porções', specialties: ['Moelinha', 'Torresmo', 'Almôndega'] },
    { name: 'Cia do Angu', category: 'Pastéis e salgados', specialties: ['Pastel de angu'] },
    { name: 'Bocão Lanches', category: 'Lanches e hambúrgueres', specialties: ['Hambúrgueres', 'Nuggets', 'Fritas'] },
  ],
  summary: 'Edição "Comidas de Boteco" com botecos renomados de BH e região no Aeroporto da Pampulha, com shows ao vivo e entrada gratuita.',
  instagram: 'https://www.instagram.com/stories/highlights/18236468848318577/',
});
