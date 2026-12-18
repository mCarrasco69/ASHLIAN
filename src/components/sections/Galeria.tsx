import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand, ArrowRight } from 'lucide-react';
import { galleryData, categories } from '@/data/galeria';
import { cn } from '@/lib/utils';

export default function Galeria() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === 'Todos'
      ? galleryData
      : galleryData.filter((item) => item.category === selectedCategory);

  const current = openIndex !== null ? filtered[openIndex] : null;

  const close = useCallback(() => setOpenIndex(null), []);
  const go = useCallback(
    (step: number) =>
      setOpenIndex((i) => (i === null ? i : (i + step + filtered.length) % filtered.length)),
    [filtered.length]
  );

  // Teclado y bloqueo de scroll mientras el visor está abierto
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [openIndex, close, go]);

  const onSwipe = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  return (
    <section id="gallery" className="py-20 bg-primary-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Encabezado */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Galería de Trabajos</h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Trabajos reales hechos en nuestro taller
          </p>
        </div>

        {/* Filtros */}
        <div
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
          role="group"
          aria-label="Filtrar por categoría"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={cn(
                'px-5 py-2 rounded-full text-sm sm:text-base font-semibold transition-colors',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary',
                selectedCategory === category
                  ? 'bg-secondary text-white shadow-lg'
                  : 'bg-white/10 text-white border border-white/20 hover:border-white/50'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Mosaico */}
        <motion.ul
          layout
          className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[150px] sm:auto-rows-[200px] lg:auto-rows-[210px] gap-3 sm:gap-4 max-w-7xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => {
              const featured = index === 0 && filtered.length > 4;
              return (
                <motion.li
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className={cn(featured && 'col-span-2 row-span-2')}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(index)}
                    className="group relative block w-full h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    aria-label={`Ver foto: ${item.title}`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-950/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                      <span className="inline-block mb-1 rounded-full bg-secondary px-2 py-0.5 text-[10px] sm:text-xs font-bold text-white">
                        {item.category}
                      </span>
                      <p
                        className={cn(
                          'font-black text-white leading-tight',
                          featured ? 'text-lg sm:text-2xl' : 'text-sm sm:text-base'
                        )}
                      >
                        {item.title}
                      </p>
                    </div>
                    <span className="absolute top-3 right-3 rounded-full bg-black/40 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand className="w-4 h-4" />
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        {/* Llamada a la acción */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-center">
          <p className="text-white text-lg font-semibold">¿Tienes un trabajo parecido?</p>
          <a
            href="#cotizar"
            className="group inline-flex items-center gap-2 rounded-full bg-secondary hover:bg-secondary-dark px-6 py-3 font-bold text-white transition-colors"
          >
            Cotízalo
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Visor */}
      <AnimatePresence>
        {current && openIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-primary-950/95 backdrop-blur-sm flex flex-col"
            onClick={close}
          >
            {/* Barra superior */}
            <div
              className="flex items-center justify-between px-4 py-3 text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-sm font-semibold text-white/70">
                {openIndex + 1} de {filtered.length}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Cerrar"
                className="rounded-full bg-white/10 p-2 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Imagen */}
            <div className="relative flex-1 min-h-0 flex items-center justify-center px-4 sm:px-16">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.3}
                  onDragEnd={onSwipe}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[calc(100dvh-13rem)] max-w-full w-auto h-auto rounded-xl object-contain shadow-2xl cursor-grab active:cursor-grabbing select-none"
                  draggable={false}
                />
              </AnimatePresence>

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      go(-1);
                    }}
                    aria-label="Foto anterior"
                    className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      go(1);
                    }}
                    aria-label="Foto siguiente"
                    className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Descripción */}
            <div
              className="mx-auto w-full max-w-3xl px-4 py-5 text-center text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="inline-block mb-2 rounded-full bg-secondary px-3 py-0.5 text-xs font-bold">
                {current.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-black mb-1">{current.title}</h3>
              <p className="text-white/75">{current.description}</p>
              <p className="sm:hidden mt-3 text-xs text-white/50">Desliza para ver más fotos</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
