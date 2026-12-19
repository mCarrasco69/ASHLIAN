import { motion } from 'framer-motion';
import {
  Search,
  ClipboardCheck,
  FileText,
  Wrench,
  ShieldCheck,
  Headset,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

interface Step {
  title: string;
  description: string;
  icon: LucideIcon;
}

const steps: Step[] = [
  {
    title: 'Diagnóstico',
    description: 'Evaluación computarizada completa del motor.',
    icon: Search,
  },
  {
    title: 'Evaluación',
    description: 'Análisis del problema y la mejor solución.',
    icon: ClipboardCheck,
  },
  {
    title: 'Cotización',
    description: 'Presupuesto claro y detallado, sin costos ocultos.',
    icon: FileText,
  },
  {
    title: 'Reparación',
    description: 'Maquinaria de precisión y técnicos especializados.',
    icon: Wrench,
  },
  {
    title: 'Entrega con garantía',
    description: 'Garantía de 6 a 12 meses según el trabajo.',
    icon: ShieldCheck,
  },
  {
    title: 'Seguimiento',
    description: 'Soporte y acompañamiento después de la entrega.',
    icon: Headset,
  },
];

export default function Proceso() {
  return (
    <section id="process" className="py-20 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Título */}
        <Reveal className="text-center mb-12 lg:mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-4">¿Cómo trabajamos?</h2>
          <p className="text-lg text-muted max-w-3xl mx-auto">
            Un proceso claro, de principio a fin, para que sepas qué pasa con tu motor en cada paso
          </p>
        </Reveal>

        {/* Pasos */}
        <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-6 gap-y-6 lg:gap-y-0">
          {/* Línea horizontal (escritorio) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-[8.33%] right-[8.33%] h-0.5 bg-gradient-to-r from-primary via-secondary to-primary"
          />

          {steps.map(({ title, description, icon: Icon }, index) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="relative flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0 lg:text-center"
            >
              {/* Línea vertical (celular) */}
              {index < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="sm:hidden absolute left-8 top-16 -bottom-6 w-0.5 -translate-x-1/2 bg-secondary/30"
                />
              )}

              <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center border-4 border-surface shadow-md lg:mb-4">
                <Icon className="w-7 h-7" />
                <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-secondary text-white text-xs font-black flex items-center justify-center border-2 border-surface">
                  {index + 1}
                </span>
              </div>

              <div className="pt-1 lg:pt-0">
                <h3 className="text-lg font-black text-primary leading-tight mb-1">{title}</h3>
                <p className="text-sm text-muted leading-relaxed">{description}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        {/* Cierre */}
        <div className="mt-12 lg:mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="inline-flex items-center gap-2 bg-white text-primary rounded-full px-5 py-2.5 border border-line">
            <ClipboardCheck className="w-5 h-5 text-secondary" />
            <span className="font-semibold text-sm">Cotización clara antes de empezar</span>
          </div>
          <a
            href="#cotizar"
            className="group inline-flex items-center gap-2 bg-secondary hover:bg-secondary-dark text-white font-bold rounded-full px-6 py-2.5 transition-colors"
          >
            Empezar con un diagnóstico
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
