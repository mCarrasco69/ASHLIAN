import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAVIGATION } from '@/lib/constants';
import { useScroll } from '@/hooks/useScroll';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [...NAVIGATION, { name: 'Contacto', href: '#contact' }] as const;
const HEADER_OFFSET = 72;

const scrollToSection = (href: string) => {
  const id = href.replace('#', '');
  const element = document.getElementById(id);
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({ top, behavior: 'smooth' });
};

export default function Header() {
  const isScrolled = useScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Sección activa: la que ocupa el centro de la pantalla
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.href.slice(1))).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => observer.observe(section));

    // Galería y contacto se cargan después: observarlos cuando aparezcan
    const mutation = new MutationObserver(() => {
      NAV_ITEMS.forEach((item) => {
        const el = document.getElementById(item.href.slice(1));
        if (el && !sections.includes(el)) {
          sections.push(el);
          observer.observe(el);
        }
      });
    });
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, []);

  // Menú móvil: bloquear scroll y cerrar con Escape
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    // Liberar el scroll antes de desplazarse (el menú móvil lo bloquea)
    document.body.style.overflow = '';
    setMenuOpen(false);
    setActiveSection(href.slice(1));
    // Esperar a que el menú se cierre y libere el scroll
    window.setTimeout(() => scrollToSection(href), 50);
  };

  // Fondo sólido al hacer scroll o con el menú abierto
  const solid = isScrolled || menuOpen;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        solid
          ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(33,45,87,0.08)]'
          : 'bg-gradient-to-b from-primary-950/60 to-transparent'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            'flex items-center justify-between transition-all duration-300',
            isScrolled ? 'h-16' : 'h-16 md:h-20'
          )}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex-shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            aria-label="ASHLIAN, ir al inicio"
          >
            <img
              src={
                solid ? '/logos/ASHLIAN_Simplificado 02.png' : '/logos/ASHLIAN_Simplificado 03.png'
              }
              alt="ASHLIAN"
              className="h-11 w-auto md:hidden"
            />
            <img
              src={solid ? '/logos/ASHLIAN_Full Color.png' : '/logos/ASHLIAN_Blanco Naranja.png'}
              alt="ASHLIAN Centro Mecánico Industrial"
              className={cn(
                'hidden md:block w-auto transition-all duration-300',
                isScrolled ? 'h-10' : 'h-12'
              )}
            />
          </a>

          {/* Navegación de escritorio */}
          <nav aria-label="Navegación principal" className="hidden md:block">
            <ul className="flex items-center gap-1 lg:gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'relative block px-3 py-2 rounded-lg font-semibold transition-colors',
                        'focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary',
                        solid
                          ? isActive
                            ? 'text-secondary'
                            : 'text-primary hover:text-secondary'
                          : isActive
                            ? 'text-white'
                            : 'text-white/80 hover:text-white'
                      )}
                    >
                      {item.name}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-secondary"
                          transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Botón de menú móvil */}
          <button
            type="button"
            className={cn(
              'md:hidden relative w-11 h-11 rounded-xl flex items-center justify-center transition-colors',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary',
              solid ? 'text-primary hover:bg-primary/5' : 'text-white hover:bg-white/10'
            )}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span className="sr-only">Menú</span>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn(
                  'absolute left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-current transition-all duration-300',
                  i === 0 && (menuOpen ? 'top-1/2 rotate-45' : 'top-[14px]'),
                  i === 1 && (menuOpen ? 'top-1/2 opacity-0' : 'top-1/2'),
                  i === 2 && (menuOpen ? 'top-1/2 -rotate-45' : 'top-[28px]')
                )}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Menú móvil"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="md:hidden overflow-hidden bg-white border-t border-primary/10"
          >
            <ul className="container mx-auto px-4 py-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-semibold transition-colors',
                        'focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary',
                        isActive
                          ? 'bg-secondary/10 text-secondary'
                          : 'text-primary hover:bg-primary/5'
                      )}
                    >
                      {item.name}
                      {isActive && <span className="w-2 h-2 rounded-full bg-secondary" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden absolute inset-x-0 top-full h-screen bg-primary-950/40"
          />
        )}
      </AnimatePresence>

      {/* Línea de marca */}
      <div className="h-1 bg-secondary" />
    </header>
  );
}
