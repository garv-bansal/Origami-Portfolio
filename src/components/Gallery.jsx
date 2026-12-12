import React, { useState } from 'react';
import { ARTWORKS } from '../data/artworks';
import { Tape, Stamp, Hand } from './scrap';
import { Clock, Layers, X, PlusCircle, Maximize2 } from 'lucide-react';

export const Gallery = ({ onOpenContact }) => {
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  return (
    <section id="artworks" className="relative py-20 px-5 sm:px-8 border-b border-ink/10 bg-paper">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs font-bold text-marker uppercase">My Works</span>
              <span className="text-pencil">/</span>
              <span className="font-mono text-xs text-pencil">Origami Sculptures</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-ink">
              Selected Origami Artworks
            </h2>
            <p className="font-sans text-sm text-pencil mt-2 max-w-xl">
              Each piece below was folded by hand from a single uncut square sheet of paper.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Stamp rotate={-2} color="var(--pen)">HAND FOLDED</Stamp>
            <Tape rotate={1.5} stripe>NO CUTS · NO GLUE</Tape>
          </div>
        </div>

        {/* Artworks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTWORKS.map((artwork) => (
            <div
              key={artwork.id}
              onClick={() => setSelectedArtwork(artwork)}
              className="group cursor-pointer bg-cream rounded-2xl border-2 border-ink p-4 sm:p-5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                {/* Photo Container */}
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-paper border border-ink/15 mb-4 group-hover:border-ink/40 transition-colors">
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-paper/95 border border-ink/20 font-mono text-[0.7rem] font-bold text-ink shadow-sm">
                      {artwork.tag}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="p-2 rounded-lg bg-ink/80 text-paper flex items-center justify-center">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Info */}
                <h3 className="font-display font-extrabold text-xl text-ink group-hover:text-marker transition-colors">
                  {artwork.title}
                </h3>
                <p className="text-sm text-pencil mt-1.5 leading-relaxed font-sans line-clamp-2">
                  {artwork.description}
                </p>
              </div>

              {/* Specs footer */}
              <div className="mt-4 pt-3 border-t border-ink/10 flex items-center justify-between text-xs font-mono text-pencil">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-marker" />
                  {artwork.foldingTime}
                </span>
                <span className="font-semibold text-ink bg-paper px-2 py-0.5 rounded border border-ink/15">
                  100% Pure Fold
                </span>
              </div>
            </div>
          ))}

          {/* Card: More works coming soon */}
          <div className="bg-cream/50 rounded-2xl border-2 border-dashed border-ink/20 p-6 flex flex-col items-center justify-center text-center min-h-[380px]">
            <div className="w-12 h-12 rounded-full bg-paper border border-ink/20 flex items-center justify-center text-ink mb-3 shadow-sm">
              <PlusCircle className="w-6 h-6 text-marker" />
            </div>
            <h3 className="font-display font-bold text-lg text-ink">
              More Artworks Coming Soon
            </h3>
            <p className="text-xs text-pencil mt-2 max-w-xs font-sans leading-relaxed">
              I am currently photographing and documenting more of my folds. Check back soon for new additions!
            </p>
            <div className="mt-5">
              <Tape rotate={-1} stripe tone="pink">IN THE WORKS</Tape>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedArtwork && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedArtwork(null)}
        >
          <div
            className="bg-paper rounded-2xl border-2 border-ink max-w-2xl w-full p-6 sm:p-7 shadow-2xl relative overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedArtwork(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-cream border border-ink/20 text-ink hover:text-redpen hover:border-redpen transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="relative w-full rounded-xl overflow-hidden bg-cream border border-ink/15 max-h-[380px] mb-4 flex items-center justify-center">
              <img
                src={selectedArtwork.image}
                alt={selectedArtwork.title}
                className="w-full h-full object-contain max-h-[380px]"
              />
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs text-pen font-bold">
                  {selectedArtwork.tag}
                </span>
                <span className="text-pencil">·</span>
                <span className="font-mono text-xs text-pencil">{selectedArtwork.sheetSize}</span>
              </div>

              <h3 className="font-display font-black text-2xl text-ink">
                {selectedArtwork.title}
              </h3>

              <p className="text-sm text-pencil mt-2 leading-relaxed font-sans">
                {selectedArtwork.description}
              </p>

              {/* Specs Grid */}
              <div className="mt-4 p-3 rounded-xl bg-cream border border-ink/15 grid grid-cols-2 gap-3 text-xs font-mono">
                <div>
                  <span className="text-pencil">Paper Used:</span>
                  <div className="font-bold text-ink mt-0.5">{selectedArtwork.paperType}</div>
                </div>
                <div>
                  <span className="text-pencil">Folding Time:</span>
                  <div className="font-bold text-ink mt-0.5">{selectedArtwork.foldingTime}</div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-ink/15 flex items-center justify-between">
                <span className="font-hand text-lg text-ink">
                  Folded by Garv Bansal
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedArtwork(null);
                    onOpenContact();
                  }}
                  className="btn-sticker bg-highlight text-ink font-mono text-xs uppercase font-bold"
                >
                  Ask about this piece →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
