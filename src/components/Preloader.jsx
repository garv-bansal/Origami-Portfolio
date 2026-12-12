import React, { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { Tape, Stamp } from './scrap';

const PRELOADER_EXIT_AT = 2.4;

export const Preloader = ({ onComplete }) => {
  const [show, setShow] = useState(true);
  const root = useRef(null);
  const pctRef = useRef(null);
  const progressBarRef = useRef(null);

  useGSAP(
    () => {
      if (!show || prefersReducedMotion()) {
        setShow(false);
        if (onComplete) onComplete();
        return undefined;
      }

      const count = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          setShow(false);
          if (onComplete) onComplete();
        },
      });

      // 1. Counter HUD progression from 000 to 100%
      tl.to(
        count,
        {
          v: 100,
          duration: PRELOADER_EXIT_AT - 0.4,
          ease: 'power1.inOut',
          onUpdate: () => {
            if (pctRef.current) {
              pctRef.current.textContent = String(Math.round(count.v)).padStart(3, '0');
            }
          },
        },
        0
      );

      // 2. Progress bar
      tl.to(
        progressBarRef.current,
        {
          scaleX: 1,
          duration: PRELOADER_EXIT_AT - 0.4,
          ease: 'power1.inOut',
        },
        0
      );

      // 3. Origami square drawing & precise crease lines
      tl.fromTo(
        '.pl-paper-sheet',
        { scale: 0.85, opacity: 0, rotation: -8 },
        { scale: 1, opacity: 1, rotation: 0, duration: 0.7, ease: 'back.out(1.8)' },
        0.15
      )
        .fromTo(
          '.pl-crease',
          { strokeDashoffset: 140 },
          { strokeDashoffset: 0, duration: 0.7, stagger: 0.12, ease: 'power2.inOut' },
          0.4
        )
        .fromTo(
          '.pl-inner-diamond',
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2)' },
          1.1
        );

      // 4. Rubber stamp thumping down
      tl.fromTo(
        '.pl-stamp',
        { scale: 1.8, opacity: 0, rotation: -14 },
        { scale: 1, opacity: 1, rotation: -4, duration: 0.24, ease: 'power3.in' },
        1.5
      )
        .to('.pl-stamp', { scale: 0.94, duration: 0.08, ease: 'power1.out' }, 1.74)
        .to('.pl-stamp', { scale: 1, duration: 0.2, ease: 'back.out(2.5)' }, 1.82);

      // 5. Torn paper curtain lift transition
      tl.addLabel('exit', PRELOADER_EXIT_AT)
        .to('.pl-hud', { opacity: 0, duration: 0.25, ease: 'power1.out' }, 'exit')
        .to('.pl-stage', { scale: 0.96, opacity: 0, duration: 0.5, ease: 'power2.inOut' }, 'exit')
        .to(root.current, { yPercent: -100, duration: 0.85, ease: 'expo.inOut' }, 'exit');

      return undefined;
    },
    { scope: root, dependencies: [show] }
  );

  const skip = () => {
    setShow(false);
    if (onComplete) onComplete();
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') skip();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!show) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[9990] flex flex-col items-center justify-center bg-paper dotgrid grain cursor-pointer select-none overflow-hidden"
      onClick={skip}
    >
      {/* Top HUD */}
      <div className="pl-hud absolute top-6 left-6 right-6 flex items-center justify-between font-mono text-xs text-pencil border-b border-ink/15 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-pen animate-ping" />
          <span className="font-bold text-ink uppercase tracking-wider">Garv Bansal Studio</span>
          <span className="opacity-40">/</span>
          <span>Archival Paper Folds</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-pencil">LOADING</span>
          <span ref={pctRef} className="font-bold text-ink text-sm">000</span>
          <span>%</span>
        </div>
      </div>

      {/* Progress Bar line across the top */}
      <div className="absolute top-[52px] left-0 right-0 h-[3px] bg-ink/10">
        <div
          ref={progressBarRef}
          className="h-full bg-marker origin-left transform scale-x-0"
        />
      </div>

      {/* Central Interactive Stage */}
      <div className="pl-stage relative max-w-sm w-full mx-auto px-6 text-center">
        {/* Crisp Geometric Origami Paper Square Simulation */}
        <div className="relative mx-auto w-32 h-32 mb-6">
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md pl-paper-sheet">
            {/* Square Sheet */}
            <rect
              x="10"
              y="10"
              width="80"
              height="80"
              fill="#faf6ea"
              stroke="#141414"
              strokeWidth="2"
            />
            {/* Crease diagonals (Valley & Mountain) */}
            <line
              x1="10"
              y1="10"
              x2="90"
              y2="90"
              stroke="#2f6bff"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              className="pl-crease"
              style={{ strokeDashoffset: 140 }}
            />
            <line
              x1="90"
              y1="10"
              x2="10"
              y2="90"
              stroke="#e5342b"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              className="pl-crease"
              style={{ strokeDashoffset: 140 }}
            />
            {/* Horizontal & Vertical Creases */}
            <line
              x1="10"
              y1="50"
              x2="90"
              y2="50"
              stroke="#2f6bff"
              strokeWidth="1.2"
              strokeDasharray="4 3"
              className="pl-crease"
              style={{ strokeDashoffset: 140 }}
            />
            <line
              x1="50"
              y1="10"
              x2="50"
              y2="90"
              stroke="#e5342b"
              strokeWidth="1.2"
              strokeDasharray="4 3"
              className="pl-crease"
              style={{ strokeDashoffset: 140 }}
            />
            {/* Folded Center Diamond Flap */}
            <polygon
              points="50,18 82,50 50,82 18,50"
              fill="#ffe85c"
              fillOpacity="0.45"
              stroke="#141414"
              strokeWidth="1.8"
              className="pl-inner-diamond"
            />
          </svg>
        </div>

        <div className="flex justify-center gap-3 mb-4">
          <div className="pl-stamp">
            <Stamp rotate={-4} color="var(--redpen)">ORIGAMI STUDIO</Stamp>
          </div>
          <Tape rotate={2} stripe>GARV BANSAL</Tape>
        </div>

        <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-ink">
          Unfolding the Portfolio...
        </h2>
        <p className="font-mono text-xs text-pencil mt-1.5">
          One sheet of paper · No scissors · No glue
        </p>

        {/* Skip button */}
        <div className="mt-7">
          <span className="font-mono text-[0.7rem] text-pencil hover:text-ink underline underline-offset-4 tracking-wider">
            Click anywhere or press [ESC] to skip →
          </span>
        </div>
      </div>

      {/* Torn-paper bottom edge */}
      <div className="perforation absolute bottom-0 left-0 right-0 pointer-events-none" />
    </div>
  );
};
