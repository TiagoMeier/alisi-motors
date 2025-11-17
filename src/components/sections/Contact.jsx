// src/components/sections/Contact.jsx
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Send, CheckCircle, Calendar, MessageSquare } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import Button from '../ui/Button';

function Contact() {
  const [isVisible, setIsVisible] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'miles-gt',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      // Guardar en Firestore
      const docRef = await addDoc(collection(db, 'contacto'), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        interest: formData.interest,
        message: formData.message,
        timestamp: serverTimestamp(),
        status: 'nuevo',
        source: 'website',
        read: false
      });

      console.log('Documento guardado con ID:', docRef.id);
      setSubmitted(true);
      
      // Resetear después de 5 segundos
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', phone: '', interest: 'miles-gt', message: '' });
      }, 5000);
      
    } catch (err) {
      console.error('Error al enviar:', err);
      setError('Hubo un error al enviar tu mensaje. Por favor, intentá nuevamente o contactanos directamente por WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'Llamanos',
      content: '+54 9 351 555-1234',
      link: 'tel:+5493515551234',
      description: 'Lun a Vie, 9:00 - 18:00'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@alisimotors.com.ar',
      link: 'mailto:info@alisimotors.com.ar',
      description: 'Respuesta por mail'
    },
    {
      icon: MessageSquare,
      title: 'WhatsApp',
      content: '+54 9 351 555-1234',
      link: 'https://wa.me/5493515551234',
      description: 'Chat directo'
    }
  ];

  return (
    <section id="contacto" className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-red-700 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-5xl md:text-6xl font-bold mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Hablemos de Tu GT40
          </h2>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Estamos listos para hacer realidad tu sueño. Contactanos y coordinemos una visita al taller.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {contactMethods.map((method, index) => {
            const IconComponent = method.icon;
            return (
              <a
                key={index}
                href={method.link}
                target={method.link.startsWith('http') ? '_blank' : undefined}
                rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-red-700 to-red-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <IconComponent className="text-white" size={24} />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{method.title}</h3>
                <p className="text-red-700 font-semibold mb-1">{method.content}</p>
                <p className="text-sm text-gray-600">{method.description}</p>
              </a>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Left: Location & Social */}
          <div className="space-y-8">
            {/* Location Card */}
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <MapPin className="text-red-700" size={28} />
                Visitá Nuestro Taller
              </h3>
              
              <div className="space-y-4 mb-6">
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Dirección</p>
                  <p className="text-gray-600">Malagueño, Córdoba, Argentina</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Horario de Atención</p>
                  <p className="text-gray-600">Lunes a Viernes: 9:00 - 18:00</p>
                  <p className="text-gray-600">Sábados: 9:00 - 13:00</p>
                </div>
              </div>

              <Button 
                className="w-full flex items-center justify-center gap-2"
                onClick={() => window.open('https://maps.app.goo.gl/p9co4p62uHs5aWTM7', '_blank')}
              >
                <MapPin size={18} />
                Ver en Google Maps
              </Button>
            </div>

            {/* Social Card */}
            <div className="bg-gradient-to-br from-gray-900 to-red-900 rounded-2xl p-8 text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-4">Seguí Nuestro Trabajo</h3>
              <p className="text-gray-300 mb-6">
                Compartimos el progreso de cada proyecto, tips de restauración y contenido exclusivo del mundo automotriz.
              </p>
              
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/alisimotors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-xl p-4 flex items-center justify-center gap-3 transition-all hover:scale-105 border border-white/20"
                >
                  <Instagram size={24} />
                  <span className="font-semibold">Instagram</span>
                </a>
                <a
                  href="https://facebook.com/alisimotors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-xl p-4 flex items-center justify-center gap-3 transition-all hover:scale-105 border border-white/20"
                >
                  <Facebook size={24} />
                  <span className="font-semibold">Facebook</span>
                </a>
              </div>
            </div>

            {/* Visit CTA */}
            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <Calendar className="text-amber-600 flex-shrink-0" size={28} />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Agendá una Visita</h4>
                  <p className="text-gray-700 text-sm mb-4">
                    Vení a conocer nuestro taller, ver los GT40 en construcción y charlar sobre tu proyecto ideal.
                  </p>
                  <Button variant="amber" className="text-sm px-4 py-2">
                    Coordinar Visita
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div>
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Envianos tu Consulta</h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="text-green-600" size={40} />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-3">¡Mensaje Enviado!</h4>
                  <p className="text-gray-600 mb-6">
                    Gracias por contactarnos. Te responderemos a la brevedad.
                  </p>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-sm text-gray-700">
                    <p className="mb-2">📧 Te enviamos una copia a tu email</p>
                    <p>📱 También te contactaremos por teléfono</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <div>
                    <label htmlFor="contact-name" className="block mb-2 text-sm font-bold text-gray-900">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-700 focus:outline-none transition-colors"
                      placeholder="Juan Pérez"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block mb-2 text-sm font-bold text-gray-900">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-700 focus:outline-none transition-colors"
                        placeholder="juan@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block mb-2 text-sm font-bold text-gray-900">
                        Teléfono *
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-700 focus:outline-none transition-colors"
                        placeholder="+54 9 351 XXX-XXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-interest" className="block mb-2 text-sm font-bold text-gray-900">
                      Me interesa *
                    </label>
                    <select
                      id="contact-interest"
                      required
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-700 focus:outline-none transition-colors"
                    >
                      <option value="miles-gt">Miles GT </option>
                      <option value="gt40-custom">Dudas</option>
                      <option value="visit">Visitar el Taller</option>
                      <option value="info">Información General</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block mb-2 text-sm font-bold text-gray-900">
                      Mensaje *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows="4"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-700 focus:outline-none transition-colors resize-none"
                      placeholder="Contanos sobre tu interés en el GT40..."
                    ></textarea>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full flex items-center justify-center gap-2 text-lg py-4"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Enviar Consulta
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    Al enviar este formulario, aceptás que te contactemos para responder tu consulta.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;