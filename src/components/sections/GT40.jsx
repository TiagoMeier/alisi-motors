import React, { useState } from 'react';
import { Gauge, Zap, Settings, Award, CheckCircle } from 'lucide-react';
import { useOnScreen } from '../../hooks/useOnScreen';

function GT40() {
  const [ref, isVisible] = useOnScreen();
  const [activeTab, setActiveTab] = useState('specs');

  const specs = [
    { label: 'Motor', value: 'Ford V8 con el bloc original', icon: Zap },
    { label: 'Potencia', value: '400+ HP @ 6,000 RPM', icon: Gauge },
    { label: 'Torque', value: '500 Nm @ 4,200 RPM', icon: Settings },
    { label: 'Transmisión', value: 'Manual 5 velocidades', icon: Settings },
    { label: 'Peso', value: '1,050 kg (relación 2.6kg/HP)', icon: Award },
    { label: '0-100 km/h', value: '4.2 segundos', icon: Zap },
    { label: 'Velocidad máxima', value: '280+ km/h', icon: Gauge },
    { label: 'Chasis', value: 'Chasis de estructura tubular', icon: Settings }
  ];

  const features = [
    { title: 'Carrocería artesanal', desc: 'Cada panel moldeado a mano con precisión milimétrica' },
    { title: 'Chasis Tubular', desc: 'Estructura de acero cromoly con enchapado' },
    { title: 'Suspensión Deportiva', desc: 'Suspension independiente con Espirales Eibach' },
    { title: 'Sistema de Frenos', desc: 'Discos ventilados delanteros con pinzas Brembo' },
    { title: 'Motor Ford V8', desc: 'Preparado por especialistas con más de 400HP de potencia' },
    { title: 'Interior Racing', desc: 'Replicado casi al 100% del auto original' }
  ];

  const achievements = [
    { year: '1966', title: 'Le Mans 24h', desc: 'Primera victoria del GT40' },
    { year: '1967-1969', title: 'Tricampeón', desc: 'Dominación absoluta en Le Mans' },
    { year: '2019', title: 'Ford v Ferrari', desc: 'La película que revivió la leyenda' }
  ];

  return (
    <section id="gt40" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-5xl md:text-6xl font-bold mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Ford GT40: La Leyenda Renace
          </h2>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            El auto que humilló a Ferrari en Le Mans. El sueño de Henry Ford II hecho realidad. 
            Ahora, recreado con obsesiva precisión en Córdoba, Argentina.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16 max-w-7xl mx-auto">
          {/* Left: Image/Visual */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="relative">
              {/* Main car display */}
              <div className="aspect-square bg-gradient-to-br from-red-700 via-red-600 to-orange-600 rounded-2xl shadow-2xl overflow-hidden relative group">
                <div className="absolute inset-0 bg-black/20"></div>
                <img 
                  src="/milescompleto.jpg" 
                  alt="Ford GT40" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-end flex-col pb-8">
                </div>
              </div>

              {/* Achievements badges */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-4 shadow-lg text-center hover:shadow-xl transition-shadow"
                  >
                    <p className="text-red-700 font-bold text-lg">{achievement.year}</p>
                    <p className="text-gray-900 text-xs font-semibold mt-1">{achievement.title}</p>
                    <p className="text-gray-600 text-xs mt-1">{achievement.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Tabs Content */}
          <div
            className={`transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            {/* Tab Navigation */}
            <div className="flex gap-2 mb-8 bg-gray-100 p-2 rounded-lg">
              <button
                onClick={() => setActiveTab('specs')}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                  activeTab === 'specs' 
                    ? 'bg-red-700 text-white shadow-lg' 
                    : 'bg-transparent text-gray-600 hover:bg-white'
                }`}
              >
                Especificaciones
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                  activeTab === 'features' 
                    ? 'bg-red-700 text-white shadow-lg' 
                    : 'bg-transparent text-gray-600 hover:bg-white'
                }`}
              >
                Características
              </button>
            </div>

            {/* Specs Tab */}
            {activeTab === 'specs' && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Especificaciones Técnicas</h3>
                <div className="grid grid-cols-1 gap-3">
                  {specs.map((spec, index) => {
                    const IconComponent = spec.icon;
                    return (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-white rounded-lg p-4 shadow hover:shadow-lg transition-shadow border-l-4 border-red-700"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                            <IconComponent className="text-red-700" size={20} />
                          </div>
                          <span className="text-gray-700 font-semibold">{spec.label}</span>
                        </div>
                        <span className="text-red-700 font-bold text-right">{spec.value}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Features Tab */}
            {activeTab === 'features' && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Recreación Fiel al Original</h3>
                <p className="text-gray-600 mb-6">
                  Cada GT40 que sale de nuestro taller es el resultado de 2,500+ horas de trabajo artesanal. 
                  No hacemos réplicas: recreamos historia.
                </p>
                <div className="space-y-3">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex gap-4 bg-white rounded-lg p-4 shadow hover:shadow-lg transition-all hover:translate-x-2"
                    >
                      <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={24} />
                      <div>
                        <h4 className="font-bold text-gray-900">{feature.title}</h4>
                        <p className="text-gray-600 text-sm mt-1">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Story Section */}
        <div
          className={`bg-gradient-to-r from-gray-900 to-red-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto shadow-2xl transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">La Historia Detrás del Mito</h3>
              <p className="text-gray-300 mb-4">
                En 1963, Henry Ford II intentó comprar Ferrari. Enzo Ferrari lo rechazó en el último momento, 
                humillando públicamente a Ford. La respuesta fue crear el GT40.
              </p>
              <p className="text-gray-300 mb-4">
                En Le Mans 1966, el GT40 venció a Ferrari. Luego ganó 4 veces consecutivas, 
                escribiendo una de las historias más épicas del automovilismo.
              </p>
              <p className="text-amber-400 font-bold">
                Hoy, esa leyenda vive en cada GT40 que construimos en Malagueño.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h4 className="font-bold text-xl mb-4 text-amber-400">¿Por qué GT40?</h4>
              <p className="text-gray-300 text-sm mb-4">
                El "40" en GT40 representa su altura: exactamente 40 pulgadas (101.6 cm). 
                Fue diseñado para ser lo más bajo y aerodinámico posible, rompiendo los límites 
                de la ingeniería de los años 60.
              </p>
              <div className="flex items-center gap-2 text-sm text-amber-400">
                <Award size={16} />
                <span className="font-semibold">Precisión hasta el último milímetro</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GT40;