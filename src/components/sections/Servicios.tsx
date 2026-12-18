import { useState } from 'react';
import {
  Wrench,
  Settings,
  Cog,
  Car,
  Flame,
  Factory,
  Grid3X3,
  HardHat,
  Ruler,
  ArrowRight,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { contactData } from '@/data/contacto';
import { cn } from '@/lib/utils';

interface ServiceCard {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

type Category = 'automotriz' | 'industrial';

const categories: { id: Category; label: string; summary: string }[] = [
  {
    id: 'automotriz',
    label: 'Automotriz',
    summary: 'Motores y vehículos livianos y pesados, de gasolina y diésel.',
  },
  {
    id: 'industrial',
    label: 'Industrial',
    summary: 'Maquinado, soldadura y fabricación de piezas a medida.',
  },
];

const services: Record<Category, ServiceCard[]> = {
  automotriz: [
    {
      icon: Wrench,
      title: 'Reparación de Motores',
      description:
        'Diagnóstico y reparación completa de motores de gasolina y diésel.',
      features: ['Diagnóstico computarizado', 'Reparación completa', 'Garantía extendida'],
    },
    {
      icon: Settings,
      title: 'Rectificación de Motores',
      description: 'Rectificación de bloques, culatas y cigüeñales con maquinaria de precisión.',
      features: ['Bloques y culatas', 'Cigüeñales', 'Tolerancias críticas'],
    },
    {
      icon: Cog,
      title: 'Overhaul de Vehículos',
      description: 'Overhaul completo de vehículos pesados y ligeros para alargar la vida del motor.',
      features: ['Vehículos pesados', 'Vehículos ligeros', 'Mantenimiento preventivo'],
    },
    {
      icon: Car,
      title: 'Mecánica Especializada',
      description: 'Mecánica general y especializada para todo tipo de vehículos.',
      features: ['Todas las marcas', 'Mantenimiento preventivo', 'Diagnóstico experto'],
    },
  ],
  industrial: [
    {
      icon: Flame,
      title: 'Soldadura Técnica',
      description:
        'Procesos TIG, MIG y eléctrica para estructuras de alta resistencia y recuperación de piezas.',
      features: ['TIG / MIG / Eléctrica', 'Acero inoxidable', 'Recuperación de piezas'],
    },
    {
      icon: Factory,
      title: 'Fabricación de Piezas',
      description: 'Piezas industriales a medida, desde prototipos hasta producción en serie.',
      features: ['Maquinaria CNC', 'Ingeniería inversa', 'Producción en serie'],
    },
    {
      icon: Settings,
      title: 'Tornería',
      description: 'Maquinado de ejes, roscas especiales y componentes circulares.',
      features: ['Roscas milimétricas', 'Acoplamientos', 'Componentes circulares'],
    },
    {
      icon: Grid3X3,
      title: 'Fresado',
      description: 'Engranajes, chaveteros y superficies planas complejas en diversos materiales.',
      features: ['Engranajes rectos', 'Superficies 3D', 'Chaveteros'],
    },
    {
      icon: HardHat,
      title: 'Mantenimiento Industrial',
      description: 'Mantenimiento preventivo y correctivo de líneas de producción y maquinaria pesada.',
      features: ['Diagnóstico técnico', 'Ajuste de precisión', 'Líneas de producción'],
    },
    {
      icon: Ruler,
      title: 'Ingeniería Mecánica',
      description: 'Soluciones de ingeniería para proyectos industriales complejos.',
      features: ['Diseño técnico', 'Consultoría', 'Proyectos llave en mano'],
    },
  ],
};

const whatsappLink = (title: string) =>
  `https://wa.me/${contactData.whatsapp}?text=${encodeURIComponent(
    `Hola, quiero cotizar el servicio de: ${title}`
  )}`;

export default function Servicios() {
  const [active, setActive] = useState<Category>('automotriz');
  const current = services[active];

  return (
    <section id="services" className="py-20 bg-neutral-50 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-4">Nuestros Servicios</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Mecánica automotriz e ingeniería industrial en un solo lugar
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-4">
          <div
            role="tablist"
            aria-label="Categorías de servicios"
            className="inline-flex rounded-full bg-white p-1.5 shadow-sm border border-primary/10"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active === cat.id}
                onClick={() => setActive(cat.id)}
                className={cn(
                  'relative px-6 sm:px-8 py-2.5 rounded-full font-bold transition-colors',
                  active === cat.id ? 'text-white' : 'text-primary hover:text-secondary'
                )}
              >
                {active === cat.id && (
                  <motion.span
                    layoutId="services-tab"
                    className="absolute inset-0 bg-secondary rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="text-center text-gray-500 text-sm mb-10">
          {categories.find((c) => c.id === active)?.summary}
        </p>

        {/* Services Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className={cn(
              'grid grid-cols-1 sm:grid-cols-2 gap-6',
              current.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
            )}
          >
            {current.map(({ icon: Icon, title, description, features }) => (
              <article
                key={title}
                className="group bg-white rounded-2xl p-6 border border-primary/10 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-secondary/40 transition-all duration-300 flex flex-col"
              >
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-5 group-hover:bg-secondary transition-colors duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-black text-primary mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{description}</p>
                <ul className="flex flex-wrap gap-2 mb-6 flex-grow content-start">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="text-xs font-semibold text-primary bg-primary/5 rounded-full px-3 py-1"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-bold text-secondary hover:text-secondary-dark"
                >
                  Cotizar
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Garantía */}
        <div className="mt-14 bg-gradient-to-r from-secondary to-secondary-dark rounded-2xl p-6 md:p-8 text-white flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <div className="flex items-center gap-4">
            <ShieldCheck className="w-14 h-14 flex-shrink-0" />
            <div>
              <div className="text-4xl font-black leading-none whitespace-nowrap">6 a 12</div>
              <div className="font-semibold">meses de garantía</div>
            </div>
          </div>
          <div className="hidden md:block w-px self-stretch bg-white/30" />
          <p className="text-white/90 text-center md:text-left flex-1">
            Todos nuestros trabajos incluyen garantía de 6 a 12 meses según el servicio, con soporte
            técnico. Estamos tan seguros de nuestro trabajo que lo respaldamos por escrito.
          </p>
          <a
            href={`https://wa.me/${contactData.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-secondary font-bold px-6 py-3 rounded-xl hover:bg-primary hover:text-white transition-colors whitespace-nowrap"
          >
            Solicitar cotización
          </a>
        </div>
      </div>
    </section>
  );
}
