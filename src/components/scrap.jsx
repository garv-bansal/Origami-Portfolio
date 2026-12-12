import React from 'react';

// Repo/Atelier breadcrumb label
export const SectionLabel = ({ path, bare = false, children, className = '' }) => (
  <p className={`nb-label ${className}`}>
    {!bare && (
      <>
        <span className="text-marker font-mono font-bold">PORTFOLIO</span>
        <span className="opacity-40">/</span>
      </>
    )}
    {path && <span className="font-bold text-ink">{path}</span>}
    {children && <span className="opacity-75">{children}</span>}
  </p>
);

// Deterministic short hash for fold entries
export const shortHash = (s) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  return 'cp_' + h.toString(16).padStart(8, '0').slice(0, 6);
};

// Horizontal tear-off perforation
export const Perforation = ({ className = '' }) => (
  <div className={`perforation w-full ${className}`} aria-hidden="true" />
);

export const Mark = ({ children, color, className = '' }) => (
  <span className={`mark ${className}`} style={color ? { '--mark': color } : undefined}>
    {children}
  </span>
);

export const Hand = ({ children, className = '', rotate = 0, color, style }) => (
  <span
    className={`font-hand inline-block ${className}`}
    style={{ transform: `rotate(${rotate}deg)`, color, ...style }}
  >
    {children}
  </span>
);

export const Tape = ({ children, rotate = -2, tone = '', stripe = false, className = '', style }) => (
  <span
    className={`tape ${stripe ? 'tape--stripe' : ''} ${tone ? `tape--${tone}` : ''} ${className}`}
    style={{ '--r': `${rotate}deg`, ...style }}
  >
    {children}
  </span>
);

export const PostIt = ({ children, rotate = -2, tone = '', className = '', style }) => (
  <div className={`postit ${tone ? `postit--${tone}` : ''} ${className}`} style={{ '--r': `${rotate}deg`, ...style }}>
    {children}
  </div>
);

export const Polaroid = React.forwardRef(
  ({ src, alt = '', caption, sub, rotate = 0, className = '', style, children, ...rest }, ref) => (
    <div ref={ref} className={`polaroid ${className}`} style={{ '--r': `${rotate}deg`, ...style }} {...rest}>
      <div className="relative overflow-hidden bg-[#ded7c8] aspect-square flex items-center justify-center">
        {src ? (
          <img src={src} alt={alt} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          children
        )}
      </div>
      {caption && <p className="polaroid__caption">{caption}</p>}
      {sub && <p className="font-mono text-[0.7rem] tracking-wider uppercase text-pencil mt-1">{sub}</p>}
    </div>
  )
);

export const Stamp = ({ children, rotate = -8, color, className = '', style }) => (
  <span className={`stamp ${className}`} style={{ '--r': `${rotate}deg`, '--stamp': color, ...style }}>
    {children}
  </span>
);

export const Sticker = React.forwardRef(({ children, bg = '#fff', fg, className = '', style, ...rest }, ref) => (
  <span ref={ref} className={`sticker diecut ${className}`} style={{ '--bg': bg, '--fg': fg, ...style }} {...rest}>
    {children}
  </span>
));

export const StickerButton = ({ href, onClick, children, bg = '#fff', fg, rotate = 0, className = '', ...rest }) => {
  const style = { '--bg': bg, '--fg': fg, '--r': `${rotate}deg` };
  const cls = `btn-sticker cursor-pointer ${className}`;
  if (href) {
    return (
      <a href={href} className={cls} style={style} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls} style={style} {...rest}>
      {children}
    </button>
  );
};

// Hand-drawn scribble arrow
export const Scribble = ({ className = '', color = 'var(--redpen)', flip = false, style }) => (
  <svg
    viewBox="0 0 120 60"
    className={className}
    style={{ transform: flip ? 'scaleX(-1)' : undefined, ...style }}
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10 40 C 35 15, 75 10, 105 32" />
    <path d="M90 20 L 108 34 L 92 48" />
  </svg>
);
