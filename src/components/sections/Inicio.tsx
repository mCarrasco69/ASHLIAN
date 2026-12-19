import heroImg from '@/assets/images/hero-taller.webp';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck, ShieldCheck, Wrench, MapPin } from 'lucide-react';
import Boton from '@/components/ui/Boton';

const stats = [
  { icon: CalendarCheck, value: '10+', label: 'años de experiencia' },
  { icon: ShieldCheck, value: '6–12', label: 'meses de garantía' },
  { icon: Wrench, value: '10', label: 'servicios especializados' },
  { icon: MapPin, value: 'TGU', label: 'Tegucigalpa, Honduras' },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function Inicio() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col bg-primary-deep overflow-hidden"
    >
      {/* Foto real del taller con degradado azul */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt=""
          fetchPriority="high"
          className="w-full h-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-deep/95 via-primary-deep/80 to-primary-deep/10" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary-deep/90 to-transparent md:hidden" />
      </div>

      {/* Contenido */}
      <div className="relative z-10 flex-1 flex items-center pt-24 pb-10 md:pt-28 md:pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.p
              {...fadeUp(0)}
              className="flex items-center gap-3 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-secondary mb-5"
            >
              <span className="h-0.5 w-6 sm:w-8 bg-secondary flex-shrink-0" />
              Centro Mecánico Industrial<span className="hidden sm:inline"> · Tegucigalpa</span>
            </motion.p>

            <motion.h1
              {...fadeUp(0.1)}
              className="text-[2.6rem] leading-[1.05] sm:text-6xl xl:text-[4.25rem] font-black text-white tracking-tight"
            >
              Mecánica automotriz e industrial,{' '}
              <span className="text-secondary">en un solo lugar.</span>
            </motion.h1>

            <motion.p {...fadeUp(0.2)} className="mt-6 text-lg md:text-xl text-white/80 max-w-xl">
              Reparación y rectificación de motores, soldadura y piezas fabricadas a medida, con
              garantía por escrito.
            </motion.p>

            <motion.div {...fadeUp(0.3)} className="mt-8 flex flex-wrap gap-4">
              <a href="#cotizar" className="inline-block">
                <Boton variant="secondary" size="lg" className="group" tabIndex={-1}>
                  Cotizar ahora
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Boton>
              </a>
              <a href="#services" className="inline-block">
                <Boton
                  variant="outline"
                  size="lg"
                  tabIndex={-1}
                  className="bg-transparent text-white border-white/40 hover:bg-white hover:text-primary hover:border-white"
                >
                  Ver servicios
                </Boton>
              </a>
            </motion.div>

            <motion.p
              {...fadeUp(0.4)}
              className="mt-6 inline-flex items-center gap-2 text-sm text-white/60"
            >
              <ShieldCheck className="w-4 h-4 text-secondary" />
              Garantía por escrito en cada trabajo
            </motion.p>
          </div>
        </div>
      </div>

      {/* Franja de cifras anclada abajo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 border-t border-white/10 bg-primary/70 backdrop-blur-md"
      >
        <ul className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }, i) => (
            <li
              key={label}
              className={`flex items-center gap-3 py-4 md:py-5 ${
                i % 2 === 1 ? 'pl-4 md:pl-6' : 'md:pl-6'
              } ${i === 0 ? 'md:pl-0' : ''} ${
                i > 0 ? 'md:border-l md:border-white/10' : ''
              } ${i % 2 === 1 ? 'border-l border-white/10' : ''} ${
                i < 2 ? 'border-b border-white/10 md:border-b-0' : ''
              }`}
            >
              <Icon className="w-7 h-7 text-secondary flex-shrink-0" />
              <div className="leading-tight">
                <div className="text-2xl font-black text-white">{value}</div>
                <div className="text-xs text-white/65">{label}</div>
              </div>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
