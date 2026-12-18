import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  MessageCircle,
  Navigation,
  ExternalLink,
  ListChecks,
  ShieldCheck,
  Users,
  Hourglass,
  Fuel,
  Package,
  HelpCircle,
  CalendarCheck,
  ClipboardList,
  Ruler,
  type LucideIcon,
} from 'lucide-react';
import { contactData, whatsappUrl } from '@/data/contacto';
import { motion } from 'framer-motion';
import { useState } from 'react';
import FormularioCotizacion from './FormularioCotizacion';

export default function Contacto() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs: { icon: LucideIcon; question: string; answer: string }[] = [
    {
      icon: Clock,
      question: '¿Cuánto tiempo tardan en responder una cotización?',
      answer: 'Respondemos en menos de 24 horas hábiles. Para urgencias, contáctanos por WhatsApp.',
    },
    {
      icon: ListChecks,
      question: '¿Qué servicios pueden cotizar?',
      answer:
        'Reparación de motores, rectificación, overhaul, soldadura técnica, fabricación de piezas industriales y más.',
    },
    {
      icon: ShieldCheck,
      question: '¿Ofrecen garantía en sus servicios?',
      answer:
        'Sí. Según el tipo de trabajo, la garantía va de 6 a 12 meses. Te la confirmamos por escrito en la cotización.',
    },
    {
      icon: Users,
      question: '¿Atienden a particulares y empresas?',
      answer:
        'Sí, atendemos tanto a conductores particulares como a empresas con flotas vehiculares.',
    },
    // TODO: confirmar con el cliente las respuestas de las 3 preguntas siguientes
    {
      icon: Hourglass,
      question: '¿Cuánto tarda una reparación o rectificación?',
      answer:
        'Depende del trabajo y de la disponibilidad de repuestos. Después del diagnóstico te damos un tiempo estimado de entrega.',
    },
    {
      icon: Fuel,
      question: '¿Trabajan con motores diésel y de gasolina?',
      answer: 'Sí. Trabajamos con motores de gasolina y diésel, de vehículos livianos y pesados.',
    },
    {
      icon: Package,
      question: '¿Puedo llevar mi propia pieza o repuesto?',
      answer:
        'Sí. Revisamos la pieza antes de instalarla y te avisamos si está en buen estado para el trabajo.',
    },
    // TODO: confirmar con el cliente las respuestas de las 3 preguntas siguientes
    {
      icon: CalendarCheck,
      question: '¿Atienden sin cita?',
      answer:
        'Sí, puedes llegar al taller en horario de atención. Te recomendamos escribirnos antes por WhatsApp para atenderte más rápido.',
    },
    {
      icon: ClipboardList,
      question: '¿Cómo solicito una cotización?',
      answer:
        'Llena el formulario de esta página o escríbenos por WhatsApp con los datos del vehículo o la pieza y, si puedes, fotos del problema.',
    },
    {
      icon: Ruler,
      question: '¿Fabrican piezas a partir de una muestra o un plano?',
      answer:
        'Sí. Con la pieza original, una muestra o un plano con medidas evaluamos si es posible fabricarla y te enviamos la cotización.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };
  const ctaCard = (extra: string) => (
    <div
      className={`${extra} relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-6 text-white`}
    >
      <HelpCircle className="absolute -right-4 -bottom-4 w-28 h-28 text-white/5" />
      <p className="text-lg font-black mb-1">¿No encontraste tu respuesta?</p>
      <p className="text-sm text-white/70 mb-5">Escríbenos y te respondemos lo antes posible.</p>
      <a
        href={whatsappUrl('Hola, tengo una pregunta sobre sus servicios')}
        target="_blank"
        rel="noopener noreferrer"
        className="relative inline-flex items-center gap-2 rounded-xl bg-secondary hover:bg-secondary-dark px-5 py-3 font-bold text-white transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
        Escríbenos por WhatsApp
      </a>
    </div>
  );

  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden">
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
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-primary mb-4">
            Contacto y cotizaciones
          </h2>
          <p className="text-lg text-muted max-w-3xl mx-auto">
            Estamos listos para ayudarte con tus necesidades automotrices e industriales
          </p>
        </motion.div>

        <div className="space-y-16">
          {/* Formulario + información */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <FormularioCotizacion />
            </div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-6 md:p-8 border border-primary/10 flex flex-col"
            >
              <h3 className="text-2xl font-black text-primary mb-6">Información de Contacto</h3>
              <ul className="space-y-5">
                {[
                  {
                    icon: Phone,
                    label: 'Teléfono',
                    value: contactData.phone,
                    href: contactData.phoneHref,
                  },
                  {
                    icon: Mail,
                    label: 'Correo',
                    value: contactData.email,
                    href: `mailto:${contactData.email}`,
                  },
                  {
                    icon: MapPin,
                    label: 'Ubicación',
                    value: contactData.address.fullAddress,
                    href: contactData.location.mapUrl,
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={label === 'Ubicación' ? '_blank' : undefined}
                      rel={label === 'Ubicación' ? 'noopener noreferrer' : undefined}
                      className="group flex items-center gap-4"
                    >
                      <span className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-secondary">
                        <Icon className="w-6 h-6 text-primary transition-colors group-hover:text-white" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-primary">{label}</span>
                        <span className="block text-muted break-words group-hover:text-primary transition-colors">
                          {value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              {/* Horarios */}
              <div className="mt-8 bg-white/70 rounded-xl p-6 border border-primary/10">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-secondary" />
                  <h4 className="text-lg font-black text-primary">Horarios de Atención</h4>
                </div>
                <dl className="divide-y divide-primary/10">
                  {[
                    { day: 'Lunes a Viernes', hours: contactData.hours.weekdays },
                    { day: 'Sábado', hours: contactData.hours.saturday },
                    { day: 'Domingo', hours: contactData.hours.sunday },
                  ].map(({ day, hours }) => (
                    <div key={day} className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-gray-800 font-semibold">{day}</dt>
                      <dd
                        className={
                          hours === 'Cerrado'
                            ? 'text-secondary font-semibold whitespace-nowrap'
                            : 'text-muted whitespace-nowrap'
                        }
                      >
                        {hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>
          </div>

          {/* Google Maps */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden border border-line shadow-lg bg-white"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 bg-primary text-white">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div className="leading-tight">
                  <p className="font-bold">Centro Mecánico Industrial ASHLIAN</p>
                  <p className="text-sm text-white/70">{contactData.address.fullAddress}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${contactData.location.lat},${contactData.location.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg bg-secondary hover:bg-secondary-dark px-4 py-2.5 text-sm font-bold transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Cómo llegar
                </a>
                <a
                  href={contactData.location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 hover:bg-white/10 px-4 py-2.5 text-sm font-bold transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Abrir mapa
                </a>
              </div>
            </div>
            <iframe
              src={`https://maps.google.com/maps?q=${contactData.location.lat},${contactData.location.lng}&z=16&hl=es&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación en Google Maps - Centro Mecánico Industrial ASHLIAN"
              className="block w-full h-[360px] sm:h-96 border-0"
            />
          </motion.div>

          {/* Preguntas frecuentes */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-deep p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-secondary/10 blur-3xl" />
            {/* Lado izquierdo: presentación y contacto */}
            <div className="relative lg:col-span-4 lg:sticky lg:top-28 self-start">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] text-secondary mb-3">
                <span className="h-0.5 w-6 bg-secondary" />
                Resolvemos tus dudas
              </p>
              <h3 className="text-3xl md:text-4xl font-black text-white leading-tight mb-3">
                Preguntas Frecuentes
              </h3>
              <p className="text-[#C9D1E6] leading-relaxed mb-6">
                Lo que más nos preguntan antes de traer su motor o su pieza al taller.
              </p>

              {ctaCard('hidden lg:block')}
            </div>

            {/* Lado derecho: preguntas */}
            <div className="relative lg:col-span-8 space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                const Icon = faq.icon;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl border border-l-4 transition-colors duration-300 ${
                      isOpen
                        ? 'bg-white/10 border-white/15 border-l-secondary'
                        : 'bg-white/5 border-white/10 border-l-white/10 hover:bg-white/[0.08]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${index}`}
                      className="w-full flex items-center gap-4 p-4 sm:p-5 text-left rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    >
                      <span
                        className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                          isOpen ? 'bg-secondary text-white' : 'bg-secondary/15 text-secondary'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="flex-1 font-bold text-white">{faq.question}</span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                          isOpen
                            ? 'bg-secondary/15 text-secondary rotate-180'
                            : 'bg-white/5 text-white/60'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                    <motion.div
                      id={`faq-${index}`}
                      initial={false}
                      animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 sm:px-5 pb-5 sm:pl-[5.25rem] text-[#C9D1E6] leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  </div>
                );
              })}
              {ctaCard('lg:hidden mt-6')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
