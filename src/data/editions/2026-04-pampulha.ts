import { defineEdition } from '../types';

export default defineEdition({
  id: '2026-04-pampulha',
  number: 2,
  title: 'Volta ao Mundo',
  theme: 'Volta ao Mundo',
  start: '2026-04-18T12:00:00-03:00',
  end: '2026-04-19T18:00:00-03:00',
  venue: { name: 'Aeroporto da Pampulha', city: 'Belo Horizonte', state: 'MG' },
  days: [
    { iso: '2026-04-18', hours: '12h às 22h' },
    { iso: '2026-04-19', hours: '10h às 18h' },
  ],
  amenities: ['Pratos típicos de diversos países'],
  exhibitors: [
    { name: 'Rita Alchaar Buffet', category: 'Massas e pizzas', specialties: ['Itália: massa na roda de queijo'] },
    { name: 'Chef Madrid', category: 'Massas e pizzas', specialties: ['Itália: pizzas'] },
    { name: 'Korea Chicken', category: 'Cozinhas do mundo', specialties: ['Coreia: frango frito coreano'] },
    { name: 'Va Bene Massas', category: 'Massas e pizzas', specialties: ['Itália: massas'] },
    { name: 'Rayak', category: 'Cozinhas do mundo', specialties: ['Árabe: wraps e shawarma'] },
    { name: 'Break Brasa', category: 'Carnes e churrasco', specialties: ['Argentina: parrilla'] },
    { name: 'Crepe Food BH', category: 'Lanches e hambúrgueres', specialties: ['França: crepes'] },
    { name: 'Rota381 Alles Gut', category: 'Cozinhas do mundo', specialties: ['Alemanha'] },
    { name: 'Dussor Confeitaria', category: 'Doces e sorvetes', specialties: ['França: confeitaria'] },
    { name: 'Che Cocina', category: 'Cozinhas do mundo', specialties: ['Argentina: empanadas'] },
    { name: 'Chef Gizélia Cruz', category: 'Chefs convidados', specialties: ['China: yakisoba'] },
    { name: 'Tacomtudo', category: 'Cozinhas do mundo', specialties: ['México: tacos'] },
    { name: 'B&L Sweet Roll', category: 'Doces e sorvetes', specialties: ['Tailândia: sorvete na chapa'] },
    { name: 'Abbas Empório Árabe', category: 'Cozinhas do mundo', specialties: ['Líbano: esfihas'] },
  ],
  summary: 'Edição especial com pratos típicos de diversos países, em frente ao terminal de passageiros do Aeroporto da Pampulha.',
  instagram: 'https://www.instagram.com/stories/highlights/18096311837138327/',
});
