import React, { useState } from 'react';
import { X, ZoomIn, Camera } from 'lucide-react';

function Gallery() {
  const [isVisible, setIsVisible] = useState(true);
  const [lightbox, setLightbox] = useState(null);

  const images = [
    { 
      id: 1, 
      title: 'GT40 Verde', 
      category: 'GT40',
      description: 'GT40 Replica con livery clásico de Le Mans en nuestro taller',
      image: '/gallery/verde.webp'
    },
    { 
      id: 2, 
      title: 'GT40 Amarillo', 
      category: 'GT40',
      description: 'Replica GT40 en color amarillo vibrante con detalles racing',
      image: '/gallery/foto1.webp'
    },
    { 
      id: 3, 
      title: 'GT40 Amarillo', 
      category: 'GT40',
      description: 'GT40 en rojo racing con líneas blancas características',
      image: '/gallery/foto2.webp'
    },
    { 
      id: 4, 
      title: 'GT40 Amarillo', 
      category: 'GT40',
      description: 'Interior racing con volante Momo y asientos deportivos',
      image: '/gallery/foto3.webp'
    },
    { 
      id: 5, 
      title: 'Centro de Control', 
      category: 'Interior',
      description: 'Instrumental completo con medidores Stack de competición',
      image: '/gallery/foto4.webp'
    },
    { 
      id: 6, 
      title: 'Paneles de puertas', 
      category: 'Interior',
      description: 'Interior de las puertas',
      image: '/gallery/foto5.webp'
    },
    { 
      id: 7, 
      title: 'Volante y Tablero', 
      category: 'GT40',
      description: 'Volante Personalizado y tablero con medidores',
      image: '/gallery/foto6.webp'
    },
    { 
      id: 8, 
      title: 'Vista Trasera GT40 Azul', 
      category: 'GT40',
      description: 'Trasera icónica del GT40 ya patentado en Argentina',
      image: '/gallery/trasera.webp'
    },
    { 
      id: 9, 
      title: 'GT40 Azul Patentado', 
      category: 'GT40',
      description: 'Réplica GT40 con patente argentina',
      image: '/gallery/patente.webp'
    }
  ];

  const categories = ['Todos', 'GT40', 'Interior'];
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredImages = activeCategory === 'Todos' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <section id="galeria" className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-600 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className={`text-5xl md:text-6xl font-bold mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Galería de Proyectos
          </h2>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto mb-8 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Cada imagen cuenta la historia de precisión, pasión y perfeccionismo que define nuestro trabajo.
          </p>

          {/* Category filters */}
          <div className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveCategory(category)}
                className={`px-8 py-3 rounded-full font-bold text-lg transition-all ${
                  activeCategory === category
                    ? 'bg-red-700 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Uniforme - Todas del mismo tamaño */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-16">
          {filteredImages.map((img, index) => (
            <div
              key={img.id}
              onClick={() => setLightbox(img)}
              className={`group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="relative aspect-[4/3] bg-gradient-to-br from-red-700 via-gray-800 to-gray-900 overflow-hidden">
                {/* Image */}
                <img 
                  src={img.image} 
                  alt={img.title}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-70 group-hover:opacity-85 transition-opacity duration-300"></div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  {/* Category badge */}
                  <span className="text-amber-400 text-xs font-bold uppercase bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full mb-3 w-fit tracking-wider">
                    {img.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-white text-xl font-bold mb-2 leading-tight">
                    {img.title}
                  </h3>

                  {/* Description - visible on hover */}
                  <p className="text-white/90 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    {img.description}
                  </p>
                </div>

                {/* Zoom icon on hover */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-red-700/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-0 group-hover:scale-100 transition-all duration-300 shadow-lg">
                  <ZoomIn className="text-white" size={22} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className={`bg-gradient-to-r from-red-700 to-amber-600 text-white rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto shadow-2xl transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}>
          <Camera className="mx-auto mb-4" size={48} />
          <h3 className="text-3xl font-bold mb-4">Seguí Nuestros Proyectos</h3>
          <p className="text-white/90 mb-6 text-lg">
            Compartimos el progreso de nuestros proyectos en redes sociales. 
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="https://instagram.com/alisimotors"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-red-700 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              Seguinos en Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div 
            className="max-w-6xl w-full bg-gray-900 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            style={{
              animation: 'fadeIn 0.3s ease-out'
            }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-red-700 to-amber-600 p-6 flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">{lightbox.title}</h3>
                <span className="text-amber-200 text-sm font-semibold uppercase tracking-wide">{lightbox.category}</span>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Cerrar"
              >
                <X className="text-white" size={24} />
              </button>
            </div>

            {/* Image */}
            <div className="bg-black flex items-center justify-center" style={{ minHeight: '60vh', maxHeight: '70vh' }}>
              <img 
                src={lightbox.image} 
                alt={lightbox.title}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {/* Footer */}
            <div className="bg-gray-800 p-6">
              <p className="text-gray-300 text-lg mb-4 leading-relaxed">{lightbox.description}</p>
              <button
                onClick={() => setLightbox(null)}
                className="w-full bg-red-700 text-white py-3 rounded-lg hover:bg-red-800 transition-colors font-bold text-lg"
              >
                Cerrar vista
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
}

export default Gallery;