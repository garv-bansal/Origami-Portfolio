import React from 'react';
import { Perforation, Stamp, Tape } from './scrap';
import { ArrowUp } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-paper pt-10 pb-14 px-5 sm:px-8 overflow-hidden">
      <Perforation className="mb-8" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-ink text-paper flex items-center justify-center font-mono font-bold text-xs">
              GB
            </div>
            <span className="font-display font-extrabold text-base text-ink">
              GARV BANSAL
            </span>
          </div>
          <p className="font-sans text-xs text-pencil mt-1">
            Origami Artist based in New Delhi. Single sheet, zero cuts, zero glue.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-pencil">
          <a href="#artworks" className="hover:text-ink transition-colors">Artworks</a>
          <a href="#about" className="hover:text-ink transition-colors">About Me</a>
          <a href="mailto:14garvbansal@gmail.com" className="hover:text-ink transition-colors">14garvbansal@gmail.com</a>
        </div>

        {/* Scroll To Top */}
        <div className="flex flex-col items-center md:items-end">
          <button
            type="button"
            onClick={scrollToTop}
            className="p-2.5 rounded-full bg-cream border border-ink/20 text-ink hover:text-marker hover:scale-110 shadow-sm transition-all"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <span className="font-hand text-xs text-pencil mt-1.5">
            Folded with patience by Garv Bansal
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-4 border-t border-ink/10 flex flex-wrap items-center justify-between gap-3 text-center sm:text-left font-mono text-[0.7rem] text-pencil">
        <span>© {new Date().getFullYear()} Garv Bansal. All rights reserved.</span>
        <span>Single Sheet · Pure Origami</span>
      </div>
    </footer>
  );
};
