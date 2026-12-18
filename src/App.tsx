import { lazy, Suspense } from 'react';
import Layout from '@/components/layout/Layout';
import Inicio from '@/components/sections/Inicio';
import PorQueElegirnos from '@/components/sections/PorQueElegirnos';
import Nosotros from '@/components/sections/Nosotros';
import Proceso from '@/components/sections/Proceso';
import Servicios from '@/components/sections/Servicios';
const LazyGallery = lazy(() => import('@/components/sections/Galeria'));
const LazyContact = lazy(() => import('@/components/sections/Contacto'));

function App() {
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
