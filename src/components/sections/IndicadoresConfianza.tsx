import { Award, ShieldCheck, Star, CheckCircle } from 'lucide-react';

export default function IndicadoresConfianza() {
  const certifications = [
    {
      icon: <Award className="w-8 h-8" />,
      title: 'ISO 9001:2015',
      description: 'Sistema de Gestión de Calidad',
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: 'Certificación OEM',
      description: 'Fabricantes Originales',
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: 'Técnicos Certificados',
      description: 'Más de 15 años de experiencia',
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'Garantía 6 a 12 Meses',
      description: 'Cobertura total en reparaciones',
    },
  ];

  const testimonials = [
    {
      name: 'Carlos Mendoza',
      role: 'Gerente de Flota - Transportes del Norte',
      text: 'ASHLIAN ha reducido nuestros costos de mantenimiento en un 40%. La calidad de sus rectificaciones es excepcional.',
      rating: 5,
    },
    {
      name: 'María González',
      role: 'Dueña de Taller - AutoFix Express',
      text: 'Confiamos todas nuestras reparaciones complejas a ASHLIAN. Su diagnóstico es preciso y los tiempos de entrega son impecables.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
            Por Qué Confían en Nosotros
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Certificaciones y respaldo que garantizan la calidad de nuestros servicios de reparación
            de motores
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary">
                {cert.icon}
              </div>
              <h3 className="text-lg font-bold text-primary mb-2">{cert.title}</h3>
              <p className="text-sm text-gray-600">{cert.description}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="bg-primary rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-black mb-4">Lo Que Dicen Nuestros Clientes</h3>
            <p className="text-gray-200 max-w-2xl mx-auto">
              Más de 500 clientes satisfechos nos respaldan en reparación de motores
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-gray-100 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-lg">{testimonial.name}</div>
                  <div className="text-sm text-gray-300">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Banner */}
        <div className="mt-12 bg-gradient-to-r from-secondary to-secondary-dark rounded-2xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black mb-2">5000+</div>
              <div className="text-sm text-gray-200">Motores Reparados</div>
            </div>
            <div>
              <div className="text-4xl font-black mb-2">98%</div>
              <div className="text-sm text-gray-200">Satisfacción</div>
            </div>
            <div>
              <div className="text-4xl font-black mb-2">15+</div>
              <div className="text-sm text-gray-200">Años de Experiencia</div>
            </div>
            <div>
              <div className="text-4xl font-black mb-2">24/7</div>
              <div className="text-sm text-gray-200">Soporte Técnico</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
