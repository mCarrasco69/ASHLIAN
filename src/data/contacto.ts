// Contact Information

export const contactData = {
  email: 'contacto@ashlian.com',
  phone: '+504 8966-7649',
  phoneHref: 'tel:+50489667649',
  // Número que recibe los mensajes de WhatsApp (formulario, botón flotante y "Cotizar").
  // Para pruebas, define VITE_WHATSAPP_NUMBER en .env.local (no se sube a git).
  whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) || '50489667649',
  address: {
    street: '', // TODO: agregar calle o referencia real
    city: 'Tegucigalpa',
    state: 'Francisco Morazán',
    zipCode: '',
    country: 'Honduras',
    fullAddress: 'Tegucigalpa, Francisco Morazán, Honduras',
  },
  hours: {
    weekdays: '8:00 a. m. – 6:00 p. m.',
    saturday: '9:00 a. m. – 2:00 p. m.',
    sunday: 'Cerrado',
  },
  location: {
    lat: 14.0981372,
    lng: -87.1969148,
    mapUrl:
      'https://www.google.com/maps/place/Centro+Mecánico+Industrial+ASHLIAN/@14.0997639,-87.1959928,15z/data=!4m6!3m5!1s0x8f6fa38c052bf5cb:0x409e71ae053c1947!8m2!3d14.0981372!4d-87.1969148!16s%2Fg%2F11krq5tvsh?entry=ttu',
  },
};

/** Enlace de WhatsApp al número configurado, con el mensaje ya escrito. */
export const whatsappUrl = (text?: string) =>
  `https://wa.me/${contactData.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// Opciones del formulario de cotización
export const serviceOptions = [
  {
    group: 'Automotriz',
    options: [
      'Reparación de motores',
      'Rectificación de motores',
      'Overhaul de vehículos',
      'Mecánica especializada',
    ],
  },
  {
    group: 'Industrial',
    options: [
      'Soldadura técnica',
      'Fabricación de piezas',
      'Tornería',
      'Fresado',
      'Mantenimiento industrial',
      'Ingeniería mecánica',
    ],
  },
  { group: 'Otro', options: ['Otro / no estoy seguro'] },
];
