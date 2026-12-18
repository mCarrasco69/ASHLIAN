import industrialImg from '@/assets/images/industrial.webp';
import { motion } from 'framer-motion';
import { Award, ArrowRight, ChevronDown, CalendarCheck, ShieldCheck, Wrench, MapPin } from 'lucide-react';
import Boton from '@/components/ui/Boton';

const stats = [
  { icon: CalendarCheck, value: '15+', label: 'años de experiencia' },
  { icon: ShieldCheck, value: '6–12', label: 'meses de garantía' },
  { icon: Wrench, value: '10', label: 'servicios especializados' },
  { icon: MapPin, value: 'TGU', label: 'Tegucigalpa, Honduras' },
];

export default function Inicio() {

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center py-32 bg-primary overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={industrialImg}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/75 to-primary/70" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge destacado */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm rounded-full px-4 py-2 border border-secondary/30"
            >
              <Award className="w-4 h-4 text-secondary" />
              <span className="text-sm font-semibold text-white">Certificado ISO 9001</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight"
              >
                Líderes en Reparación de Motores
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg md:text-xl text-gray-200 font-medium"
              >
                Rectificación y Overhaul con Garantía de Calidad. Más de 15 años de experiencia en
                servicios automotrices especializados.
              </motion.p>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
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
                  className="bg-white/10 text-white border-white/30 hover:bg-white/20"
                >
                  Ver servicios
                </Boton>
              </a>
            </motion.div>

            {/* Cifras */}
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 backdrop-blur-sm max-w-3xl"
            >
              {stats.map(({ icon: Icon, value, label }) => (
                <li key={label} className="flex items-center gap-3 bg-primary/60 px-4 py-4">
                  <Icon className="w-6 h-6 text-secondary flex-shrink-0" />
                  <div className="leading-tight">
                    <div className="text-xl font-black text-white">{value}</div>
                    <div className="text-xs text-gray-300">{label}</div>
                  </div>
                </li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-white/70"
        >
          <span className="text-sm font-medium">Descubre más</span>
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  );
}
