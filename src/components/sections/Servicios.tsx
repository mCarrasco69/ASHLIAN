import {
  Wrench,
  Settings,
  Cog,
  Flame,
  Factory,
  Grid3X3,
  WrenchIcon,
  Hammer,
} from 'lucide-react';
import { contactData } from '@/data/contacto';
import { motion } from 'framer-motion';

interface ServiceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

export default function Servicios() {
  const services: ServiceCard[] = [
    // {
    //   icon: <Wrench className="w-12 h-12" />,
    //   title: 'Reparación de Motores',
    //   description: 'Diagnóstico y reparación especializada con equipos de última generación.',
    //   features: ['Diagnóstico computarizado', 'Reparación completa', 'Garantía 12 meses'],
    // },
    // {
    //   icon: <Settings className="w-12 h-12" />,
    //   title: 'Rectificación',
    //   description: 'Rectificación precisa de bloques y cabezas con maquinaria CNC.',
    //   features: ['Bloques y cabezas', 'Tolerancias exactas', 'Maquinaria de precisión'],
    // },
    // {
    //   icon: <Car className="w-12 h-12" />,
    //   title: 'Overhaul',
    //   description: 'Reconstrucción completa de vehículos con certificación de calidad.',
    //   features: ['Reconstrucción total', 'Certificación ISO', 'Actualización de partes'],
    // },
    {
      icon: <Cog className="w-12 h-12" />,
      title: 'Mecánica Especializada',
      description: 'Servicios de mecánica general y especializada para todo tipo de vehículos.',
      features: ['Todas las marcas', 'Mantenimiento preventivo', 'Diagnóstico experto'],
    },
    {
      icon: <Flame className="w-12 h-12" />,
      title: 'Soldadura Técnica',
      description:
        'Soldadura especializada con equipos de alta precisión para aplicaciones críticas.',
      features: ['TIG/MIG', 'Materiales diversos', 'Soldadores certificados'],
    },
    {
      icon: <Factory className="w-12 h-12" />,
      title: 'Fabricación Industrial',
      description: 'Fabricación de piezas industriales a medida con maquinaria CNC.',
      features: ['Maquinaria CNC', 'Prototipos rápidos', 'Producción en serie'],
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: 'Tornería',
      description:
        'Maquinado de ejes, roscas especiales y componentes circulares con acabado de espejo.',
      features: ['Roscas milimétricas', 'Acoplamientos', 'Componentes circulares'],
    },
    {
      icon: <Grid3X3 className="w-12 h-12" />,
      title: 'Fresado',
      description:
        'Tallado de engranajes, chaveteros y superficies planas complejas en diversos materiales.',
      features: ['Engranajes rectos', 'Superficies 3D', 'Chaveteros'],
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: 'Soldadura',
      description:
        'Procesos TIG, MIG y Eléctrica para estructuras de alta resistencia y acero inoxidable.',
      features: ['Alta presión', 'Recuperación piezas', 'Acero inoxidable'],
    },
    {
      icon: <WrenchIcon className="w-12 h-12" />,
      title: 'Mantenimiento Industrial',
      description:
        'Mantenimiento preventivo y correctivo de líneas de producción y maquinaria pesada.',
      features: ['Diagnóstico técnico', 'Ajuste de precisión', 'Líneas de producción'],
    },
    {
      icon: <Cog className="w-12 h-12" />,
      title: 'Fabricación de Piezas',
      description:
        'Fabricación de piezas industriales desde cero con maquinaria CNC de alta precisión.',
      features: ['Maquinaria CNC', 'Piezas a medida', 'Ingeniería inversa'],
    },
    {
      icon: <Hammer className="w-12 h-12" />,
      title: 'Ingeniería Mecánica',
      description:
        'Soluciones de ingeniería para proyectos industriales complejos y especializados.',
      features: ['Diseño técnico', 'Consultoría', 'Proyectos llave en mano'],
    },
  ];

  return (
    <section id="services" className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23212D57' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-4">Nuestros Servicios</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Soluciones integrales automotrices e industriales con tecnología de punta y personal
            certificado
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 text-white hover:shadow-2xl transition-all duration-300 border-4 border-transparent hover:border-secondary flex flex-col"
            >
              {/* Icon Container */}
              <div className="w-16 h-16 bg-secondary/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-secondary/30 transition-colors">
                <div className="text-secondary">{service.icon}</div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-black mb-4">{service.title}</h3>
              <p className="text-gray-200 mb-6 leading-relaxed">{service.description}</p>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-grow">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-secondary rounded-full flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={`https://wa.me/${contactData.whatsapp}?text=${encodeURIComponent(`Hola, estoy interesado en obtener más información sobre el servicio de: ${service.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-secondary hover:bg-secondary-dark text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 text-center"
              >
                Más Información
              </a>
            </motion.div>
          ))}
        </div>

        {/* Garantía */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 bg-gradient-to-r from-secondary to-secondary-dark rounded-2xl p-8 md:p-12 text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-black mb-4">Garantía Extendida</h3>
              <p className="text-gray-200 mb-6">
                Todos nuestros servicios incluyen garantía de meses. Estamos tan seguros de nuestro
                trabajo que ofrecemos la mejor garantía del mercado.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-white">✓</span>
                  <span>Garantía de 6 meses</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-white">✓</span>
                  <span>Cobertura total</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-white">✓</span>
                  <span>Soporte técnico incluido</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="text-8xl font-black text-white mb-2">6</div>
              <div className="text-xl font-semibold">Meses de Garantía</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
