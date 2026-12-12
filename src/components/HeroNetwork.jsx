import React, { useRef, useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, Draggable, prefersReducedMotion } from '../lib/gsap';

// The interactive origami network:
// Paper Sheets → Folding Steps → Sculptures
const PAPERS = [
  { id: 'p0', label: 'Kraft Paper', color: '#ba8c59', desc: 'Durable, holds firm creases' },
  { id: 'p1', label: 'Washi', color: '#ff8fb1', desc: 'Soft fibrous texture from Japan' },
  { id: 'p2', label: 'Duo Foil', color: '#3ae88a', desc: 'Metallic shine with two-tone sides' },
  { id: 'p3', label: 'Tant Paper', color: '#2f6bff', desc: 'Crisp colored paper for sharp models' },
];

const STEPS = [
  { id: 's0', label: 'Valley Folds', desc: 'Folds that sink inward (dashed line)' },
  { id: 's1', label: 'Mountain Folds', desc: 'Folds that point outward like a ridge' },
  { id: 's2', label: 'Pleat Folds', desc: 'Accordion-like steps creating scales & feathers' },
  { id: 's3', label: 'Shaping', desc: 'Curving wings, head, and claws with fingers' },
];

const OUTPUT = {
  id: 'out',
  label: 'Origami Sculptures',
  desc: 'Single uncut sheet transformed into dragon & mythical art.',
  color: '#ff5a1f',
};

const W = 460;
const H = 460;
const Y = { papers: 70, steps: 230, out: 380 };

const xs = (n) => Array.from({ length: n }, (_, i) => 55 + (i * 350) / Math.max(n - 1, 1));

const NODES_DATA = [
  ...PAPERS.map((p, i) => ({
    id: p.id,
    layer: 'paper',
    x: xs(PAPERS.length)[i],
    y: Y.papers,
    r: 10,
    fill: p.color,
    label: p.label,
    desc: p.desc,
  })),
  ...STEPS.map((s, i) => ({
    id: s.id,
    layer: 'step',
    x: xs(STEPS.length)[i],
    y: Y.steps,
    r: 10,
    fill: 'var(--highlight)',
    label: s.label,
    desc: s.desc,
  })),
  {
    id: OUTPUT.id,
    layer: 'out',
    x: W / 2,
    y: Y.out,
    r: 16,
    fill: OUTPUT.color,
    label: OUTPUT.label,
    desc: OUTPUT.desc,
  },
];

export const HeroNetwork = () => {
  const rootRef = useRef(null);
  const [activeNode, setActiveNode] = useState(null);
  const [positions, setPositions] = useState(() =>
    NODES_DATA.reduce((acc, n) => ({ ...acc, [n.id]: { x: n.x, y: n.y } }), {})
  );

  // Bezier curve connector
  const getCurve = (aId, bId) => {
    const a = positions[aId] || NODES_DATA.find((n) => n.id === aId);
    const b = positions[bId] || NODES_DATA.find((n) => n.id === bId);
    if (!a || !b) return '';
    const k = (b.y - a.y) * 0.5;
    return `M ${a.x} ${a.y} C ${a.x} ${a.y + k}, ${b.x} ${b.y - k}, ${b.x} ${b.y}`;
  };

  useGSAP(
    () => {
      if (prefersReducedMotion() || !rootRef.current) return undefined;

      // Make network nodes grab & stretchable
      const draggables = Draggable.create('.hn-node', {
        type: 'x,y',
        edgeResistance: 0.8,
        onDrag() {
          const id = this.target.getAttribute('data-id');
          const node = NODES_DATA.find((n) => n.id === id);
          if (node) {
            setPositions((prev) => ({
              ...prev,
              [id]: { x: node.x + this.x, y: node.y + this.y },
            }));
          }
        },
        onRelease() {
          const id = this.target.getAttribute('data-id');
          const node = NODES_DATA.find((n) => n.id === id);
          gsap.to(this.target, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.4)',
            onUpdate: () => {
              if (node) {
                setPositions((prev) => ({
                  ...prev,
                  [id]: { x: node.x + gsap.getProperty(this.target, 'x'), y: node.y + gsap.getProperty(this.target, 'y') },
                }));
              }
            },
          });
        },
      });

      return () => draggables.forEach((d) => d.kill());
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="relative w-full max-w-[460px] mx-auto select-none">
      {/* Network Frame Box */}
      <div className="relative rounded-2xl bg-cream border-2 border-ink p-4 shadow-xl overflow-hidden dotgrid">
        {/* Top Header Tag */}
        <div className="flex items-center justify-between border-b border-ink/15 pb-2.5 mb-2">
          <div className="flex items-center gap-1.5 font-mono text-[0.68rem] font-bold text-ink uppercase">
            <span className="w-2 h-2 rounded-full bg-marker animate-pulse" />
            <span>Interactive Folding Graph</span>
          </div>
          <span className="font-mono text-[0.65rem] text-pencil">Drag nodes to stretch</span>
        </div>

        {/* SVG Network */}
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible">
          {/* Edges from papers to steps */}
          {PAPERS.map((p) =>
            STEPS.map((s) => {
              const isLit = activeNode && (activeNode.id === p.id || activeNode.id === s.id || activeNode.id === 'out');
              return (
                <path
                  key={`${p.id}-${s.id}`}
                  d={getCurve(p.id, s.id)}
                  stroke={isLit ? 'var(--pen)' : 'rgba(20, 20, 20, 0.15)'}
                  strokeWidth={isLit ? 2 : 1}
                  strokeDasharray={isLit ? 'none' : '3 3'}
                  fill="none"
                  className="transition-colors duration-200"
                />
              );
            })
          )}

          {/* Edges from steps to output */}
          {STEPS.map((s) => {
            const isLit = activeNode && (activeNode.id === s.id || activeNode.id === 'out');
            return (
              <path
                key={`${s.id}-out`}
                d={getCurve(s.id, OUTPUT.id)}
                stroke={isLit ? 'var(--marker)' : 'rgba(20, 20, 20, 0.2)'}
                strokeWidth={isLit ? 2.5 : 1.2}
                fill="none"
                className="transition-colors duration-200"
              />
            );
          })}

          {/* Nodes */}
          {NODES_DATA.map((n) => {
            const pos = positions[n.id] || n;
            const isHovered = activeNode?.id === n.id;
            return (
              <g
                key={n.id}
                data-id={n.id}
                className="hn-node cursor-grab active:cursor-grabbing"
                onPointerEnter={() => setActiveNode(n)}
                onPointerLeave={() => setActiveNode(null)}
                style={{ transform: `translate3d(${pos.x - n.x}px, ${pos.y - n.y}px, 0)` }}
              >
                {/* Node halo */}
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={n.r + (isHovered ? 6 : 2)}
                  fill="none"
                  stroke={n.fill}
                  strokeWidth={isHovered ? 2 : 1}
                  opacity={isHovered ? 1 : 0.4}
                />
                {/* Center circle */}
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={n.r}
                  fill={n.fill}
                  stroke="var(--ink)"
                  strokeWidth="2"
                />
                {/* Label text */}
                <text
                  x={n.x}
                  y={n.layer === 'papers' ? n.y - 15 : n.layer === 'steps' ? n.y + 20 : n.y + 28}
                  textAnchor="middle"
                  className="font-mono text-[10px] font-bold fill-ink select-none pointer-events-none"
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Bottom Readout Card */}
        <div className="mt-2 p-3 rounded-xl bg-paper border border-ink/15 min-h-[64px] flex flex-col justify-center">
          {activeNode ? (
            <div className="animate-in fade-in duration-150">
              <div className="flex items-center gap-1.5 font-mono text-[0.68rem] text-pencil uppercase font-bold">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeNode.fill }} />
                <span>{activeNode.layer.toUpperCase()}</span>
                <span>·</span>
                <span className="text-ink">{activeNode.label}</span>
              </div>
              <p className="text-xs text-pencil mt-0.5 leading-snug font-sans">
                {activeNode.desc}
              </p>
            </div>
          ) : (
            <div className="text-center font-hand text-base text-pencil">
              ✨ Hover or drag any node to trace the folding path
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
