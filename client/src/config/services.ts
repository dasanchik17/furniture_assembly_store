import type { Service } from '../types/service';

export const services: Service[] = [
  {
    id: 'wardrobe',
    title: 'Шкафы и шкафы-купе',
    description: 'Распашные и раздвижные системы, полки и внутреннее наполнение.',
    image: '/images/wardrobe.webp',
    imageAlt: 'Светлый шкаф из дуба с раздвижными дверями',
  },
  {
    id: 'kitchen',
    title: 'Кухни и гарнитуры',
    description: 'Напольные и навесные модули, фасады и кухонные секции.',
    image: '/images/kitchen.webp',
    imageAlt: 'Современная кухня с белыми и дубовыми фасадами',
  },
  {
    id: 'bed',
    title: 'Кровати и тумбы',
    description: 'Каркасы кроватей и прикроватная мебель для вашей спальни.',
    image: '/images/bed.webp',
    imageAlt: 'Дубовая кровать и прикроватные тумбы в светлой спальне',
  },
  {
    id: 'table',
    title: 'Столы и стулья',
    description: 'Обеденные группы, письменные и рабочие столы.',
    image: '/images/table.webp',
    imageAlt: 'Дубовый обеденный стол и стулья в интерьере',
  },
  {
    id: 'hall',
    title: 'Прихожие и гардеробные',
    description: 'Системы хранения для одежды, обуви и повседневных вещей.',
    image: '/images/hall.webp',
    imageAlt: 'Гардеробная система с полками, ящиками и вешалками',
  },
  {
    id: 'dresser',
    title: 'Комоды и другая мебель',
    description: 'Ящики, стеллажи и другие предметы корпусной мебели.',
    image: '/images/dresser.webp',
    imageAlt: 'Дубовый комод с шестью ящиками в гостиной',
  },
];
