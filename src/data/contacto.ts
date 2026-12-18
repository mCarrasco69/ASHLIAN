// Contact Information

export const contactData = {
  email: 'ashlian.hn@gmail.com',
  phone: '+504 3206-3910',
  phoneHref: 'tel:+50432063910',
  // Número que recibe los mensajes de WhatsApp (formulario, botón flotante y "Cotizar").
  // Para pruebas, define VITE_WHATSAPP_NUMBER en .env.local (no se sube a git).
  whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) || '50489667649',
  address: {
    street: 'Boulevard Morazán, contiguo a Oriflame, frente a BAC Credomatic',
    city: 'Tegucigalpa',
    state: 'Francisco Morazán',
    zipCode: '',
    country: 'Honduras',
    fullAddress: 'Boulevard Morazán, contiguo a Oriflame, frente a BAC Credomatic, Tegucigalpa',
  },
  hours: {
    weekdays: '8:00 AM - 6:00 PM',
    saturday: '9:00 AM - 2:00 PM',
    sunday: 'Cerrado',
  },
  location: {
    lat: 14.0981372,
    lng: -87.1969148,
    mapUrl: 'https://www.google.com/maps/place/Centro+Mecánico+Industrial+ASHLIAN/@14.0997639,-87.1959928,15z/data=!4m6!3m5!1s0x8f6fa38c052bf5cb:0x409e71ae053c1947!8m2!3d14.0981372!4d-87.1969148!16s%2Fg%2F11krq5tvsh?entry=ttu',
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
      'Reparación de Motores',
      'Rectificación de Motores',
      'Overhaul de Vehículos',
      'Mecánica Especializada',
    ],
  },
  {
    group: 'Industrial',
    options: [
      'Soldadura Técnica',
      'Fabricación de Piezas',
      'Tornería',
      'Fresado',
      'Mantenimiento Industrial',
      'Ingeniería Mecánica',
    ],
  },
  { group: 'Otro', options: ['Otro / No estoy seguro'] },
];
