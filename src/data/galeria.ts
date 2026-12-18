// Galería de trabajos reales del taller

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category: string;
  description: string;
}

export const galleryData: GalleryItem[] = [
  {
    id: 'motor-desarmado',
    title: 'Desarmado de motor para reparación',
    image: '/images/motor1.webp',
    category: 'Motores',
    description:
      'Motor desmontado para inspección completa y reemplazo de las piezas desgastadas antes del rearmado.',
  },
  {
    id: 'culata-rectificada',
    title: 'Culata rectificada',
    image: '/images/retificion.webp',
    category: 'Rectificación',
    description:
      'Superficie de la culata rectificada y asientos de válvulas listos para un sellado correcto.',
  },
  {
    id: 'extraccion-motor',
    title: 'Extracción de motor',
    image: '/images/desarmadomotor1.webp',
    category: 'Motores',
    description: 'Retiro del motor con grúa para repararlo en banco con todas las herramientas.',
  },
  {
    id: 'culata-bloque',
    title: 'Culata y bloque terminados',
    image: '/images/retificion2.webp',
    category: 'Rectificación',
    description: 'Culata y bloque rectificados, limpios y listos para el armado del motor.',
  },
  {
    id: 'cilindros-pistones',
    title: 'Cilindros y pistones',
    image: '/images/motor2.webp',
    category: 'Motores',
    description: 'Revisión de cilindros y pistones durante el overhaul del motor.',
  },
  {
    id: 'bujes-roscados',
    title: 'Bujes roscados a medida',
    image: '/images/fabricacion1.webp',
    category: 'Fabricación',
    description:
      'Piezas torneadas con rosca interna, fabricadas desde cero según la muestra del cliente.',
  },
  {
    id: 'engranajes-ejes',
    title: 'Engranajes y ejes',
    image: '/images/fabricacion2.webp',
    category: 'Fabricación',
    description: 'Fabricación y recuperación de engranajes y ejes para maquinaria y transmisiones.',
  },
  {
    id: 'cambio-radiador',
    title: 'Cambio de radiador',
    image: '/images/mecanicageneral1.webp',
    category: 'Mecánica general',
    description: 'Reemplazo de radiador y revisión completa del sistema de enfriamiento.',
  },
  {
    id: 'aire-acondicionado',
    title: 'Servicio de aire acondicionado',
    image: '/images/mecanicageneral2.webp',
    category: 'Mecánica general',
    description: 'Diagnóstico de presiones y carga de gas del aire acondicionado.',
  },
];

export const categories = ['Todos', 'Motores', 'Rectificación', 'Fabricación', 'Mecánica general'];
