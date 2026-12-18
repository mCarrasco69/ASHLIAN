import { Target, Award, Heart, Lightbulb, Star } from 'lucide-react';
import soladorImg from '@/assets/images/solador.png';

export default function Nosotros() {
  const values = [
    {
      icon: Target,
      title: 'Precisión',
      description: 'Cada motor tratado con exactitud milimétrica',
    },
    {
      icon: Star,
      title: 'Calidad',
      description: 'Estándares premium en cada servicio',
    },
    {
      icon: Heart,
      title: 'Compromiso',
      description: 'Satisfacción garantizada en cada proyecto',
    },
    {
      icon: Lightbulb,
      title: 'Innovación',
      description: 'Tecnología de última generación',
    },
  ];

  return (
    <section id="about" className="py-20 bg-primary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* SECCIÓN 1: Nuestra Historia */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Nuestra Historia</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Más de 15 años de excelencia en soluciones automotrices e industriales
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-gray-200 leading-relaxed text-lg">
                Somos un centro técnico integral único en el mercado, nacido con el propósito de unificar la mecánica automotriz especializada y la ingeniería mecánica industrial bajo un mismo techo.
              </p>
              <p className="text-gray-200 leading-relaxed text-lg">
                Nos especializamos en ofrecer soluciones dobles en un solo lugar: desde el diagnóstico y la reparación completa de motores y vehículos, hasta el diseño, soldadura y fabricación a medida de piezas industriales en diversos materiales.
              </p>
              <p className="text-gray-200 leading-relaxed text-lg">
                Nos esforzamos por brindar a conductores particulares y empresas un servicio técnico de excelencia, donde la precisión de la manufactura industrial y el cuidado automotriz se unen para ahorrarle tiempo, garantizar su seguridad y optimizar el rendimiento de sus equipos e inversiones.
              </p>
              <p className="text-gray-200 leading-relaxed text-lg">
                Somos especialistas en reparación, rectificación y overhaul de motores, brindando una solución completa y garantizada para nuestros clientes.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <img
                src={soladorImg}
                alt="Taller ASHLIAN"
                className="w-full h-80 object-cover rounded-xl mb-4"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              {/* <div className="bg-white/10 rounded-lg p-4 text-center">
                <p className="font-semibold text-white">Taller Integral ASHLIAN</p>
                <p className="text-sm text-gray-300">Tegucigalpa, Honduras</p>
              </div> */}
            </div>
          </div>
        </div>

        {/* SECCIÓN 2: Misión y Visión */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Misión y Visión</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-2xl font-black">Misión</h3>
              </div>
              <p className="text-gray-200 leading-relaxed">
                Brindar una solución integral de alta calidad en mecánica automotriz e ingeniería industrial en un solo lugar. Nos dedicamos a la reparación especializada de motores, al mantenimiento vehicular y a la fabricación personalizada de piezas industriales con soldadura técnica, garantizando la confianza, precisión y optimización de tiempo para nuestros clientes.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-2xl font-black">Visión</h3>
              </div>
              <p className="text-gray-200 leading-relaxed">
                Consolidarnos como el taller integral de referencia en la región, reconocido por nuestra excelencia técnica al resolver cualquier necesidad automotriz e industrial bajo un mismo techo, distinguiéndonos por la rapidez del servicio, la calidad de nuestros materiales y la precisión en el diseño de componentes.
              </p>
            </div>
          </div>
        </div>

        {/* SECCIÓN 3: Nuestros Valores */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Nuestros Valores</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20 hover:border-white/40 transition-all duration-300">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-secondary" />
                </div>
                <h4 className="font-black mb-2">{value.title}</h4>
                <p className="text-gray-300 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SECCIÓN 4: Origen del Nombre */}
        <div className="mb-20">
          <div className="bg-gradient-to-br from-secondary/20 to-primary/20 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/20">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Texto y explicación */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Heart className="w-8 h-8 text-secondary" />
                    <h3 className="text-3xl font-black">Origen del Nombre</h3>
                  </div>
                  <p className="text-gray-200 text-lg leading-relaxed mb-6">
                    ASHLIAN nace de la unión de los nombres de nuestros tres hijos, Ashley ,Liam ,Angel representando la visión familiar, el compromiso y los valores que dieron origen al taller.
                  </p>
                  <div className="flex flex-col items-center justify-center gap-2 md:gap-4 text-gray-300">
                    <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
                      <span className="text-secondary font-bold text-sm md:text-base">Ashley</span>
                      <span className="text-xl md:text-2xl">+</span>
                      <span className="text-secondary font-bold text-sm md:text-base">Liam</span>
                      <span className="text-xl md:text-2xl">+</span>
                      <span className="text-secondary font-bold text-sm md:text-base">Angel</span>
                    </div>
                    <span className="text-xl md:text-2xl">=</span>
                    <span className="text-2xl md:text-3xl font-black text-white">ASHLIAN</span>
                  </div>
                </div>

                {/* Visual del nombre */}
                <div className="text-center lg:text-right">
                  <div className="text-4xl md:text-8xl font-black text-secondary mb-4 hover:scale-105 transition-transform duration-300 cursor-default">
                    ASHLIAN
                  </div>
                  <div className="flex justify-center lg:justify-end gap-4">
                    <div className="bg-secondary/20 rounded-lg px-4 py-2">
                      <span className="text-secondary font-bold">ASH</span>
                    </div>
                    <div className="bg-secondary/20 rounded-lg px-4 py-2">
                      <span className="text-secondary font-bold">LI</span>
                    </div>
                    <div className="bg-secondary/20 rounded-lg px-4 py-2">
                      <span className="text-secondary font-bold">AN</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
