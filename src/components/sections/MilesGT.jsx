import React, { useState, useEffect } from 'react';
import { Trophy, Star, Clock, Users, Shield, Sparkles } from 'lucide-react';

function MilesGT() {
  const [isVisible, setIsVisible] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (isVisible && count < 24) {
      const timer = setTimeout(() => setCount(count + 1), 50);
      return () => clearTimeout(timer);
    }
  }, [isVisible, count]);

  const exclusiveFeatures = [
    {
      icon: Star,
      title: 'Personalización Única',
      desc: 'Posibilidad de elegir colores y detalles exclusivos'
    },
    {
      icon: Trophy,
      title: 'Certificado de Autenticidad',
      desc: 'Numeración oficial firmada por el equipo de Alisi Motors'
    },
    {
      icon: Shield,
      title: 'Garantía Premium',
      desc: 'Garantía en motor y transmisión'
    },
    {
      icon: Users,
      title: 'Visita al Taller',
      desc: 'Seguí el proceso de construcción de tu unidad'
    }
  ];

  return (
    <section id="miles-gt" className="relative py-20 bg-gradient-to-br from-gray-900 via-red-950 to-black text-white overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-700 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Hero Header */}
        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 bg-amber-600/20 backdrop-blur-sm border border-amber-600/50 rounded-full px-6 py-3 mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <Sparkles className="text-amber-400" size={20} />
            <span className="text-amber-400 font-bold">EDICIÓN LIMITADA</span>
            <Sparkles className="text-amber-400" size={20} />
          </div>

          <h2
            className={`text-6xl md:text-8xl font-bold mb-6 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="bg-gradient-to-r from-amber-400 via-red-500 to-amber-400 bg-clip-text text-transparent">
              Miles GT
            </span>
          </h2>

          <p className={`text-2xl md:text-3xl text-gray-300 mb-4 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            En Homenaje a Ken Miles
          </p>

          <p className={`text-lg text-gray-400 max-w-3xl mx-auto mb-8 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            El piloto que llevó el GT40 a la gloria en Le Mans 1966. El ingeniero que perfeccionó cada detalle. 
            El héroe olvidado que merece ser recordado por siempre.
          </p>

          {/* Counter */}
          <div className={`inline-block transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}>
            <div className="bg-gradient-to-br from-amber-600 to-red-600 rounded-2xl p-8 md:p-12 shadow-2xl relative">
              <div className="absolute inset-0 bg-black/20 rounded-2xl"></div>
              <div className="relative">
                <div className="text-8xl md:text-9xl font-bold mb-4 tabular-nums">
                  {String(count).padStart(2, '0')}
                </div>
                <div className="text-xl md:text-2xl uppercase tracking-widest font-bold">
                  Unidades Disponibles
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Exclusive Features Grid */}
        <div className={`max-w-5xl mx-auto mb-16 transition-all duration-1000 delay-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h3 className="text-3xl md:text-4xl font-bold mb-8 text-center flex items-center justify-center gap-3">
            <Star className="text-amber-400" size={32} />
            Exclusividad Absoluta
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {exclusiveFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all hover:scale-105"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-2">{feature.title}</h4>
                      <p className="text-gray-400">{feature.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Story */}
        <div className={`bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto transition-all duration-1000 delay-800 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}>
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">¿Por Qué Solo 24 Unidades?</h3>
            <p className="text-gray-300 mb-6 max-w-3xl mx-auto">
              Ken Miles pilotó el GT40 con el número #1 en Le Mans 1966. Ese día, tres GT40 cruzaron 
              la meta juntos en una de las imágenes más icónicas del automovilismo. 24 horas de carrera. 
              24 unidades para honrar esas 24 horas de gloria.
            </p>
            <p className="text-amber-400 font-bold text-xl">
              Cada Miles GT es más que un auto: es un pedazo de historia con tu nombre.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MilesGT;