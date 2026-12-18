import { NAVIGATION } from '@/lib/constants';
import { companyData } from '@/data/empresa';
import { contactData } from '@/data/contacto';
import { scrollBehavior } from '@/lib/utils';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: scrollBehavior(),
      });
    }
  };

  return (
    <footer className="bg-primary-deep text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Logo y descripción */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img
                src="/logos/ASHLIAN_Blanco.png"
                alt="ASHLIAN Logo"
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
        </div>

        <div className="border-t border-gray-700 mt-6 pt-4 text-center text-gray-400">
          <p className="text-xs">{companyData.legal.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
