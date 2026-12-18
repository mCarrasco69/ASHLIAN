import { lazy, Suspense } from 'react';
import Layout from '@/components/layout/Layout';
import Inicio from '@/components/sections/Inicio';
import PorQueElegirnos from '@/components/sections/PorQueElegirnos';
import Nosotros from '@/components/sections/Nosotros';
import Proceso from '@/components/sections/Proceso';
import Servicios from '@/components/sections/Servicios';
import Legal, { type LegalSlug } from '@/pages/Legal';
const LazyGallery = lazy(() => import('@/components/sections/Galeria'));
const LazyContact = lazy(() => import('@/components/sections/Contacto'));

const LEGAL_SLUGS: LegalSlug[] = ['terminos', 'privacidad'];

function App() {
  // Páginas internas: /terminos y /privacidad
  const slug = window.location.pathname.replace(/^\/|\/$/g, '') as LegalSlug;
  if (LEGAL_SLUGS.includes(slug)) {
    return (
      <Layout>
        <Legal slug={slug} />
      </Layout>
    );
  }

  return (
    <Layout>
      <Inicio />
      <Servicios />
      <Proceso />
      <Nosotros />
      <PorQueElegirnos />
      {/* <TrustIndicators />  */}
      <Suspense fallback={<div className="py-20 text-center">Cargando galería...</div>}>
        <LazyGallery />
      </Suspense>
      <Suspense fallback={<div className="py-20 text-center">Cargando contacto...</div>}>
        <LazyContact />
      </Suspense>
    </Layout>
  );
}

export default App;
