import { Wrench, Settings, Cog } from 'lucide-react';
import { contactData } from '@/data/contacto';

export default function PrincipalServices() {
  const services = [
    {
      icon: <Wrench className="w-12 h-12" />,
      title: 'Reparación de Motores',
      description:
        'Diagnóstico y reparación completa de motores de gasolina y diésel con garantía de 12 meses.',
      features: ['Diagnóstico computarizado', 'Reparación completa', 'Garantía extendida'],
      cta: 'Cotizar Reparación',
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: 'Rectificación de Motores',
      description:
        'Rectificación de bloques, culatas y cigüeñales con maquinaria CNC de última generación.',
      features: ['Bloques y culatas', 'Cigüeñales', 'Tolerancias críticas'],
      cta: 'Solicitar Rectificación',
    },
    {
      icon: <Cog className="w-12 h-12" />,
      title: 'Overhaul de Vehículos',
      description:
        'Overhaul completo de vehículos pesados y ligeros para maximizar vida útil del motor.',
      features: ['Vehículos pesados', 'Vehículos ligeros', 'Mantenimiento preventivo'],
      cta: 'Cotizar Overhaul',
    },
  ];

  return (
    <section id="servicios-principales" className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
            Nuestros Servicios Principales
          </h2>
          {/* <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Especialistas en reparación, rectificación y overhaul de motores con la más alta tecnología
          </p> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 text-white hover:shadow-2xl transition-all duration-300 border-4 border-transparent hover:border-secondary"
            >
              {/* Contenedor del icono */}
              <div className="w-16 h-16 bg-secondary/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-secondary/30 transition-colors">
                <div className="text-secondary">{service.icon}</div>
              </div>

              {/* Título */}
              <h3 className="text-2xl font-black mb-4">{service.title}</h3>

              {/* Descripción */}
              <p className="text-gray-200 mb-6 leading-relaxed">{service.description}</p>

              {/* Características */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-secondary rounded-full flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Llamada a la acción */}
              <a
                href={`https://wa.me/${contactData.whatsapp}?text=${encodeURIComponent(`Hola, estoy interesado en cotizar el servicio de: ${service.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full rounded-lg font-semibold transition-colors hover:scale-105 active:scale-95 transform duration-200 bg-secondary text-white hover:bg-secondary-dark py-4 px-8 text-lg"
              >
                {service.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Banner de confianza */}
        {/* <div className="mt-12 bg-gradient-to-r from-secondary to-secondary-dark rounded-2xl p-8 text-white text-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-2xl">✓</span>
              </div>
              <div className="text-left">
                <div className="font-black text-lg">Garantía 12 Meses</div>
                <div className="text-sm text-gray-200">En todos nuestros servicios</div>
              </div>
            </div>
            <div className="hidden md:block w-px h-12 bg-white/30" />
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
              <div className="text-left">
                <div className="font-black text-lg">Tiempo de Entrega</div>
                <div className="text-sm text-gray-200">3-5 días hábiles</div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
