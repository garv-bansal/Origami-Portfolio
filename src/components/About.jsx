import React from 'react';
import { ARTIST } from '../data/about';
import { Tape, Stamp, Hand } from './scrap';
import { IdCard } from './IdCard';
import { Mail, Check } from 'lucide-react';

export const About = ({ onOpenContact }) => {
  return (
    <section id="about" className="relative py-20 px-5 sm:px-8 border-b border-ink/10 bg-paper">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs font-bold text-marker uppercase">About</span>
              <span className="text-pencil">/</span>
              <span className="font-mono text-xs text-pencil">The Artist</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-ink">
              About Garv Bansal
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <Stamp rotate={-3} color="var(--redpen)">VERIFIED ARTIST</Stamp>
            <Tape rotate={2} stripe>NEW DELHI, INDIA</Tape>
          </div>
        </div>

        {/* 2-Column: Bio & Hanging ID Pass */}
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
          {/* Bio text */}
          <div className="space-y-6">
            <div className="bg-cream rounded-2xl border-2 border-ink p-6 sm:p-8 shadow-sm relative">
              <div className="absolute -top-3.5 left-6">
                <Tape rotate={-1.5} stripe tone="pink">MY JOURNEY</Tape>
              </div>

              <h3 className="font-display font-extrabold text-2xl text-ink leading-snug">
                "One sheet of paper. No cuts, no glue, just folds."
              </h3>

              <div className="mt-4 space-y-3 text-base text-pencil leading-relaxed font-sans">
                <p>
                  I'm <strong className="text-ink font-semibold">Garv Bansal</strong>, an origami artist from New Delhi. I've been folding paper for over 8 years. What started as simple childhood paper planes quickly turned into a deep obsession with complex geometric and mythical origami sculptures.
                </p>
                <p>
                  Unlike most crafts where you cut, carve, or glue parts together, pure origami requires that everything comes from a single uncut square of paper. Every claw on a dragon, each wing flap, and every scale is formed purely through folding.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-ink/15">
                <div className="font-mono text-xs text-pencil uppercase font-bold mb-3">
                  How I create each piece:
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {ARTIST.processSteps.map((step) => (
                    <div key={step.title} className="bg-paper p-3 rounded-xl border border-ink/10">
                      <div className="font-mono text-xs font-bold text-pen">{step.title}</div>
                      <p className="text-xs text-pencil mt-1.5 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick contact banner */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl bg-highlight/30 border border-ink/15">
              <div>
                <h4 className="font-display font-bold text-base text-ink">
                  Want to collaborate or request a custom artwork?
                </h4>
                <p className="font-mono text-xs text-pencil">
                  Feel free to reach out anytime.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenContact}
                className="btn-sticker bg-highlight text-ink font-mono text-xs uppercase font-bold flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5 text-marker" />
                <span>Message Garv</span>
              </button>
            </div>
          </div>

          {/* Hanging ID Card */}
          <div className="flex flex-col items-center w-full">
            <div className="mb-4 text-center">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-pencil">
                Artist Pass
              </span>
              <p className="font-hand text-base text-ink">
                (grab & drag to swing lanyard ✨)
              </p>
            </div>

            {/* Hanging Anchor Frame with Dashed Line */}
            <div className="relative w-full max-w-[320px] h-[640px] border-t-2 border-dashed border-ink/30 pt-1">
              <IdCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
