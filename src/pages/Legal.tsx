import { useEffect } from 'react';
import { ArrowLeft, FileText, ShieldCheck } from 'lucide-react';
import { contactData } from '@/data/contacto';

type Section = { title: string; body: string[] };

const UPDATED = '18 de diciembre de 2026';

const terminos: Section[] = [
  {
    title: '1. Aceptación',
    body: [
      'Al usar este sitio web aceptas estos términos de uso. Si no estás de acuerdo con ellos, te pedimos no utilizar el sitio.',
    ],
  },
  {
    title: '2. Propósito del sitio',
    body: [
      'Este sitio presenta los servicios de ASHLIAN Centro Mecánico Industrial (mecánica automotriz, rectificación, soldadura y fabricación de piezas) y permite solicitar cotizaciones por WhatsApp.',
      'El sitio es informativo: no realiza ventas ni cobros en línea.',
    ],
  },
  {
    title: '3. Cotizaciones',
    body: [
      'Las solicitudes enviadas desde el formulario o el botón de WhatsApp no constituyen un contrato ni un precio final.',
      'El precio y el tiempo de entrega se confirman después de revisar el vehículo, el motor o la pieza, y todo trabajo se inicia solo con la autorización del cliente.',
    ],
  },
  {
    title: '4. Garantía',
    body: [
      'Los trabajos realizados cuentan con garantía de 6 a 12 meses según el tipo de servicio. Las condiciones específicas se indican por escrito en cada cotización.',
      'La garantía no cubre daños causados por mal uso, accidentes, falta de mantenimiento o reparaciones hechas por terceros.',
    ],
  },
  {
    title: '5. Contenido e imágenes',
    body: [
      'Los textos, el logotipo y las fotografías de trabajos pertenecen a ASHLIAN y no pueden usarse con fines comerciales sin autorización.',
      'La información del sitio puede actualizarse sin previo aviso.',
    ],
  },
  {
    title: '6. Enlaces externos',
    body: [
      'El sitio incluye enlaces a otros sitios (por ejemplo, Google Maps o WhatsApp). ASHLIAN no es responsable del contenido ni de las políticas de esos sitios.',
    ],
  },
  {
    title: '7. Legislación aplicable',
    body: ['Estos términos se rigen por las leyes de la República de Honduras.'],
  },
];

const privacidad: Section[] = [
  {
    title: '1. Responsable',
    body: [
      `ASHLIAN Centro Mecánico Industrial, ubicado en ${contactData.address.fullAddress}, es responsable del tratamiento de los datos que compartes a través de este sitio.`,
    ],
  },
  {
    title: '2. Datos que recopilamos',
    body: [
      'Solo recopilamos los datos que tú decides enviarnos al solicitar una cotización: nombre, servicio de interés, vehículo o pieza y la descripción de tu necesidad.',
      'Estos datos se envían directamente a nuestro WhatsApp; el sitio no los guarda en ninguna base de datos.',
    ],
  },
  {
    title: '3. Para qué los usamos',
    body: [
      'Usamos tus datos únicamente para responder tu consulta, preparar la cotización y dar seguimiento al servicio solicitado.',
      'No vendemos ni compartimos tus datos con terceros con fines comerciales.',
    ],
  },
  {
    title: '4. Estadísticas de visitas',
    body: [
      'Usamos una herramienta de estadísticas (Vercel Web Analytics) que mide visitas de forma anónima: páginas vistas, país y tipo de dispositivo. No usa cookies ni identifica a las personas.',
    ],
  },
  {
    title: '5. Pagos',
    body: ['El sitio no solicita ni procesa datos de tarjetas ni pagos en línea.'],
  },
  {
    title: '6. Tus derechos',
    body: [
      `Puedes pedirnos en cualquier momento que corrijamos o eliminemos los datos que nos enviaste, escribiendo a ${contactData.email} o llamando al ${contactData.phone}.`,
    ],
  },
  {
    title: '7. Cambios a este aviso',
    body: [
      'Podemos actualizar este aviso. La fecha de la última actualización aparece al inicio de esta página.',
    ],
  },
];

const PAGES = {
  terminos: { title: 'Términos de uso', icon: FileText, sections: terminos },
  privacidad: { title: 'Aviso de privacidad', icon: ShieldCheck, sections: privacidad },
} as const;

export type LegalSlug = keyof typeof PAGES;

export default function Legal({ slug }: { slug: LegalSlug }) {
  const page = PAGES[slug];
  const Icon = page.icon;

  useEffect(() => {
    document.title = `${page.title} | ASHLIAN`;
    window.scrollTo(0, 0);
  }, [page.title]);

  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-deep pt-32 pb-14 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al inicio
          </a>
          <div className="flex items-center gap-4">
            <span className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center flex-shrink-0">
              <Icon className="w-7 h-7" />
            </span>
            <div>
              <h1 className="text-3xl md:text-5xl font-black">{page.title}</h1>
              <p className="text-white/60 text-sm mt-1">Última actualización: {UPDATED}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-8">
          {page.sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-xl font-black text-primary mb-2">{s.title}</h2>
              {s.body.map((p) => (
                <p key={p} className="text-muted leading-relaxed text-justify mb-2">
                  {p}
                </p>
              ))}
            </div>
          ))}
          <p className="text-sm text-muted border-t border-line pt-6">
            ¿Tienes dudas sobre este documento? Escríbenos a{' '}
            <a href={`mailto:${contactData.email}`} className="text-secondary font-semibold">
              {contactData.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
