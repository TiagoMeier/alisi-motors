import React, { useState, useEffect } from 'react';
import { ChevronDown, Zap, Trophy, Clock } from 'lucide-react';
import Button from '../ui/Button';

function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [unitsLeft, setUnitsLeft] = useState(24);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background with Parallax */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-red-950">
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h60v60H0z' fill='none'/%3E%3Cpath d='M0 0h1v60H0zM0 0h60v1H0z' fill='%23dc2626'/%3E%3C/svg%3E")`,
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
          }}
        />
        
        {/* Gradient Orbs */}
        <div 
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-red-700/30 rounded-full filter blur-[120px] animate-pulse"
          style={{ transform: `translate(${mousePosition.x * 2}px, ${mousePosition.y * 2}px)` }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-amber-600/20 rounded-full filter blur-[100px] animate-pulse"
          style={{ 
            transform: `translate(${-mousePosition.x * 1.5}px, ${-mousePosition.y * 1.5}px)`,
            animationDelay: '1s'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="text-center text-white">
          <div className="mb-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative inline-block mb-8">
              {/* Glowing effect */}
              <div className="absolute inset-0 bg-red-700/30 rounded-full filter blur-3xl animate-pulse"></div>
              <div className="relative w-40 h-40 mx-auto bg-gradient-to-br from-red-700 to-red-900 rounded-full flex items-center justify-center shadow-2xl border-4 border-red-500/30">
                <img 
                  src="/logo.png" 
                  alt="Logo" 
                  className="w-32 h-32 object-contain"
                />
              </div>
            </div>

            <h1 
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold mb-6 leading-none"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              <span className="block bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
                ALISI MOTORS
              </span>
            </h1>

            <div className="space-y-2 mb-6">
              <p className="text-xl md:text-2xl text-gray-300">
                Malagueño, Córdoba — Argentina
              </p>
              <p className="text-2xl md:text-3xl font-bold text-transparent bg-gradient-to-r from-amber-400 via-red-500 to-amber-400 bg-clip-text">
                Recreación del Legendario Ford GT40
              </p>
            </div>
          </div>

          {/* Stats Bar */}
          <div 
            className="grid grid-cols-3 gap-4 max-w-4xl mx-auto mb-12 animate-fade-in"
            style={{ animationDelay: '0.4s' }}
          >
            {[
              { icon: Clock, value: '250+', label: 'Horas/Unidad' },
              { icon: Trophy, value: unitsLeft, label: 'Unidades' },
              { icon: Zap, value: '400+', label: 'HP de Potencia' }
            ].map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div 
                  key={index}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all hover:scale-105"
                >
                  <IconComponent className="text-red-500 mx-auto mb-2" size={24} />
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in"
            style={{ animationDelay: '0.6s' }}
          >
            <Button 
              onClick={() => scrollToSection('miles-gt')}
              className="group relative overflow-hidden bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white px-8 py-4 text-lg shadow-2xl hover:shadow-red-500/50 transform hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Trophy size={20} />
                Miles GT
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </Button>

            <Button
              variant="outline"
              onClick={() => scrollToSection('gt40')}
              className="border-2 border-white/30 text-white hover:bg-white hover:text-gray-900 backdrop-blur-sm px-8 py-4 text-lg"
            >
              Especificaciones
            </Button>
          </div>

          {/* Scroll Indicator */}
          <a
            href="#historia"
            className="inline-flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-all animate-bounce"
            aria-label="Scroll to content"
            style={{ animationDelay: '0.8s' }}
          >
            <span className="text-sm uppercase tracking-wider">Descubrí más</span>
            <ChevronDown size={32} />
          </a>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </section>
  );
}

export default Hero;