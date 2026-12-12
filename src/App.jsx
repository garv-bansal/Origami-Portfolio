import React, { useState } from 'react';
import { Preloader } from './components/Preloader';
import { MouseFollower } from './components/MouseFollower';
import { NavBar } from './components/NavBar';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { OrigamiFloatingWidget } from './components/OrigamiFloatingWidget';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-paper text-ink nb">
      {/* 1. Full-screen GSAP Preloader with 000-100% HUD and torn paper curtain lift */}
      <Preloader />

      {/* 2. Interactive Precision Creaser Cursor */}
      <MouseFollower />

      {/* 3. Navigation Header */}
      <NavBar onOpenContact={() => setIsContactOpen(true)} />

      {/* 4. Main Portfolio Flow */}
      <main className="relative z-10">
        <Hero onOpenContact={() => setIsContactOpen(true)} />
        <Gallery onOpenContact={() => setIsContactOpen(true)} />
        <About onOpenContact={() => setIsContactOpen(true)} />
      </main>

      {/* 5. Footer with Perforations */}
      <Footer />

      {/* 6. 3D Origami Crane Widget (matches user photo) */}
      <OrigamiFloatingWidget />

      {/* 7. Contact & Commission Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}

export default App;
