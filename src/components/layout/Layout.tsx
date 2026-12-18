import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import Header from './Header';
import Footer from './Footer';
import BotonWhatsApp from '@/components/ui/BotonWhatsApp';

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

export default function Layout({ children, className = '' }: LayoutProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className={`flex-grow ${className}`}>{children}</main>
        <Footer />
        <BotonWhatsApp />
        <Analytics />
      </div>
    </MotionConfig>
  );
}
