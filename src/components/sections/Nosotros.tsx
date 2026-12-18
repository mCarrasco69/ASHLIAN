import { useState } from 'react';
import { Target, Eye, ChevronDown, type LucideIcon } from 'lucide-react';

const photos = [
  { src: '/images/motor1.jpeg', alt: 'Motor desarmado en el taller ASHLIAN' },
  { src: '/images/retificion.jpeg', alt: 'Culata rectificada' },
  { src: '/images/desarmadomotor1.jpeg', alt: 'Extracción de motor con grúa' },
];

const pillars: { icon: LucideIcon; title: string; summary: string; full: string }[] = [
  {
    icon: Target,
    title: 'Misión',
    summary:
      'Resolver cualquier necesidad automotriz e industrial en un solo lugar, con precisión, confianza y en el menor tiempo posible.',
    full: 'Brindar una solución integral de alta calidad en mecánica automotriz e ingeniería industrial en un solo lugar. Nos dedicamos a la reparación especializada de motores, al mantenimiento vehicular y a la fabricación personalizada de piezas industriales con soldadura técnica, garantizando la confianza, precisión y optimización de tiempo para nuestros clientes.',
  },
  {
    icon: Eye,
    title: 'Visión',
    summary:
      'Ser el taller integral de referencia en la región por nuestra rapidez, la calidad de nuestros materiales y la precisión técnica.',
    full: 'Consolidarnos como el taller integral de referencia en la región, reconocido por nuestra excelencia técnica al resolver cualquier necesidad automotriz e industrial bajo un mismo techo, distinguiéndonos por la rapidez del servicio, la calidad de nuestros materiales y la precisión en el diseño de componentes.',
  },
];

const nameParts = [
  { syllable: 'ASH', name: 'Ashley' },
  { syllable: 'LI', name: 'Liam' },
  { syllable: 'ÁN', name: 'Ángel' },
];

export default function Nosotros() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="about" className="py-20 bg-primary text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Nuestra Historia */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-3">Nuestra Historia</h2>
            <p className="text-secondary font-semibold mb-6">
              Más de 15 años de soluciones automotrices e industriales
            </p>
            <div className="space-y-4 text-gray-200 text-lg leading-relaxed">
              <p>
                Somos un centro técnico integral nacido para unificar la mecánica automotriz
                especializada y la ingeniería mecánica industrial bajo un mismo techo.
              </p>
              <p>
                Desde el diagnóstico y la reparación completa de motores y vehículos, hasta el
                diseño, la soldadura y la fabricación a medida de piezas industriales: todo en un
                solo lugar.
              </p>
              {showMore && (
                <p>
                  Brindamos a conductores particulares y empresas un servicio técnico de excelencia,
                  donde la precisión de la manufactura industrial y el cuidado automotriz se unen
                  para ahorrarle tiempo, garantizar su seguridad y optimizar el rendimiento de sus
                  equipos e inversiones.
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setShowMore((v) => !v)}
              aria-expanded={showMore}
              className="mt-4 inline-flex items-center gap-2 font-bold text-secondary hover:text-secondary-light transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
            >
              {showMore ? 'Leer menos' : 'Leer más'}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showMore ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {/* Fotos reales del taller */}
          <div className="grid grid-cols-2 grid-rows-2 gap-3 h-72 sm:h-96">
            {photos.map((photo, i) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover rounded-2xl border border-white/10 ${
                  i === 0 ? 'row-span-2' : ''
                }`}
              />
            ))}
          </div>
        </div>

        {/* Misión y Visión */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map(({ icon: Icon, title, summary, full }) => (
            <div key={title} className="bg-white/10 rounded-2xl p-6 border border-white/15">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </span>
                <h3 className="text-2xl font-black">{title}</h3>
              </div>
              <p className="text-gray-100 leading-relaxed">{summary}</p>
              <details className="group mt-3">
                <summary className="cursor-pointer list-none inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:text-secondary-light">
                  <span className="group-open:hidden">Ver texto completo</span>
                  <span className="hidden group-open:inline">Ocultar</span>
                  <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-2 text-sm text-gray-300 leading-relaxed">{full}</p>
              </details>
            </div>
          ))}
        </div>

        {/* Origen del Nombre */}
        <div className="rounded-3xl bg-white text-primary p-6 sm:p-10 grid grid-cols-1 md:grid-cols-[auto,1fr] gap-8 items-center">
          <img
            src="/logos/ASHLIAN_Simplificado 02.png"
            alt="Logo simplificado de ASHLIAN"
            loading="lazy"
            className="w-28 h-28 sm:w-36 sm:h-36 mx-auto"
          />
          <div>
            <h3 className="text-3xl font-black mb-4 text-center md:text-left">
              El origen de nuestro nombre
            </h3>
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-2 sm:gap-3 mb-5">
              {nameParts.map(({ syllable, name }, i) => (
                <div key={name} className="flex items-center gap-2 sm:gap-3">
                  <div className="rounded-xl border-2 border-primary/10 px-3 py-2 text-center">
                    <div className="text-2xl font-black leading-none text-secondary">
                      {syllable}
                    </div>
                    <div className="text-xs font-semibold text-gray-500 mt-1">{name}</div>
                  </div>
                  {i < nameParts.length - 1 && (
                    <span className="text-xl font-black text-primary/30">+</span>
                  )}
                </div>
              ))}
              <span className="text-xl font-black text-primary/30">=</span>
              <span className="text-2xl sm:text-3xl font-black tracking-wide">ASHLIAN</span>
            </div>
            <p className="text-gray-600 leading-relaxed">
              ASHLIAN une los nombres de nuestros tres hijos: Ashley, Liam y Ángel. La familia es el
              origen y el compromiso del taller. La{' '}
              <strong className="text-secondary">tuerca</strong> y el{' '}
              <strong className="text-primary">tornillo</strong> del logo representan las piezas que
              fabricamos desde cero con nuestras propias herramientas y maquinaria.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
