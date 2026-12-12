import React, { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { useDraggable } from '../hooks/useDraggable';
import { SectionLabel, Tape, Stamp, Sticker, Hand, Mark, Polaroid } from './scrap';
import { ArrowDown, Mail } from 'lucide-react';

const STICKERS = [
  { text: '1 Sheet · No Cuts', bg: '#ffe85c', r: -6, cls: 'top-[8%] right-[2%] hidden xl:inline-flex' },
  { text: '0 Scissors · 0 Glue', bg: '#141414', fg: '#f3eee2', r: 5, cls: 'bottom-[10%] left-[42%] hidden lg:inline-flex' },
  { text: '100% Hand Folded', bg: '#ff8fb1', r: -4, cls: 'top-[4%] left-[28%] hidden 2xl:inline-flex' },
  { text: '8+ Years Folding', bg: '#2f6bff', fg: '#fff', r: 7, cls: 'bottom-[4%] right-[2%] hidden xl:inline-flex' },
];

export const Hero = ({ onOpenContact }) => {
  const root = useRef(null);
  useDraggable(root, '.hero-sticker');

  // GSAP Entrance Timeline (just like AIVolution!)
  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.2, defaults: { ease: 'expo.out' } });

      tl.from('.mask-line > span', { yPercent: 110, duration: 1.1, stagger: 0.12 })
        .from('.hero-fade', { y: 22, opacity: 0, duration: 0.8, stagger: 0.08 }, '-=0.6')
        .add(() => root.current?.classList.add('is-visible'), '-=0.4')
        .from('.hero-sticker', { scale: 0, opacity: 0, duration: 0.6, ease: 'back.out(2.5)', stagger: 0.08 }, '-=0.5');

      if (prefersReducedMotion()) return undefined;

      // Gentle breathing scroll cue
      gsap.to('.scroll-cue', { y: 6, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: -1 });

      return undefined;
    },
    { scope: root }
  );

  // Pointer flashlight reveals the blue ink grid
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return undefined;
    const move = (e) => {
      const b = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - b.left}px`);
      el.style.setProperty('--my', `${e.clientY - b.top}px`);
    };
    el.addEventListener('pointermove', move, { passive: true });
    return () => el.removeEventListener('pointermove', move);
  }, []);

  return (
    <section
      id="home"
      ref={root}
      className="relative min-h-[96vh] overflow-hidden dotgrid flex items-center pt-28 pb-20 border-b border-ink/10"
    >
      {/* Pointer flashlight inkgrid */}
      <div className="inkgrid absolute inset-0 pointer-events-none" aria-hidden="true" />

      {/* Flingable fridge magnet stickers */}
      {STICKERS.map((s, i) => (
        <span
          key={i}
          data-r={s.r}
          className={`hero-sticker absolute z-20 cursor-grab active:cursor-grabbing ${s.cls}`}
        >
          <Sticker bg={s.bg} fg={s.fg} className="shadow-lg">
            {s.text}
          </Sticker>
        </span>
      ))}

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 grid gap-12 lg:gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        {/* Left Narrative with Mask Lines */}
        <div className="max-w-2xl">
          <div className="hero-fade flex flex-wrap items-center gap-3 mb-6">
            <Tape rotate={-1.5} stripe>
              Pure Origami · 0 Scissors · 0 Glue
            </Tape>
          </div>

          {/* Mask line animated headline */}
          <h1 className="text-[clamp(2.9rem,6.2vw,6.4rem)] font-display font-extrabold text-ink leading-[0.93] tracking-tight">
            <span className="mask-line">
              <span>turning flat paper</span>
            </span>
            <span className="mask-line">
              <span>
                <span className="strike font-hand font-medium tracking-normal text-pencil mr-3">
                  crafts
                </span>
                into
              </span>
            </span>
            <span className="mask-line">
              <span>
                <Mark color="var(--highlight)">
                  <span className="cursor-default">detailed sculptures.</span>
                </Mark>
              </span>
            </span>
          </h1>

          <p className="hero-fade mt-7 max-w-xl text-lg sm:text-xl text-pencil leading-relaxed font-sans">
            Hi, I'm <strong className="text-ink font-semibold">Garv Bansal</strong>. I fold paper into intricate sculptures, organic forms, and geometric models. Every piece is created from a single uncut sheet of paper without glue or scissors.
          </p>

          {/* Quick CTA Actions */}
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#artworks"
              className="btn-sticker bg-highlight text-ink font-mono text-sm uppercase font-bold flex items-center gap-2"
              style={{ '--r': '-1.5deg' }}
            >
              <span>Explore My Artworks</span>
              <ArrowDown className="w-4 h-4 text-marker" />
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              className="btn-sticker bg-[#fff] text-ink font-mono text-sm uppercase font-bold flex items-center gap-2 hover:bg-cream"
              style={{ '--r': '1.5deg' }}
            >
              <Mail className="w-4 h-4 text-pen" />
              <span>Get in Touch</span>
            </button>
          </div>

          {/* Stats Bar */}
          <div className="hero-fade mt-11 pt-6 border-t border-ink/15 flex flex-wrap items-center gap-8 max-w-lg">
            <div>
              <div className="font-display font-black text-2xl text-ink">1 Sheet</div>
              <div className="font-mono text-xs text-pencil">Zero Cuts Guarantee</div>
            </div>
            <div>
              <div className="font-display font-black text-2xl text-ink">8+ Years</div>
              <div className="font-mono text-xs text-pencil">Folding Practice</div>
            </div>
            <div>
              <div className="font-display font-black text-2xl text-ink">100%</div>
              <div className="font-mono text-xs text-pencil">Hand Folded Art</div>
            </div>
          </div>
        </div>

        {/* Right Visual Atelier Desk: Garv's Photo in Polaroid + Tape + Stamps + Hand Notes */}
        <div className="hero-fade relative flex justify-center items-center py-4">
          {/* Paper desk pad background */}
          <div className="absolute inset-0 bg-cream/70 rounded-3xl border-2 border-dashed border-ink/20 -rotate-2 transform scale-95 pointer-events-none" />

          {/* Garv Bansal's Portrait Polaroid */}
          <div className="relative z-10 w-full max-w-[340px] transform hover:scale-[1.02] transition-transform duration-300">
            {/* Washi tape on top */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
              <Tape rotate={-1} stripe tone="blue">GARV BANSAL · ORIGAMI</Tape>
            </div>

            <Polaroid
              src="/assets/garv-portrait.jpg"
              alt="Garv Bansal - Origami Artist"
              caption="Garv Bansal"
              sub="Origami Artist & Paper Sculptor"
              rotate={2}
            />

            {/* Rubber Stamp */}
            <div className="absolute bottom-5 right-2 z-20 pointer-events-none">
              <Stamp rotate={-9} color="var(--redpen)">MASTER FOLDER</Stamp>
            </div>

            {/* Handwritten scribble note */}
            <div className="absolute -bottom-7 right-4 z-20 hidden sm:block pointer-events-none">
              <Hand rotate={-4} color="var(--pen)" className="text-xl">
                "Precision in every crease ✍️"
              </Hand>
            </div>
          </div>
        </div>
      </div>

      {/* Gentle Bouncing Scroll Cue */}
      <div className="scroll-cue absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 font-mono text-[0.68rem] text-pencil uppercase pointer-events-none">
        <span>Scroll to explore</span>
        <ArrowDown className="w-3.5 h-3.5 text-marker" />
      </div>
    </section>
  );
};
