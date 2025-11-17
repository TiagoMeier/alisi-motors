import React, { useState } from 'react';
import { Calendar, Award, Star, Sparkles } from 'lucide-react';

function Historia() {
  const [isVisible, setIsVisible] = useState(true);

  const milestones = [
    {
      year: '2020',
      title: 'Nace el Sueño',
      description: 'En un taller de Malagueño, Córdoba, comienza la misión de recrear una de las leyendas más icónicas del automovilismo.',
      icon: Calendar,
      gradient: 'from-blue-600 to-blue-800',
      image: '/alisi.webp'
    },
    {
      year: '2022',
      title: 'Primer GT40 Completo',
      description: 'Después de años de trabajo meticuloso, nuestro primer GT40 cobra vida. Cada detalle, cada curva, perfectamente ejecutada.',
      icon: Award,
      gradient: 'from-red-600 to-red-800',
      image: '/milescompleto.jpg'
    },
    {
      year: '2024',
      title: 'Reconocimiento Histórico',
      description: 'Horacio Pagani visita nuestro taller. En noviembre, logramos la patente oficial del primer GT40 argentino registrado.',
      icon: Star,
      gradient: 'from-amber-600 to-amber-800',
      image: '/pagani.webp',
      highlight: true
    },
    {
      year: '2025',
      title: 'Miles GT - 24 Unidades',
      description: 'Lanzamos la edición limitada Miles GT. Solo 24 unidades para honrar las 24 horas de Le Mans 1966.',
      icon: Sparkles,
      gradient: 'from-red-700 to-amber-600',
      image: '/volante.webp'
    }
  ];

  return (
    <section id="historia" className="py-20 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-red-700 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-amber-600 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-5xl md:text-7xl font-bold mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="bg-gradient-to-r from-red-700 via-amber-600 to-red-700 bg-clip-text text-transparent">
              Nuestra Historia
            </span>
          </h2>
          <p className={`text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Recreando leyendas del automovilismo mundial
          </p>
        </div>

        {/* Milestone Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto mb-16">
          {milestones.map((milestone, index) => {
            const IconComponent = milestone.icon;
            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-700 hover:shadow-3xl hover:-translate-y-2 ${
                  milestone.highlight ? 'md:col-span-2' : ''
                } ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                style={{ 
                  transitionDelay: `${index * 150}ms`,
                  minHeight: milestone.highlight ? '400px' : '380px'
                }}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={milestone.image}
                    alt={milestone.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${milestone.gradient} opacity-90 group-hover:opacity-85 transition-opacity`}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-between p-8 md:p-10">
                  {/* Year & Icon */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-5 py-2 mb-4">
                        <IconComponent className="text-white" size={20} />
                        <span className="text-white font-bold text-lg">{milestone.year}</span>
                      </div>
                      {milestone.highlight && (
                        <div className="inline-flex items-center gap-2 bg-amber-400/30 backdrop-blur-md border border-amber-400/50 rounded-full px-4 py-1.5 ml-2">
                          <Star className="text-amber-200" size={16} />
                          <span className="text-amber-100 font-bold text-sm">Hito Histórico</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                      {milestone.title}
                    </h3>
                    <p className="text-white/90 text-lg md:text-xl leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            );
          })}
        </div>

        {/* Quote Section */}
        <div className={`mt-16 max-w-4xl mx-auto text-center transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <blockquote className="relative">
            <div className="text-6xl text-red-700 opacity-20 mb-4">"</div>
            <p className="text-2xl md:text-3xl text-gray-800 font-light italic leading-relaxed mb-4">
              Cada GT40 que sale de nuestro taller lleva años de pasión, precisión y el compromiso de mantener viva una leyenda
            </p>
            <div className="text-6xl text-red-700 opacity-20 rotate-180 inline-block">"</div>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export default Historia;