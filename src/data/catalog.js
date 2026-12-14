export const BRAND = {
  name: 'Dolce Fiore',
  subtitle: 'Repostería',
  whatsappNumber: '584162339930',
  whatsappDisplay: '0416-2339930',
  instagram: '@dolcefiorereposteria',
  instagramUrl: 'https://www.instagram.com/dolcefiorereposteria/',
  address: 'Urbanización El Prado, Trujillo, Venezuela',
  city: 'Trujillo, Venezuela',
  defaultBcvRate: 52.5,
};

export const FLAVORS = [
  {
    id: 'mantequilla',
    name: 'Galletas de Mantequilla',
    shortName: 'Mantequilla',
    piecesPerPortion: 15,
    portionLabel: '15 galletas',
    priceUsd: 1.0,
    tagline: 'Figuritas doradas, suaves y con el sabor clásico de casa.',
    description:
      'Delicadas galletas artesanales en forma de corazones, flores y conchitas horneadas con auténtica mantequilla y un sutil aroma a vainilla.',
    tags: ['Mantequilla real', 'Figuritas surtidas', '15 unid. por porción'],
    image: './images/mantequilla.jpg',
    cutoutImage: './images/cutout-mantequilla.png',
    bgColor: '#F9EAD2',
    cardColor: '#FDF3E2',
    accentColor: '#C58A3E',
    inkColor: '#742540',
  },
  {
    id: 'duraznitos',
    name: 'Duraznitos',
    shortName: 'Duraznitos',
    piecesPerPortion: 5,
    portionLabel: '5 duraznitos',
    priceUsd: 1.0,
    tagline: 'Suaves bocaditos coloridos envueltos en azúcar brillante.',
    description:
      'Tradicionales duraznitos de repostería en tonos pastel (dorado, rosado y menta), con textura esponjosa y delicado rebozado de azúcar cristal.',
    tags: ['Colores pastel', 'Baño de azúcar', '5 unid. por porción'],
    image: './images/duraznitos.jpg',
    cutoutImage: './images/cutout-duraznitos.png',
    bgColor: '#F8DCD7',
    cardColor: '#FDECE9',
    accentColor: '#B85F71',
    inkColor: '#742540',
  },
  {
    id: 'naranjitas',
    name: 'Naranjitas',
    shortName: 'Naranjitas',
    piecesPerPortion: 5,
    portionLabel: '5 naranjitas',
    priceUsd: 1.0,
    tagline: 'Tiernas galletas alargadas de naranja con lluvia de chocolate.',
    description:
      'Masa suave y aromática con toque natural de naranja valencia, coronadas generosamente con lluvia de chocolate antes de hornear.',
    tags: ['Aroma a naranja', 'Lluvia de chocolate', '5 unid. por porción'],
    image: './images/naranjitas.jpg',
    cutoutImage: './images/cutout-naranjitas.png?v=real4',
    bgColor: '#FCE5C2',
    cardColor: '#FEF2DE',
    accentColor: '#D67C2B',
    inkColor: '#742540',
  },
  {
    id: 'chocos',
    name: 'Chocos',
    shortName: 'Chocos',
    piecesPerPortion: 6,
    portionLabel: '6 chocos',
    priceUsd: 2.0,
    tagline: 'Esponjosas galletas de cacao con alegre lluvia de colores.',
    description:
      'Nuestras galletas consentidas de cacao suave, horneadas con forma abombada y cubiertas con coloridas grageas crujientes.',
    tags: ['Cacao suave', 'Lluvia de colores', '6 unid. por porción'],
    image: './images/chocos.jpg',
    cutoutImage: './images/cutout-chocos.png',
    bgColor: '#EAD7D0',
    cardColor: '#F5E9E4',
    accentColor: '#742540',
    inkColor: '#4A1427',
  },
];

/**
 * Tamaños de caja diseñados para optimizar costos de empaque
 * (caja, blonda, papel encerado, cinta y sticker) y ofrecer
 * cajitas abundantes desde 20 hasta 120 galletas.
 */
export const BOX_SIZES = [
  {
    id: 'petite',
    name: 'Cajita Petite',
    portions: 4,
    cookieRange: '20 a 60 galletas',
    packagingUsd: 2.0,
    packagingNote: 'Cajita Dolce Fiore con asa y visor ($0.50/porción)',
    badge: null,
    description: 'Ideal para probar los 4 sabores en una cajita surtida para llevar.',
  },
  {
    id: 'dolce',
    name: 'Caja Clásica Dolce',
    portions: 6,
    cookieRange: '30 a 90 galletas',
    packagingUsd: 2.0,
    packagingNote: 'Caja panorámica Dolce Fiore con visor ($0.33/porción)',
    badge: 'Recomendada',
    description: 'Mejor relación cantidad-empaque: perfecta para compartir.',
  },
  {
    id: 'gran-fiore',
    name: 'Caja Gran Fiore',
    portions: 8,
    cookieRange: '40 a 120 galletas',
    packagingUsd: 2.0,
    packagingNote: 'Caja grande Dolce Fiore con visor ($0.25/porción)',
    badge: 'Más rendidora',
    description: 'Máxima abundancia para reuniones, fiestas o mesas dulces.',
  },
];

export const REVIEWS = [
  {
    id: 'r1',
    author: 'Mariana G.',
    quote:
      'Los duraznitos son súper suaves y los colores se ven preciosos. Pedí la Caja Dolce y nos duró un suspiro en la merienda.',
    tag: 'Caja Clásica Dolce',
  },
  {
    id: 'r2',
    author: 'Carlos & Sofía',
    quote:
      'Las de mantequilla se deshacen solas y las Naranjitas con lluvia de chocolate son adictivas. Qué práctico ver el total en $ y Bs. BCV.',
    tag: 'Caja Gran Fiore',
  },
  {
    id: 'r3',
    author: 'Valeria R.',
    quote:
      'Las Chocos con lluvia de colores fueron las favoritas de los niños. Todo llega súper cuidado y bien empacado.',
    tag: 'Cajita Petite',
  },
];

export function formatUsd(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

export function formatBs(amountUsd, bcvRate) {
  const bs = Number(amountUsd) * Number(bcvRate || BRAND.defaultBcvRate);
  return `Bs. ${bs.toLocaleString('es-VE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
