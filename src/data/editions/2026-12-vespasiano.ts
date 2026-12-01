import { defineEdition } from '../types';

export default defineEdition({
  id: '2026-12-vespasiano',
  number: 12,
  title: 'Vila de Natal',
  start: '2026-12-18T17:00:00-03:00',
  end: '2026-12-20T20:00:00-03:00',
  venue: { name: 'Centro de Convenções Risoleta Neves', city: 'Vespasiano', state: 'MG' },
  free: true,
  stations: 30,
  days: [
    { iso: '2026-12-18', hours: '17h às 23h' },
    { iso: '2026-12-19', hours: '10h às 23h' },
    { iso: '2026-12-20', hours: '10h às 20h' },
  ],
  amenities: [
    'Chegada especial do Papai Noel e Casa do Papai Noel',
    'Decoração natalina e espaços instagramáveis',
    'Mais de 30 estações gastronômicas',
    'Feira de artesanato para comprar presentes de Natal',
    'Mini fazendinha',
    'Shows ao vivo',
    'Chopp Läut',
    'Bares de drinks e vinhos',
    'Espaço kids',
    'Espaço 100% coberto',
    'Estacionamento no local',
  ],
  summary: 'Três dias de Natal no Centro de Convenções Risoleta Neves: decoração temática, Papai Noel, mais de 30 estações gastronômicas, feira de artesanato e shows ao vivo, com entrada gratuita.',
  verify: true,
});
