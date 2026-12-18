import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send } from 'lucide-react';
import { serviceOptions, whatsappUrl } from '@/data/contacto';
import { cn } from '@/lib/utils';

const schema = z.object({
  nombre: z.string().trim().min(2, 'Escribe tu nombre'),
  servicio: z.string().min(1, 'Elige un servicio'),
  detalle: z.string().trim().max(120).optional(),
  mensaje: z
    .string()
    .trim()
    .min(10, 'Cuéntanos un poco más (mínimo 10 caracteres)')
    .max(800, 'Máximo 800 caracteres'),
});

type FormValues = z.infer<typeof schema>;

const buildMessage = ({ nombre, servicio, detalle, mensaje }: FormValues) =>
  [
    '*Solicitud de cotización - Sitio web ASHLIAN*',
    '',
    `*Nombre:* ${nombre}`,
    `*Servicio:* ${servicio}`,
    detalle ? `*Vehículo / pieza:* ${detalle}` : null,
    '',
    `*Mensaje:* ${mensaje}`,
  ]
    .filter((line) => line !== null)
    .join('\n');

const fieldClass = (hasError: boolean) =>
  cn(
    'w-full rounded-xl border bg-white px-4 py-3 text-gray-800 placeholder:text-gray-400 transition-colors focus:outline-none focus:ring-2',
    hasError
      ? 'border-red-400 focus:ring-red-200'
      : 'border-primary/15 focus:border-secondary focus:ring-secondary/20'
  );

export default function FormularioCotizacion() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { nombre: '', servicio: '', detalle: '', mensaje: '' },
  });

  const onSubmit = (values: FormValues) => {
    window.open(whatsappUrl(buildMessage(values)), '_blank', 'noopener,noreferrer');
    reset();
  };

  return (
    <form
      id="cotizar"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-white rounded-2xl p-6 md:p-8 border border-primary/10 shadow-lg scroll-mt-24"
    >
      <h3 className="text-2xl font-black text-primary mb-1">Solicita tu cotización</h3>
      <p className="text-gray-600 mb-6 text-sm">
        Completa el formulario y te abriremos WhatsApp con tu mensaje listo para enviar.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="nombre" className="block text-sm font-semibold text-primary mb-1.5">
            Nombre *
          </label>
          <input
            id="nombre"
            type="text"
            autoComplete="name"
            placeholder="Tu nombre"
            aria-invalid={!!errors.nombre}
            className={fieldClass(!!errors.nombre)}
            {...register('nombre')}
          />
          {errors.nombre && <p className="mt-1 text-sm text-red-500">{errors.nombre.message}</p>}
        </div>

        <div>
          <label htmlFor="servicio" className="block text-sm font-semibold text-primary mb-1.5">
            Servicio *
          </label>
          <select
            id="servicio"
            aria-invalid={!!errors.servicio}
            className={fieldClass(!!errors.servicio)}
            {...register('servicio')}
          >
            <option value="">Selecciona un servicio</option>
            {serviceOptions.map(({ group, options }) => (
              <optgroup key={group} label={group}>
                {options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {errors.servicio && (
            <p className="mt-1 text-sm text-red-500">{errors.servicio.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="detalle" className="block text-sm font-semibold text-primary mb-1.5">
            Vehículo o pieza <span className="font-normal text-gray-400">(opcional)</span>
          </label>
          <input
            id="detalle"
            type="text"
            placeholder="Ej.: Toyota Hilux 2015 diésel, eje de bomba, etc."
            className={fieldClass(!!errors.detalle)}
            {...register('detalle')}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="mensaje" className="block text-sm font-semibold text-primary mb-1.5">
            ¿Qué necesitas? *
          </label>
          <textarea
            id="mensaje"
            rows={4}
            placeholder="Describe el problema o el trabajo que necesitas"
            aria-invalid={!!errors.mensaje}
            className={cn(fieldClass(!!errors.mensaje), 'resize-none')}
            {...register('mensaje')}
          />
          {errors.mensaje && <p className="mt-1 text-sm text-red-500">{errors.mensaje.message}</p>}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 px-6 rounded-xl transition-colors"
      >
        <Send className="w-5 h-5" />
        Enviar por WhatsApp
      </button>
      {isSubmitSuccessful && (
        <p role="status" className="mt-3 text-center text-sm text-green-600">
          ¡Listo! Revisa la ventana de WhatsApp y presiona enviar.
        </p>
      )}
    </form>
  );
}
