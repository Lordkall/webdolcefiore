export const BRAND = {
  name: 'Dolce Fiore',
  subtitle: 'Repostería',
  whatsappNumber: '584165100646',
  whatsappDisplay: '0416-5100646',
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
    available: true,
    piecesPerPortion: 15,
    portionLabel: 'Bolsita de 15 galletas',
    shortUnit: '15 galletas',
    priceUsd: 1.0,
    tagline: 'Figuritas doradas, suaves y con el sabor clásico de casa.',
    description:
      'Delicadas galletas artesanales en forma de corazones, flores y conchitas horneadas con auténtica mantequilla, presentadas en bolsita individual con lazo.',
    tags: ['Mantequilla real', 'Bolsita individual', '15 unid. · $1.00'],
    image: './images/mantequilla.jpg',
    bagImage: './images/bolsita-mantequilla.jpg',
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
    available: true,
    piecesPerPortion: 5,
    portionLabel: 'Bolsita de 5 duraznitos',
    shortUnit: '5 duraznitos',
    priceUsd: 1.0,
    tagline: 'Galletas a base de leche, suaves y envueltas en azúcar brillante.',
    description:
      'Tradicionales duraznitos a base de leche en colores pasteles, con textura esponjosa y rebozado de azúcar cristal en bolsita individual con cinta.',
    tags: ['A base de leche', 'Bolsita individual', '5 unid. · $1.00'],
    image: './images/duraznitos.jpg',
    bagImage: './images/bolsita-duraznitos.jpg?v=clean2',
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
    available: true,
    piecesPerPortion: 5,
    portionLabel: 'Bolsita de 5 naranjitas',
    shortUnit: '5 naranjitas',
    priceUsd: 1.0,
    tagline: 'Tiernas galletas alargadas de naranja con lluvia de chocolate.',
    description:
      'Masa suave y aromática con toque natural de naranja valencia, coronadas generosamente con lluvia de chocolate en bolsita individual con cinta.',
    tags: ['Aroma a naranja', 'Lluvia de chocolate', '5 unid. · $1.00'],
    image: './images/naranjitas.jpg',
    bagImage: './images/bolsita-naranjitas.jpg',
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
    available: false,
    piecesPerPortion: 6,
    portionLabel: 'Próximamente',
    shortUnit: 'Próximamente',
    priceUsd: 2.0,
    tagline: 'Esponjosas galletas de cacao con alegre lluvia de colores.',
    description:
      'Nuestras galletas de cacao suave horneadas con forma abombada y cubiertas con coloridas grageas crujientes. Muy pronto disponibles nuevamente.',
    tags: ['Cacao suave', 'Lluvia de colores', 'Próximamente'],
    image: './images/chocos.jpg',
    bagImage: './images/chocos.jpg',
    cutoutImage: './images/cutout-chocos.png',
    bgColor: '#EAD7D0',
    cardColor: '#F5E9E4',
    accentColor: '#742540',
    inkColor: '#4A1427',
  },
];

export const REVIEWS = [
  {
    id: 'r1',
    author: 'Mariana G.',
    quote:
      'Los duraznitos a base de leche son súper suaves y los colores se ven preciosos. Las bolsitas individuales son perfectas para la merienda.',
    tag: 'Duraznitos',
  },
  {
    id: 'r2',
    author: 'Carlos & Sofía',
    quote:
      'Las de mantequilla se deshacen solas y la presentación en bolsita con su lazo es hermosa. Qué práctico ver el total en $ y Bs. BCV.',
    tag: 'Galletas de Mantequilla',
  },
  {
    id: 'r3',
    author: 'Valeria R.',
    quote:
      'Súper frescas y hechas con cariño en Trujillo. Pedimos varias bolsitas para compartir en familia y nos encantaron.',
    tag: 'Pedido individual',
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
