import { useState, useEffect } from 'react';
import { NAVIGATION } from '@/lib/constants';
import { useScroll } from '@/hooks/useScroll';
import { MessageCircle } from 'lucide-react';

export default function Header() {
  const isScrolled = useScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Detectar sección activa al hacer scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = [...NAVIGATION.map((item) => item.href.replace('#', '')), 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="hover:opacity-80 transition-opacity">
              {/* Logo para móvil */}
              <img
                src={
                  isScrolled
                    ? '/logos/ASHLIAN_Simplificado 02.png'
                    : '/logos/ASHLIAN_Simplificado 03.png'
                }
                alt="ASHLIAN Logo"
                className="h-12 md:hidden w-auto"
              />
              {/* Logo para escritorio */}
              <img
                src={
                  isScrolled ? '/logos/ASHLIAN_Full Color.png' : '/logos/ASHLIAN_Blanco Naranja.png'
                }
                alt="ASHLIAN Logo"
                className="hidden md:block h-12 md:h-14 w-auto"
              />
            </a>
          </div>
          {/* Navegación de escritorio */}
          <div className="hidden md:flex items-center gap-4">
            <nav className="flex space-x-5 items-end">
              {NAVIGATION.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  const targetId = item.href.replace('#', '');
                  const element = document.getElementById(targetId);
                  if (element) {
                    const headerOffset = 80;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth',
                    });
                    setActiveSection(targetId);
                  }
                };
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={handleClick}
                    className={`${
                      isScrolled ? 'text-primary' : 'text-white'
                    } ${isScrolled ? 'hover:text-primary' : 'hover:text-white'} transition-colors font-semibold relative group`}
                  >
                    {item.name}
                    <span
                      className={`absolute bottom-0 left-0 w-full h-0.5 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                        isActive ? 'scale-x-100' : ''
                      } ${!isScrolled ? 'bg-white group-hover:bg-white' : 'bg-primary'}`}
                    />
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById('contact');
                  if (element) {
                    const headerOffset = 80;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth',
                    });
                    setActiveSection('contact');
                  }
                }}
                className={`${
                  isScrolled ? 'text-primary' : 'text-white'
                } ${isScrolled ? 'hover:text-primary' : 'hover:text-white'} transition-colors font-semibold relative group`}
              >
                Contacto
                <span
                  className={`absolute bottom-0 left-0 w-full h-0.5 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                    activeSection === 'contact' ? 'scale-x-100' : ''
                  } ${!isScrolled ? 'bg-white group-hover:bg-white' : 'bg-primary'}`}
                />
              </a>
            </nav>
            <a
              href="#cotizar"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-bold text-white shadow-md transition-colors hover:bg-secondary-dark lg:px-5"
            >
              <MessageCircle className="w-4 h-4" />
              Cotizar
            </a>
          </div>

          {/* Botones móviles: Cotizar + menú */}
          <div className="md:hidden flex items-center gap-2">
            <a
              href="#cotizar"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-bold text-white shadow-md transition-colors hover:bg-secondary-dark"
            >
              <MessageCircle className="w-4 h-4" />
              Cotizar
            </a>
            <button
              className={`md:hidden p-2 rounded-md text-secondary hover:text-primary`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden py-4 border-t border-gray-200 bg-white"
            role="navigation"
            aria-label="Menú móvil"
          >
            <nav className="flex flex-col space-y-4 px-4">
              {NAVIGATION.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  const targetId = item.href.replace('#', '');
                  const element = document.getElementById(targetId);
                  if (element) {
                    const headerOffset = 80;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth',
                    });
                    setActiveSection(targetId);
                    setMobileMenuOpen(false);
                  }
                };
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={handleClick}
                    className={`text-gray-700 hover:text-primary transition-colors font-semibold relative ${
                      isActive ? 'text-primary' : ''
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-primary rounded-full -ml-2" />
                    )}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById('contact');
                  if (element) {
                    const headerOffset = 80;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth',
                    });
                    setActiveSection('contact');
                  }
                  setMobileMenuOpen(false);
                }}
                className={`text-gray-700 hover:text-primary transition-colors font-semibold relative ${
                  activeSection === 'contact' ? 'text-primary' : ''
                }`}
              >
                Contacto
                {activeSection === 'contact' && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-primary rounded-full -ml-2" />
                )}
              </a>
            </nav>
          </div>
        )}
      </div>
      {/* Animated orange line */}
      <div className="h-1 bg-secondary overflow-hidden">
        <div className="h-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-loading" />
      </div>
    </header>
  );
}
