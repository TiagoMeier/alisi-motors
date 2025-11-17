import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Detect active section
      const sections = ['hero', 'historia', 'gt40', 'miles-gt', 'galeria', 'contacto'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Historia', href: '#historia' },
    { name: 'GT40', href: '#gt40' },
    { name: 'Miles GT', href: '#miles-gt', highlight: true },
    { name: 'Modelo 3D', href: '#visor-3d' },
    { name: 'Galería', href: '#galeria' },
    { name: 'Contacto', href: '#contacto' }
  ];

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/98 backdrop-blur-xl shadow-lg border-b border-gray-200' 
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center space-x-3 group">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
              isScrolled 
                ? 'bg-gradient-to-br from-red-700 to-red-600 shadow-lg' 
                : 'bg-white/10 backdrop-blur-sm border border-white/20'
            } bg-center bg-contain bg-no-repeat`} 
            style={{ backgroundImage: "url(/logo.png)" }}>
            </div>
            <div className="flex flex-col">
              <span className={`font-bold text-lg leading-none transition-colors ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}>
                Alisi Motors
              </span>
              <span className={`text-xs transition-colors ${
                isScrolled ? 'text-red-600' : 'text-amber-400'
              }`}>
                Miles GT40
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  link.highlight
                    ? isScrolled
                      ? 'bg-gradient-to-r from-red-700 to-red-600 text-white shadow-lg hover:shadow-xl'
                      : 'bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20'
                    : isScrolled
                      ? 'text-gray-700 hover:text-red-700 hover:bg-gray-100'
                      : 'text-white hover:text-amber-400'
                } ${
                  activeSection === link.href.slice(1) && !link.highlight
                    ? isScrolled 
                      ? 'text-red-700 bg-gray-100' 
                      : 'text-amber-400'
                    : ''
                }`}
              >
                {link.name}
                {activeSection === link.href.slice(1) && !link.highlight && (
                  <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                    isScrolled ? 'bg-red-700' : 'bg-amber-400'
                  }`}></div>
                )}
              </a>
            ))}
          </div>

          {/* Contact Button - Desktop */}
          <div className="hidden lg:block">
            <a
              href="tel:+5493515551234"
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                isScrolled
                  ? 'bg-red-700 text-white hover:bg-red-800 shadow-lg hover:shadow-xl'
                  : 'bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20'
              }`}
            >
              <Phone size={18} />
              <span>Contactar</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled
                ? 'text-gray-900 hover:bg-gray-100'
                : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden mt-4 bg-white rounded-2xl shadow-2xl p-6 animate-fade-in border border-gray-100">
            <div className="space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-xl font-semibold transition-all ${
                    link.highlight
                      ? 'bg-gradient-to-r from-red-700 to-red-600 text-white shadow-lg'
                      : activeSection === link.href.slice(1)
                        ? 'bg-red-50 text-red-700'
                        : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="tel:+5493515551234"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold bg-gray-900 text-white hover:bg-gray-800 transition-colors mt-4"
              >
                <Phone size={18} />
                <span>Llamar Ahora</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;