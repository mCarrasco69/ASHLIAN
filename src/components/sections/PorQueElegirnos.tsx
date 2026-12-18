import { Award, Clock, CheckCircle, Target, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Reveal from '@/components/ui/Reveal';

const benefits = [
  {
    icon: Target,
    title: 'Soluciones Integrales',
    description:
      'Todo lo que necesitas en un solo lugar: desde diagnóstico hasta reparación completa.',
  },
  {
    icon: Award,
    title: 'Experiencia Comprobada',
    description: 'Más de 15 años en el mercado con miles de clientes satisfechos.',
  },
  {
    icon: CheckCircle,
    title: 'Calidad Premium',
    description: 'Piezas originales, maquinaria CNC y técnicos certificados.',
  },
  {
    icon: Clock,
    title: 'Ahorro de Tiempo',
    description: 'Procesos optimizados para entregas rápidas sin comprometer calidad.',
  },
];

export default function PorQueElegirnos() {
  const [counts, setCounts] = useState({ years: 0, engines: 0, satisfaction: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!hasAnimated) return;
    const timers: number[] = [];
    const animateCount = (target: number, key: keyof typeof counts) => {
      let current = 0;
      const increment = target / 50;
      const timer = window.setInterval(() => {
        current += increment;
        if (current >= target) {
          setCounts((prev) => ({ ...prev, [key]: target }));
          window.clearInterval(timer);
        } else {
          setCounts((prev) => ({ ...prev, [key]: Math.floor(current) }));
        }
      }, 30);
      timers.push(timer);
    };
    animateCount(15, 'years');
    animateCount(5000, 'engines');
    animateCount(98, 'satisfaction');
    return () => timers.forEach((t) => window.clearInterval(t));
  }, [hasAnimated]);

  const metrics = [
    { value: `${counts.years}+`, label: 'Años de experiencia' },
    { value: `${counts.engines.toLocaleString('es-HN')}+`, label: 'Motores reparados' },
    { value: `${counts.satisfaction}%`, label: 'Clientes satisfechos' },
    { value: '24/7', label: 'Soporte técnico' },
  ];

  return (
    <section id="why-us" className="py-20 bg-primary text-white relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Encabezado */}
        <Reveal className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-black mb-4">¿Por Qué Elegir ASHLIAN?</h2>
          <p className="text-lg text-white/70 max-w-3xl mx-auto">
            La combinación perfecta de experiencia, tecnología y compromiso con la calidad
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
              setCounts({ years: 15, engines: 5000, satisfaction: 98 });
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
          <TrendingUp className="w-5 h-5 text-secondary" />
          Crecimiento constante desde 2010
        </p>
      </div>
    </section>
  );
}
