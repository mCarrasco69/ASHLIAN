import { Phone, Mail, MapPin, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { contactData } from '@/data/contacto';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contacto() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: '¿Cuánto tiempo tardan en responder una cotización?',
      answer: 'Respondemos en menos de 24 horas hábiles. Para urgencias, contáctanos por WhatsApp.',
    },
    {
      question: '¿Qué servicios pueden cotizar?',
      answer: 'Reparación de motores, rectificación, overhaul, soldadura técnica, fabricación de piezas industriales y más.',
    },
    {
      question: '¿Ofrecen garantía en sus servicios?',
      answer: 'Sí, ofrecemos 12 meses de garantía en todos nuestros servicios de reparación.',
    },
    {
      question: '¿Atienden a particulares y empresas?',
      answer: 'Sí, atendemos tanto a conductores particulares como a empresas con flotas vehiculares.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white to-neutral-50 relative overflow-hidden">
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
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-4">Información de contacto</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Estamos listos para ayudarte con tus necesidades automotrices e industriales
          </p>
        </motion.div>

        <div className="space-y-16">
          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 border border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <h3 className="text-2xl font-black text-primary mb-6">Información de Contacto</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 cursor-pointer"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Phone className="w-6 h-6 text-primary" />
                    </motion.div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">Teléfono</h4>
                    <a
                      href={`tel:${contactData.phone}`}
                      className="text-gray-600 hover:text-primary transition-colors"
                    >
                      {contactData.phone}
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 cursor-pointer"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Mail className="w-6 h-6 text-primary" />
                    </motion.div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">Correo</h4>
                    <a
                      href={`mailto:${contactData.email}`}
                      className="text-gray-600 hover:text-primary transition-colors"
                    >
                      {contactData.email}
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 cursor-pointer"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <MapPin className="w-6 h-6 text-primary" />
                    </motion.div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-1">Ubicación</h4>
                    <p className="text-gray-600">{contactData.address.fullAddress}</p>
                  </div>
                </motion.div>
              </div>

              {/* Horarios Full Width */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl p-6 border border-primary/10"
              >
                <div className="flex items-center gap-4 mb-4">
                  <Clock className="w-8 h-8 text-primary" />
                  <h4 className="text-xl font-black text-primary">Horarios de Atención</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white/50 rounded-lg p-4">
                    <p className="text-gray-800 font-semibold mb-1">Lunes a Viernes</p>
                    <p className="text-gray-600 text-lg">{contactData.hours.weekdays}</p>
                  </div>
                  <div className="bg-white/50 rounded-lg p-4">
                    <p className="text-gray-800 font-semibold mb-1">Sábado</p>
                    <p className="text-gray-600 text-lg">{contactData.hours.saturday}</p>
                  </div>
                  <div className="bg-white/50 rounded-lg p-4">
                    <p className="text-gray-800 font-semibold mb-1">Domingo</p>
                    <p className="text-gray-600 text-lg">{contactData.hours.sunday}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Google Maps */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative h-full"
            >
              <a
                href={contactData.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow h-full block"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6268.123456789!2d-87.1969148!3d14.0981372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f6fa38c052bf5cb:0x409e71ae053c1947!2sCentro+Mec%C3%A1nico+Industrial+ASHLIAN!5e0!3m2!1ses!4shn!4v1718892800000!5m2!1ses!4shn"
                  width="100%"
                  height="100%"
                  style={{ border: 0, height: '100%', pointerEvents: 'none' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación en Google Maps - Centro Mecánico Industrial ASHLIAN"
                  className="w-full h-full"
                />
                <div className="absolute inset-0 bg-transparent cursor-pointer" />
              </a>
            </motion.div>
          </div>

          {/* FAQ Section */}
          <div>
            <h3 className="text-2xl font-black text-primary mb-6 text-center">Preguntas Frecuentes</h3>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-primary/10 overflow-hidden"
                >
                  <div
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left"
                    style={{ backgroundColor: 'transparent', transition: 'none', cursor: 'default' }}
                  >
                    <span className="font-semibold text-primary">{faq.question}</span>
                    {openFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-secondary" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  <motion.div
                    initial={false}
                    animate={{
                      height: openFaq === index ? 'auto' : 0,
                      opacity: openFaq === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.2, ease: "linear" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-4 bg-primary">
                      <p className="text-white">{faq.answer}</p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
