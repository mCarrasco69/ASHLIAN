// Contact Information

export const contactData = {
  email: 'contacto@ashlian.com',
  phone: '+504 8966-7649',
  whatsapp: '50489667649',
  address: {
    street: '', // TODO: agregar calle o referencia real
    city: 'Tegucigalpa',
    state: 'Francisco Morazán',
    zipCode: '',
    country: 'Honduras',
    fullAddress: 'Tegucigalpa, Francisco Morazán, Honduras',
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

// Service options for contact form
export const serviceOptions = [
  { value: '', label: 'Selecciona un servicio' },
  { value: 'reparacion-motores', label: 'Reparación de Motores' },
  { value: 'rectificacion-motores', label: 'Rectificación de Motores' },
  { value: 'overhaul-vehiculos', label: 'Overhaul de Vehículos' },
  { value: 'mecanica-automotriz', label: 'Mecánica Automotriz' },
  { value: 'ingenieria-mecanica', label: 'Ingeniería Mecánica Industrial' },
  { value: 'fabricacion-piezas', label: 'Fabricación de Piezas' },
  { value: 'soldadura-tecnica', label: 'Soldadura Técnica' },
  { value: 'otro', label: 'Otro' },
];
