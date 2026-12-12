import React, { useState } from 'react';
import { ARTIST } from '../data/about';
import { SectionLabel, Tape, Stamp, Hand, PostIt } from './scrap';
import { Layers, Compass, BookOpen, CheckCircle2, ChevronRight } from 'lucide-react';

export const FoldLab = () => {
  const [activeTab, setActiveTab] = useState('theorems');
  const [interactiveFoldState, setInteractiveFoldState] = useState(0);

  const theorems = [
    {
      name: "Maekawa's Theorem",
      formula: "M - V = ± 2",
      principle: "Parity of Mountain & Valley Creases",
      explanation: "At any vertex in a flat-foldable origami crease pattern, the difference between the number of mountain folds (M) and valley folds (V) is always strictly 2 or -2. This ensures no self-intersecting paper collisions.",
      tag: "Vertex Flat-Foldability"
    },
    {
      name: "Kawasaki's Theorem",
      formula: "θ₁ + θ₃ = θ₂ + θ₄ = 180°",
      principle: "Alternating Angle Summation",
      explanation: "A crease pattern with a single flat-foldable vertex is flat-foldable if and only if the alternating sum of angles around the vertex sums exactly to 180 degrees. It guarantees flat packaging without paper tearing.",
      tag: "Dihedral Symmetry"
    },
    {
      name: "Miura-Ori Kinematics",
      formula: "ν_xy < 0 (Negative Poisson's Ratio)",
      principle: "Auxetic Metamaterial Folding",
      explanation: "A rigid tessellation invented by Japanese astrophysicist Koryo Miura. Pulling along one axis causes expansion in the orthogonal axis simultaneously, used in space satellite solar arrays and deployable biomedical stents.",
      tag: "Aerospace Origami"
    }
  ];

  return (
    <section id="lab" className="relative py-24 px-5 sm:px-8 border-b border-ink/10 bg-cream/60">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <SectionLabel path="paper-engineering.lab">Mathematics of Paper</SectionLabel>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-ink mt-2">
              The Fold Lab: Paper Physics
            </h2>
            <p className="font-mono text-sm text-pencil mt-2 max-w-2xl">
              Origami is computational geometry in physical space. Here is the mathematical rigor, theorem verification, and material science behind Garv Bansal's sculptures.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Stamp rotate={-4} color="var(--pen)">MATHEMATICAL RIGOR</Stamp>
            <Tape rotate={1.5} stripe>ZERO TEAR TOLERANCE</Tape>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-3 mb-8 border-b border-ink/10 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('theorems')}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase font-bold transition-all ${
              activeTab === 'theorems'
                ? 'bg-ink text-paper shadow-md'
                : 'bg-paper text-pencil hover:text-ink border border-ink/15'
            }`}
          >
            Mathematical Theorems
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('papers')}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase font-bold transition-all ${
              activeTab === 'papers'
                ? 'bg-ink text-paper shadow-md'
                : 'bg-paper text-pencil hover:text-ink border border-ink/15'
            }`}
          >
            Paper Specimen Library
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('simulator')}
            className={`px-4 py-2 rounded-lg font-mono text-xs uppercase font-bold transition-all ${
              activeTab === 'simulator'
                ? 'bg-ink text-paper shadow-md'
                : 'bg-paper text-pencil hover:text-ink border border-ink/15'
            }`}
          >
            Interactive Crease Simulator
          </button>
        </div>

        {/* 1. Theorems Tab */}
        {activeTab === 'theorems' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {theorems.map((t, i) => (
              <div
                key={t.name}
                className="bg-paper rounded-2xl border-2 border-ink p-6 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2 py-0.5 rounded bg-highlight font-mono text-[0.65rem] font-bold text-ink uppercase">
                      {t.tag}
                    </span>
                    <span className="font-mono text-xs text-pencil">Theorem 0{i + 1}</span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl text-ink">
                    {t.name}
                  </h3>
                  <div className="font-mono text-sm text-pen font-bold mt-1">
                    {t.principle}
                  </div>

                  <div className="my-4 p-3 rounded-lg bg-cream border border-ink/15 font-mono text-base font-bold text-ink text-center tracking-tight">
                    {t.formula}
                  </div>

                  <p className="text-xs text-pencil leading-relaxed font-sans">
                    {t.explanation}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-ink/10 flex items-center justify-between">
                  <span className="font-mono text-[0.7rem] text-mint font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Proven in Atelier
                  </span>
                  <Hand color="var(--pencil)" rotate={-2} className="text-sm">
                    Q.E.D.
                  </Hand>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2. Paper Specimen Library */}
        {activeTab === 'papers' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARTIST.papers.map((p) => (
              <div
                key={p.name}
                className="bg-paper rounded-2xl border-2 border-ink p-6 shadow-md relative overflow-hidden"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-ink bg-cream px-2.5 py-1 rounded border border-ink/15">
                    {p.weight}
                  </span>
                  <span className="font-mono text-xs text-pencil">Origin: {p.origin}</span>
                </div>

                <h3 className="font-display font-black text-xl text-ink mt-2">
                  {p.name}
                </h3>

                <p className="font-mono text-xs text-pencil mt-3">
                  <strong className="text-ink">Optimal Folding Application:</strong>
                  <br />
                  {p.bestFor}
                </p>

                <div className="mt-6 pt-3 border-t border-ink/10 flex items-center justify-between">
                  <span className="font-mono text-[0.7rem] text-pen font-semibold">
                    Archival Acid-Free
                  </span>
                  <Stamp rotate={-6} color="var(--redpen)">ATELIER STOCK</Stamp>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 3. Interactive Crease Simulator */}
        {activeTab === 'simulator' && (
          <div className="bg-paper rounded-2xl border-2 border-ink p-6 sm:p-8 shadow-xl grid md:grid-cols-2 gap-8 items-center">
            {/* Interactive Crease Matrix SVG */}
            <div className="relative aspect-square w-full max-w-md mx-auto rounded-xl bg-cream border border-ink/20 p-6 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow">
                {/* Paper square */}
                <rect x="5" y="5" width="90" height="90" fill="#fdfbf7" stroke="#141414" strokeWidth="2" />
                
                {/* Crease lines based on step */}
                <line x1="5" y1="5" x2="95" y2="95" stroke="#e5342b" strokeWidth="2" strokeDasharray="6 3 2 3" />
                <line x1="95" y1="5" x2="5" y2="95" stroke="#2f6bff" strokeWidth="2" strokeDasharray="4 3" />
                
                {interactiveFoldState >= 1 && (
                  <>
                    <line x1="50" y1="5" x2="50" y2="95" stroke="#e5342b" strokeWidth="2" strokeDasharray="6 3 2 3" />
                    <line x1="5" y1="50" x2="95" y2="50" stroke="#2f6bff" strokeWidth="2" strokeDasharray="4 3" />
                  </>
                )}
                {interactiveFoldState >= 2 && (
                  <>
                    <polygon points="50,5 95,50 50,95 5,50" fill="none" stroke="#e5342b" strokeWidth="1.5" strokeDasharray="4 2" />
                    <circle cx="50" cy="50" r="14" fill="#ffe85c" fillOpacity="0.4" stroke="#ff5a1f" strokeWidth="1.5" />
                  </>
                )}

                {/* Center vertex point */}
                <circle cx="50" cy="50" r="3.5" fill="#141414" />
              </svg>

              <div className="absolute top-3 left-3">
                <span className="px-2 py-0.5 rounded bg-ink text-paper font-mono text-[0.65rem] font-bold">
                  Degree-8 Flat Vertex
                </span>
              </div>
            </div>

            {/* Simulator Controls & Readout */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-0.5 rounded bg-pen/10 text-pen font-mono text-xs font-bold">
                  STEP 0{interactiveFoldState + 1} OF 03
                </span>
                <span className="font-mono text-xs text-pencil">Crease Progression</span>
              </div>

              <h3 className="font-display font-extrabold text-2xl text-ink">
                {interactiveFoldState === 0 && "Initial Diagonal Creases"}
                {interactiveFoldState === 1 && "Orthogonal Mountain / Valley Bisectors"}
                {interactiveFoldState === 2 && "Hydrangea Twist Collapse"}
              </h3>

              <p className="text-sm text-pencil leading-relaxed mt-3">
                {interactiveFoldState === 0 && "The fundamental valley (dashed blue) and mountain (dash-dot red) creases partition the square into 4 congruent triangular domains."}
                {interactiveFoldState === 1 && "Adding axial bisectors forms an 8-degree vertex satisfying Maekawa's theorem (M - V = 4 - 2 = 2)."}
                {interactiveFoldState === 2 && "Twisting the central diamond pushes paper inward into a 3-dimensional blossom without a single tear."}
              </p>

              {/* Legend */}
              <div className="my-6 p-3 rounded-lg bg-cream border border-ink/15 flex flex-wrap gap-4 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-0.5 border-b-2 border-dashed border-redpen inline-block" />
                  <span className="text-ink font-semibold">Mountain Fold (- - ·)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-0.5 border-b-2 border-dashed border-pen inline-block" />
                  <span className="text-ink font-semibold">Valley Fold (- - -)</span>
                </div>
              </div>

              {/* Step button */}
              <button
                type="button"
                onClick={() => setInteractiveFoldState((prev) => (prev + 1) % 3)}
                className="btn-sticker bg-highlight text-ink font-mono text-xs uppercase font-bold flex items-center gap-2"
              >
                <span>Cycle Crease Pattern Step</span>
                <ChevronRight className="w-4 h-4 text-marker" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
