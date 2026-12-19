import { Award, Clock, CheckCircle, Target, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Reveal from '@/components/ui/Reveal';

const benefits = [
  {
    icon: Target,
    title: 'Soluciones integrales',
    description:
      'Todo lo que necesitas en un solo lugar: desde el diagnóstico hasta la reparación completa.',
  },
  {
    icon: Award,
    title: 'Experiencia comprobada',
    description: 'Más de 10 años de experiencia práctica en trabajos automotrices e industriales.',
  },
  {
    icon: CheckCircle,
    title: 'Trabajo de precisión',
    description: 'Revisamos cada pieza y te explicamos el trabajo antes de empezar.',
  },
  {
    icon: Clock,
    title: 'Ahorro de tiempo',
    description: 'Procesos ordenados para entregar a tiempo sin descuidar la calidad.',
  },
];

const YEARS = 10;

export default function PorQueElegirnos() {
  const [years, setYears] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!hasAnimated) return;
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setYears(Math.min(current, YEARS));
      if (current >= YEARS) window.clearInterval(timer);
    }, 80);
    return () => window.clearInterval(timer);
  }, [hasAnimated]);

  const metrics = [
    { value: `${years}+`, label: 'Años de experiencia' },
    { value: '6–12', label: 'Meses de garantía' },
    { value: '10', label: 'Servicios especializados' },
    { value: 'L–S', label: 'Atención de lunes a sábado' },
  ];

  return (
    <section id="why-us" className="py-20 bg-primary text-white relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Encabezado */}
        <Reveal className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-black mb-4">¿Por qué elegir ASHLIAN?</h2>
          <p className="text-lg text-white/70 max-w-3xl mx-auto">
            Experiencia, precisión y compromiso con la calidad en cada trabajo
          </p>
        </Reveal>

        {/* Beneficios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {benefits.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="rounded-2xl p-6 bg-white/5 border border-white/10"
            >
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-black mb-2">{title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>

        {/* Logros */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          onViewportEnter={() => {
            // Sin animación si la persona pidió reducir movimiento
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              setYears(YEARS);
            } else {
              setHasAnimated(true);
            }
          }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-white/10 bg-primary-deep/60 grid grid-cols-2 md:grid-cols-4"
        >
          {metrics.map((metric, i) => (
            <div
              key={metric.label}
              className={`text-center px-4 py-6 md:py-8 ${i % 2 === 1 ? 'border-l border-white/10' : ''} ${
                i === 2 ? 'md:border-l md:border-white/10' : ''
              } ${i < 2 ? 'border-b border-white/10 md:border-b-0' : ''}`}
            >
              <div className="text-3xl md:text-4xl font-black text-secondary mb-1">
                {metric.value}
              </div>
              <div className="text-white/70 text-sm font-medium">{metric.label}</div>
            </div>
          ))}
        </motion.div>

        <p className="mt-8 flex items-center justify-center gap-2 text-white/70 font-semibold">
          <Users className="w-5 h-5 text-secondary" />
          Atendemos a particulares, talleres y empresas
        </p>
      </div>
    </section>
  );
}
