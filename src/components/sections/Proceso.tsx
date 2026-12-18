import { motion } from 'framer-motion';
import { Search, ClipboardCheck, FileText, Wrench, CheckCircle } from 'lucide-react';

export default function Proceso() {
  const steps = [
    {
      number: '1',
      title: 'Diagnóstico',
      description: 'Evaluación computarizada completa del motor con equipos de última generación',
      icon: <Search className="w-8 h-8" />,
      badge: 'Rápido',
      badgeColor: 'bg-secondary/10 text-secondary',
    },
    {
      number: '2',
      title: 'Evaluación',
      description: 'Análisis detallado de problemas y determinación de soluciones óptimas',
      icon: <ClipboardCheck className="w-8 h-8" />,
      badge: 'Preciso',
      badgeColor: 'bg-primary/10 text-primary',
    },
    {
      number: '3',
      title: 'Cotización',
      description: 'Presupuesto transparente y detallado sin costos ocultos',
      icon: <FileText className="w-8 h-8" />,
      badge: 'Transparente',
      badgeColor: 'bg-secondary/10 text-secondary',
    },
    {
      number: '4',
      title: 'Reparación',
      description: 'Intervención especializada con maquinaria CNC y técnicos certificados',
      icon: <Wrench className="w-8 h-8" />,
      badge: 'Certificado',
      badgeColor: 'bg-primary/10 text-primary',
    },
    {
      number: '5',
      title: 'Entrega con Garantía',
      description: 'Entrega del motor con garantía de 6 a 12 meses y certificación de calidad',
      icon: <CheckCircle className="w-8 h-8" />,
      badge: 'Garantizado',
      badgeColor: 'bg-secondary/10 text-secondary',
    },
    {
      number: '6',
      title: 'Seguimiento',
      description: 'Soporte continuo y seguimiento post-reparación',
      icon: <CheckCircle className="w-8 h-8" />,
      badge: '24/7',
      badgeColor: 'bg-primary/10 text-primary',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="process" className="py-20 bg-white relative overflow-hidden">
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
        {/* Título de la sección */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-4">¿Cómo Trabajamos?</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Un proceso estructurado y transparente para garantizar la mejor calidad en cada servicio
          </p>
        </motion.div>

        {/* Línea de tiempo */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative"
        >
          {/* Línea de la línea de tiempo animada */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: '85%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="hidden md:block absolute top-24 left-1/2 transform -translate-x-1/2 w-0.5 bg-gradient-to-b from-secondary to-secondary-dark"
          />

          {/* Pasos */}
          <div className="space-y-12 md:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative md:grid md:grid-cols-2 md:gap-8 items-center ${
                  index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                }`}
              >
                {/* Círculo del número de paso */}
                <div className="hidden md:flex absolute top-24 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-full items-center justify-center text-white text-2xl font-black border-4 border-white shadow-lg z-10">
                  {step.number}
                </div>

                {/* Contenido */}
                <div
                  className={`md:px-12 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:col-start-2'}`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="bg-gray-50 backdrop-blur-sm rounded-2xl p-8 shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-primary/30 relative overflow-hidden group"
                  >
                    {/* Efecto decorativo */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
                    
                    {/* Badge */}
                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${step.badgeColor}`}>
                      {step.badge}
                    </div>

                    {/* Número de paso móvil */}
                    <div className="md:hidden flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center text-white text-xl font-black">
                        {step.number}
                      </div>
                      <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary">
                        {step.icon}
                      </div>
                    </div>

                    {/* Icono de escritorio con animación */}
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="hidden md:flex w-16 h-16 bg-secondary/10 rounded-xl items-center justify-center mb-6"
                    >
                      <div className="text-secondary">{step.icon}</div>
                    </motion.div>

                    <h3 className="text-2xl font-black text-primary mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Llamada a la acción */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-primary-dark text-white rounded-full px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <CheckCircle className="w-5 h-5" />
            <span className="font-semibold">Proceso certificado ISO 9001</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
