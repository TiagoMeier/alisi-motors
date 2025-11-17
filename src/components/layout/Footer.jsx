import React from 'react';
import { MapPin, Instagram, Facebook, Phone, Mail, ExternalLink } from 'lucide-react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-700 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-red-700 to-red-600 rounded-xl flex items-center justify-center shadow-xl">
                <img 
                  src="/logo.png" 
                  alt="Logo" 
                  className="w-32 h-32 object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-2xl">Alisi Motors</span>
                <span className="text-amber-400 text-sm font-semibold">Miles GT40</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-md">
              Recreación artesanal del legendario Ford GT40 en Malagueño, Córdoba. 
              Cada unidad es una obra maestra de ingeniería y pasión automotriz, 
              construida con la misma obsesión por la perfección que hizo historia en Le Mans.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a 
                href="tel:+5493515551234" 
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-red-700 transition-colors">
                  <Phone size={18} />
                </div>
                <span className="text-sm">+54 9 351 555-1234</span>
              </a>
              <a 
                href="mailto:info@alisimotors.com.ar" 
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-red-700 transition-colors">
                  <Mail size={18} />
                </div>
                <span className="text-sm">info@alisimotors.com.ar</span>
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <span className="text-sm">Malagueño, Córdoba<br />Argentina</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-red-700 rounded-full"></div>
              Enlaces Rápidos
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'Nuestra Historia', href: '#historia' },
                { name: 'Ford GT40', href: '#gt40' },
                { name: 'Miles GT Edition', href: '#miles-gt' },
                { name: 'Modelo 3D', href: '#visor-3d' },
                { name: 'Galería de Proyectos', href: '#galeria' },
                { name: 'Contacto', href: '#contacto' }
              ].map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-sm text-gray-400 hover:text-red-500 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-red-500 transition-colors"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Legal */}
          <div>
            <h4 className="font-bold text-lg mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-red-700 rounded-full"></div>
              Conectá con Nosotros
            </h4>
            
            <div className="flex gap-3 mb-6">
              <a
                href="https://instagram.com/alisimotors"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-12 h-12 bg-white/5 hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram Alisi Motors"
              >
                <Instagram size={20} className="relative z-10" />
              </a>
              <a
                href="https://facebook.com/collinomachines"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-12 h-12 bg-white/5 hover:bg-blue-600 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Facebook Collino Machines"
              >
                <Facebook size={20} className="relative z-10" />
              </a>
            </div>

            <div className="space-y-3 text-sm">
              <a 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
              >
                Términos y Condiciones
                <ExternalLink size={14} />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
              >
                Política de Privacidad
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500 text-center md:text-left">
              © {currentYear} Alisi Motors. Todos los derechos reservados.
            </p>
              <a
              href="https://linkedin.com/in/tiagomeier"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 text-sm mb-2 hover:text-red-600 transition"
              >
              Diseñado y Realizado por Tiago Meier
              </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;