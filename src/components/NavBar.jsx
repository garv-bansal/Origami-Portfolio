import React, { useState, useEffect } from 'react';
import { Menu, X, Mail } from 'lucide-react';

export const NavBar = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-paper/95 backdrop-blur-md border-b border-ink/10 py-3.5 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand */}
        <a href="#home" className="group flex items-center gap-2.5 text-ink">
          <div className="w-8 h-8 rounded bg-ink text-paper flex items-center justify-center font-mono font-bold text-xs tracking-wider shadow-sm group-hover:scale-105 transition-transform">
            GB
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-base tracking-tight leading-tight">
              GARV BANSAL
            </span>
            <span className="font-mono text-[0.65rem] tracking-wider uppercase text-pencil">
              Origami Portfolio
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#artworks"
            className="text-sm font-mono font-medium text-ink/80 hover:text-marker transition-colors"
          >
            Artworks
          </a>
          <a
            href="#about"
            className="text-sm font-mono font-medium text-ink/80 hover:text-marker transition-colors"
          >
            About Me
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="btn-sticker !py-2 !px-4 text-xs tracking-wider uppercase font-mono bg-highlight text-ink flex items-center gap-1.5"
            style={{ '--r': '-1deg' }}
          >
            <Mail className="w-3.5 h-3.5 text-marker" />
            <span>Get in Touch</span>
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-ink hover:text-marker"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-cream border-b border-ink/15 px-6 py-5 shadow-xl animate-in slide-in-from-top-3 duration-200">
          <nav className="flex flex-col gap-4">
            <a
              href="#artworks"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-mono font-semibold text-ink hover:text-marker"
            >
              Artworks
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-mono font-semibold text-ink hover:text-marker"
            >
              About Me
            </a>
            <div className="pt-3 border-t border-ink/10">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full text-center py-2.5 bg-highlight rounded-full font-mono font-bold text-xs uppercase text-ink"
              >
                Get in Touch →
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
