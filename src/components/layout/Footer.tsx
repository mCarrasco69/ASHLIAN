import { NAVIGATION } from '@/lib/constants';
import { companyData } from '@/data/empresa';
import { contactData } from '@/data/contacto';
import { scrollBehavior } from '@/lib/utils';
import { Mail, Phone, MapPin, Clock, ExternalLink } from 'lucide-react';
import { whatsappUrl } from '@/data/contacto';

const INTEREST_LINKS = [
  { label: 'Ubicación en Google Maps', href: contactData.location.mapUrl },
  { label: 'Escríbenos por WhatsApp', href: whatsappUrl('Hola, vengo del sitio web de ASHLIAN') },
  { label: 'NHTSA: seguridad vial y llamados a revisión', href: 'https://www.nhtsa.gov/es' },
  {
    label: 'Cómo funciona un motor de combustión',
    href: 'https://es.wikipedia.org/wiki/Motor_de_combusti%C3%B3n_interna',
  },
  { label: 'Qué es la soldadura', href: 'https://es.wikipedia.org/wiki/Soldadura' },
];

export default function Footer() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (!element) {
      // Página interna: volver al inicio en esa sección
      window.location.assign(`/${href}`);
      return;
    }
    const headerOffset = 80;
    const offsetPosition = element.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: offsetPosition, behavior: scrollBehavior() });
  };

  return (
    <footer className="bg-primary-deep text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img
                src="/logos/ASHLIAN_Blanco.png"
                alt="Logotipo de ASHLIAN"
                className="h-10 w-auto mb-3"
              />
            </div>
            {/* <h3 className="text-2xl font-black mb-4">{companyData.name}</h3> */}
            <p className="text-gray-300 mb-3 leading-relaxed text-sm">{companyData.tagline}</p>
            {/* <p className="text-gray-400 text-sm leading-relaxed">{companyData.description}</p> */}
          </div>

          {/* Navegación */}
          <div>
            <h4 className="text-base font-bold mb-3 text-secondary">Navegación</h4>
            <ul className="space-y-2">
              {[...NAVIGATION, { name: 'Contacto', href: '#contact' }].map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => handleScroll(e, item.href)}
                    className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300 inline-block"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto (redes sociales retiradas temporalmente; ver historial de git) */}
          <div>
            <h4 className="text-base font-bold mb-3 text-secondary">Contacto</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <a
                  href={contactData.phoneHref}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-secondary flex-shrink-0" />
                  {contactData.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactData.email}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-secondary flex-shrink-0" />
                  {contactData.email}
                </a>
              </li>
              <li>
                <a
                  href={contactData.location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 text-secondary flex-shrink-0" />
                  {contactData.address.fullAddress}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-secondary flex-shrink-0" />
                Lun–Vie {contactData.hours.weekdays} · Sáb {contactData.hours.saturday}
              </li>
            </ul>
          </div>

          {/* Enlaces de interés */}
          <div>
            <h4 className="text-base font-bold mb-3 text-secondary">Enlaces de interés</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              {INTEREST_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-gray-400">
          <p className="text-xs">{companyData.legal.copyright}</p>
          <nav aria-label="Páginas legales" className="flex gap-5 text-xs">
            <a href="/terminos" className="hover:text-white transition-colors">
              Términos de uso
            </a>
            <a href="/privacidad" className="hover:text-white transition-colors">
              Aviso de privacidad
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
