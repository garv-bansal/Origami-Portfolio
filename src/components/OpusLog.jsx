import React from 'react';
import { OPUS_LOGS } from '../data/opusLog';
import { SectionLabel, Tape, Stamp, Hand } from './scrap';
import { GitCommit, Calendar, Clock, Bookmark } from 'lucide-react';

export const OpusLog = () => {
  return (
    <section id="opus" className="relative py-24 px-5 sm:px-8 border-b border-ink/10 bg-paper">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <SectionLabel path="archive/opus_chronology.log">Atelier Chronology</SectionLabel>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-ink mt-2">
              The Fold Opus Log
            </h2>
            <p className="font-mono text-sm text-pencil mt-2 max-w-xl">
              Chronological log of major origami folds, experimental crease discoveries, and exhibition works completed in the atelier.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Stamp rotate={-2} color="var(--pen)">CHRONOLOGICAL ARCHIVE</Stamp>
            <Tape rotate={2} stripe>150+ ENTRIES</Tape>
          </div>
        </div>

        {/* Timeline Log Entries */}
        <div className="relative border-l-2 border-ink/20 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-8">
          {OPUS_LOGS.map((entry, index) => (
            <div key={entry.hash} className="relative group">
              {/* Timeline knot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-paper border-2 border-ink group-hover:bg-marker group-hover:scale-125 transition-all duration-200" />

              {/* Log Entry Box */}
              <div className="bg-cream rounded-xl border border-ink/15 p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-pen bg-paper px-2 py-0.5 rounded border border-ink/10">
                      {entry.hash}
                    </span>
                    <span className="font-mono text-xs text-pencil flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {entry.date}
                    </span>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full font-mono text-[0.68rem] font-bold text-ink bg-highlight/70 border border-ink/15">
                    {entry.tag}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-ink">
                  {entry.title}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-mono text-pencil">
                  <span className="bg-paper px-2 py-0.5 rounded border border-ink/10">
                    📐 {entry.paper}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-marker" />
                    {entry.duration}
                  </span>
                  <span className="text-mint font-semibold">
                    ✓ {entry.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center">
          <Hand color="var(--pencil)" rotate={-1} className="text-base">
            All historic folds preserved in archival temperature-controlled portfolios.
          </Hand>
        </div>
      </div>
    </section>
  );
};
