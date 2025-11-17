import React, { useState, useEffect } from 'react';
import { Maximize2, RotateCw, Info, Mouse } from 'lucide-react';

function GT40Viewer() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Dar tiempo para que cargue Sketchfab
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="visor-3d" className="py-20 bg-white text-black relative overflow-hidden">  
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className="text-5xl md:text-7xl font-bold mb-6"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="bg-gradient-to-r from-red-700 via-amber-600 to-red-700 bg-clip-text text-transparent">
              Visor 3D Interactivo
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-4">
            Explorá el Ford GT40 MK2 1966 en 360°. Un modelo completo y detallado.
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Mouse size={16} />
              <span>Arrastrá para rotar</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCw size={16} />
              <span>Scroll para zoom</span>
            </div>
            <div className="flex items-center gap-2">
              <Maximize2 size={16} />
              <span>Clic en fullscreen</span>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Visor 3D - Sketchfab */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-4 shadow-2xl mb-8">
            <div className="w-full rounded-xl overflow-hidden" style={{ height: '600px', position: 'relative' }}>
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900 z-10 rounded-xl">
                  <div className="text-center">
                    <div className="w-16 h-16 border-4 border-red-700 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-400">Cargando modelo 3D...</p>
                  </div>
                </div>
              )}
              <iframe
                title="Ford GT40 MK2 1966"
                className="w-full h-full rounded-xl"
                frameBorder="0"
                allowFullScreen
                mozAllowFullScreen="true"
                webkitAllowFullScreen="true"
                allow="autoplay; fullscreen; xr-spatial-tracking"
                src="https://sketchfab.com/models/cc8481991acc48579541e384e7955fec/embed?autospin=0.2&autostart=1&ui_theme=dark"
                onLoad={() => setIsLoading(false)}
              />
            </div>

            {/* Info box */}
            <div className="mt-4 bg-blue-900/30 border border-blue-700/50 rounded-lg p-4 flex items-start gap-3">
              <Info className="text-blue-400 flex-shrink-0 mt-0.5" size={20} />
              <div className="text-sm text-blue-200">
                <p className="mb-2">
                  Modelo 3D completo del Ford GT40 MK2 1966. Podés rotarlo, hacer zoom y explorar cada detalle de esta leyenda del automovilismo.
                </p>
                <p className="text-xs text-blue-300/70">
                  Modelo por{' '}
                  <a
                    href="https://sketchfab.com/serhiidenysenko"
                    target="_blank"
                    rel="nofollow noopener"
                    className="underline hover:text-blue-200 transition-colors"
                  >
                    Serhii Denysenko
                  </a>
                  {' '}en Sketchfab
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GT40Viewer;