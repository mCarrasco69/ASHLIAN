import { Award, Clock, CheckCircle, TrendingUp, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function PorQueElegirnos() {
  const [counts, setCounts] = useState({ years: 0, engines: 0, satisfaction: 0, support: 0 });

  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!hasAnimated) return;

    const animateCount = (target: number, key: keyof typeof counts) => {
      let current = 0;
      const increment = target / 50;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCounts((prev) => ({ ...prev, [key]: target }));
          clearInterval(timer);
        } else {
          setCounts((prev) => ({ ...prev, [key]: Math.floor(current) }));
        }
      }, 30);
    };

    animateCount(15, 'years');
    animateCount(5000, 'engines');
    animateCount(98, 'satisfaction');
    animateCount(24, 'support');
  }, [hasAnimated]);
  const benefits = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Soluciones Integrales',
      description:
        'Todo lo que necesitas en un solo lugar: desde diagnóstico hasta reparación completa.',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Experiencia Comprobada',
      description: 'Más de 15 años en el mercado con miles de clientes satisfechos.',
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'Calidad Premium',
      description: 'Piezas originales, maquinaria CNC y técnicos certificados.',
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Ahorro de Tiempo',
      description: 'Procesos optimizados para entregas rápidas sin comprometer calidad.',
    },
  ];

  const metrics = [
    { value: `${counts.years}+`, label: 'Años de Experiencia', icon: <Award className="w-6 h-6" /> },
    { value: `${counts.engines}+`, label: 'Motores Reparados', icon: <Target className="w-6 h-6" /> },
    { value: `${counts.satisfaction}%`, label: 'Satisfacción', icon: <CheckCircle className="w-6 h-6" /> },
    { value: '24/7', label: 'Soporte Técnico', icon: <Clock className="w-6 h-6" /> },
  ];

  return (
    <section id="why-us" className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23212D57' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-4">¿Por Qué Elegir ASHLIAN?</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            La combinación perfecta de experiencia, tecnología y compromiso con la calidad
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-6 border border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="text-primary"
                >
                  {benefit.icon}
                </motion.div>
              </div>
              <h3 className="text-lg font-black text-primary mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Metrics Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          onViewportEnter={() => setHasAnimated(true)}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <h3 className="text-2xl font-black text-primary mb-8 text-center">Nuestros Logros</h3>
          {/* Texto antes de Nuestros Logros */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-center mb-8"
          >
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Nuestros números hablan por sí solos: miles de clientes satisfechos y más de una década de experiencia nos respaldan.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-6 border border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="text-primary"
                  >
                    {metric.icon}
                  </motion.div>
                </div>
                <div className="text-3xl md:text-4xl font-black text-primary mb-1">{metric.value}</div>
                <div className="text-gray-600 text-sm font-medium">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Visual Element - Growth Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-4 bg-gradient-to-br from-primary/5 to-primary/10 rounded-full px-8 py-4 border border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300 cursor-pointer">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <TrendingUp className="w-6 h-6 text-primary" />
            </motion.div>
            <span className="font-semibold text-primary">Crecimiento constante desde 2010</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
