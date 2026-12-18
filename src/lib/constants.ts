import { companyData } from '@/data/empresa';
import { servicesData } from '@/data/servicios';
import { contactData } from '@/data/contacto';

// App Configuration - Now using centralized data
export const APP_CONFIG = {
  name: companyData.name,
  url: import.meta.env.VITE_APP_URL || 'http://localhost:5173',
  contactEmail: contactData.email,
  contactPhone: contactData.phone,
  tagline: companyData.tagline,
} as const;

// Services - Now using centralized data
export const SERVICES = servicesData
  .filter((service) => service.active)
  .sort((a, b) => a.order - b.order)
  .map((service) => ({
    id: service.id,
    title: service.title,
    description: service.description,
    icon: service.icon,
    slug: service.slug,
  }));

// Navigation - Static configuration
export const NAVIGATION = [
  { name: 'Inicio', href: '#hero' },
  { name: 'Servicios', href: '#services' },
  { name: 'Proceso', href: '#process' },
  { name: 'Nosotros', href: '#about' },
  { name: 'Galería', href: '#gallery' },
] as const;
