import React from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Historia from './components/sections/Historia';
import GT40 from './components/sections/GT40';
import MilesGT from './components/sections/MilesGT';
import GT40Viewer from './components/sections/GT40Viewer'; // NUEVO
import Gallery from './components/sections/Gallery';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="font-sans antialiased" lang="es">
      <style>
        {`
          /* Smooth Scrolling */
          html {
            scroll-behavior: smooth;
          }
          /* Custom Scrollbar */
          ::-webkit-scrollbar {
            width: 12px;
          }
          ::-webkit-scrollbar-track {
            background: #1a1a1a;
          }
          ::-webkit-scrollbar-thumb {
            background: linear-gradient(to bottom, #dc2626, #b91c1c);
            border-radius: 6px;
          }
          ::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(to bottom, #b91c1c, #991b1b);
          }
          /* Animations */
          @keyframes fade-in {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes fade-in-scale {
            from {
              opacity: 0;
              transform: scale(0.95);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
          @keyframes slide-in-left {
            from {
              opacity: 0;
              transform: translateX(-30px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          @keyframes slide-in-right {
            from {
              opacity: 0;
              transform: translateX(30px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          .animate-fade-in {
            animation: fade-in 0.8s ease-out forwards;
          }
          .animate-fade-in-scale {
            animation: fade-in-scale 0.8s ease-out forwards;
          }
          .animate-slide-in-left {
            animation: slide-in-left 0.8s ease-out forwards;
          }
          .animate-slide-in-right {
            animation: slide-in-right 0.8s ease-out forwards;
          }
          /* Selection Color */
          ::selection {
            background-color: #dc2626;
            color: white;
          }
          /* Focus Styles */
          *:focus-visible {
            outline: 2px solid #dc2626;
            outline-offset: 2px;
          }
          /* Prevent layout shift */
          img, video {
            max-width: 100%;
            height: auto;
          }
        `}
      </style>
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <Historia />
        <GT40 />
        <MilesGT />
        <GT40Viewer /> {/* NUEVO - Visor 3D */}
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;