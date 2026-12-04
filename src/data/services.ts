export type ServiceCategory = 'all' | 'diario' | 'hogar' | 'especial';

export interface LaundryService {
  id: string;
  index: string;
  name: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  details: string[];
  turnaround: string;
}

export const BUSINESS_INFO = {
  name: 'Lavandería ARNY',
  slogan: 'Nosotros lo hacemos por usted.',
  subSlogan: 'Lava tu ropa sin moverte de tu casa.',
  phoneRaw: '920042793',
  phoneFormatted: '920 042 793',
  whatsappBase: 'https://wa.me/51920042793',
  address: 'Jr. Eleazar Guzmán Barrón #270',
  district: 'Independencia, Huaraz',
  cityRegion: 'Huaraz, Áncash',
  coverage: 'Independencia y todo Huaraz',
  deliveryThreshold: 25,
  schedule: 'Todos los días (lunes a domingo)',
  facebookUrl: 'https://web.facebook.com/lavanderiahuaraz/',
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Jr.+Eleazar+Guzman+Barron+270,+Independencia,+Huaraz,+Peru',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Jr.+Eleazar+Guzman+Barron+270,+Independencia,+Huaraz,+Peru',
  paymentMethods: ['Yape', 'Transferencia BCP', 'Efectivo', 'Contraentrega'],
} as const;

export const HUARAZ_ZONES = [
  {
    district: 'Distrito de Independencia',
    areas: [
      'Jr. Eleazar Guzmán Barrón (local)',
      'Centenario',
      'Nicrupampa',
      'Palmira',
      'Shancayán',
      'El Milagro',
    ],
  },
  {
    district: 'Ciudad de Huaraz',
    areas: [
      'Plaza de Armas y Av. Luzuriaga',
      'Belén',
      'La Soledad',
      'Huarupampa',
      'Pedregal',
      'Villón Alto y Bajo',
    ],
  },
] as const;

export const HOW_TO_ARRIVE = [
  'Estamos en Jr. Eleazar Guzmán Barrón #270, en el distrito de Independencia (Huaraz).',
  'Puedes llegar fácilmente en taxi o colectivo desde el centro de Huaraz (Av. Luzuriaga / Av. Centenario) en pocos minutos.',
  'Si prefieres no salir de casa o llevas bultos grandes como edredones o maletas, pide el recojo directo a domicilio por WhatsApp.',
] as const;

export const LAUNDRY_SERVICES: LaundryService[] = [
  {
    id: 'lavado-agua',
    index: '01',
    name: 'Lavado al agua y doblado',
    category: 'diario',
    categoryLabel: 'Ropa diaria',
    summary:
      'Lavamos tu ropa de uso diario separando blancos y colores para evitar manchas. Te la entregamos seca, perfumada y bien doblada.',
    details: [
      'Polos, jeans, chompas y buzos',
      'Lavado separado por cliente',
      'Doblado listo para el ropero',
    ],
    turnaround: '24 horas',
  },
  {
    id: 'lavado-seco',
    index: '02',
    name: 'Lavado al seco',
    category: 'especial',
    categoryLabel: 'Prendas delicadas',
    summary:
      'Para prendas que no pueden ir a lavadora común: ternos, sacos, abrigos de paño y vestidos que deben mantener su caída y color.',
    details: ['Ternos y sacos', 'Abrigos y casacas finas', 'Desmanchado previo a mano'],
    turnaround: '24 a 48 horas',
  },
  {
    id: 'planchado',
    index: '03',
    name: 'Planchado',
    category: 'diario',
    categoryLabel: 'Ropa diaria',
    summary:
      'Planchado parejo para camisas, blusas, pantalones de vestir y uniformes de trabajo o colegio, entregado en colgador.',
    details: ['Camisas y blusas', 'Pantalones con raya o lisos', 'Uniformes escolares y de oficina'],
    turnaround: '24 horas',
  },
  {
    id: 'edredones-frazadas',
    index: '04',
    name: 'Edredones, cobertores y frazadas',
    category: 'hogar',
    categoryLabel: 'Ropa de cama',
    summary:
      'Ideal para el frío de Huaraz. Lavamos y secamos por completo edredones gruesos, cobertores, cubrecamas y frazadas sin dejar mal olor ni humedad.',
    details: [
      'Edredones de 1.5, 2 plazas y king',
      'Cobertores y cubrecamas',
      'Frazadas pesadas y polares',
    ],
    turnaround: '24 a 48 horas',
  },
  {
    id: 'sabanas-cortinas',
    index: '05',
    name: 'Sábanas, cortinas y hamacas',
    category: 'hogar',
    categoryLabel: 'Hogar y volumen',
    summary:
      'Limpieza profunda para juegos de sábanas, cortinas de tela o blackout y lavado especializado de hamacas para dejarlas limpias y resistentes.',
    details: ['Sábanas de casa y hospedajes', 'Cortinas y manteles', 'Lavado de hamacas'],
    turnaround: '24 a 48 horas',
  },
  {
    id: 'maletas',
    index: '06',
    name: 'Maletas, mochilas y casacas de viaje',
    category: 'especial',
    categoryLabel: 'Viaje y montaña',
    summary:
      'Lavado interior y exterior para maletas, mochilas de trekking y ropa abrigadora luego de tus viajes por la sierra o caminatas.',
    details: [
      'Maletas de viaje y bolsos',
      'Mochilas escolares y de trekking',
      'Casacas térmicas y cortavientos',
    ],
    turnaround: '48 horas',
  },
];

export const CLIENT_SEGMENTS = [
  {
    title: 'Familias en Huaraz e Independencia',
    description:
      'Ahorra horas de lavado y tendido en días nublados o de lluvia. Recogemos tu ropa semanal y la devolvemos seca y doblada.',
  },
  {
    title: 'Estudiantes y trabajadores',
    description:
      'Camisas listas, ropa diaria por kilo y entrega rápida para quienes estudian o trabajan todo el día sin tiempo para lavar.',
  },
  {
    title: 'Hospedajes, hoteles y viajeros',
    description:
      'Limpieza constante de sábanas, toallas, frazadas y lavado de mochilas o casacas para turistas que recorren el Callejón de Huaylas.',
  },
] as const;

export const PICKUP_ITEMS = [
  { id: 'ropa-kilo', label: 'Lavado al agua (ropa por kilos)', unit: 'kg' },
  { id: 'edredon', label: 'Edredón / Cobertor / Cubrecama', unit: 'unid.' },
  { id: 'frazada', label: 'Frazada', unit: 'unid.' },
  { id: 'sabanas', label: 'Juego de sábanas', unit: 'juego' },
  { id: 'cortinas', label: 'Cortinas', unit: 'paño' },
  { id: 'hamaca', label: 'Lavado de hamaca', unit: 'unid.' },
  { id: 'lavado-seco', label: 'Lavado al seco (terno / abrigo)', unit: 'prenda' },
  { id: 'planchado', label: 'Planchado de prendas', unit: 'prenda' },
  { id: 'maleta', label: 'Maleta o mochila', unit: 'unid.' },
] as const;

export const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Escríbenos o arma tu pedido',
    description:
      'Envía un mensaje al WhatsApp 920 042 793 o usa el formulario de abajo con tu dirección en Huaraz o Independencia.',
  },
  {
    step: '02',
    title: 'Pasamos a recogerlo',
    description:
      'Vamos hasta tu casa, hotel u oficina, verificamos tus prendas contigo y las llevamos a nuestro local.',
  },
  {
    step: '03',
    title: 'Te lo devolvemos limpio y seco',
    description:
      'Entregamos puntual a domicilio. El delivery es gratis desde S/ 25 y pagas al recibir por Yape, BCP o efectivo.',
  },
] as const;

export const FAQS = [
  {
    question: '¿El delivery realmente es gratis?',
    answer:
      'Sí. El recojo y la entrega a domicilio son gratuitos en Independencia y Huaraz cuando tu pedido de lavado es desde S/ 25.00.',
  },
  {
    question: '¿En cuánto tiempo me devuelven la ropa?',
    answer:
      'La ropa diaria al agua y el planchado suelen entregarse en 24 horas. Edredones gruesos, frazadas, lavado al seco y maletas demoran de 24 a 48 horas para asegurar un secado completo.',
  },
  {
    question: '¿Cómo sé que mi ropa no se mezcla con la de otros?',
    answer:
      'Cada cliente tiene lavado independiente. Antes de empezar revisamos el tipo de tela y separamos prendas blancas de colores.',
  },
  {
    question: '¿Qué medios de pago aceptan?',
    answer:
      'Puedes pagar por Yape, transferencia BCP, efectivo al entregar o pago contraentrega cuando recibes tu ropa en casa.',
  },
] as const;
