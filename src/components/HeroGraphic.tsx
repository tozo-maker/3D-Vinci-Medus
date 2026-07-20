import React from 'react';

type GraphicType = 'home' | 'about' | 'hardware' | 'services' | 'journal' | 'contact' | 'georgia';

export const HeroGraphic = ({ type = 'home', className = '' }: { type?: GraphicType, className?: string }) => {
  return (
    <div className={`absolute top-0 right-0 w-full h-[80dvh] md:w-[60vw] md:h-[100dvh] pointer-events-none overflow-hidden z-0 flex items-center justify-end ${className}`}>
      
      {/* High-fidelity static architectural blueprint background */}
      <svg viewBox="0 0 1000 1000" className="w-full h-full max-w-[1000px] opacity-[0.15]">
        <defs>
          <pattern id="smallGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.25"/>
          </pattern>
          <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
            <rect width="100" height="100" fill="url(#smallGrid)"/>
            <path d="M 100 0 L 0 0 0 100" fill="none" stroke="currentColor" strokeWidth="1"/>
          </pattern>
          <linearGradient id="fade" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.8" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1000" height="1000" fill="url(#grid)" />

        {/* Isometric structural shapes, no animation, high technical detail */}
        <g stroke="currentColor" fill="none" strokeWidth="1.5" transform="translate(500, 500) scale(1.5)">
          {/* Hexagonal / Cube projection */}
          <path d="M 0 -100 L 86.6 -50 L 86.6 50 L 0 100 L -86.6 50 L -86.6 -50 Z" />
          <path d="M 0 0 L 0 -100 M 0 0 L 86.6 50 M 0 0 L -86.6 50" strokeWidth="1" strokeDasharray="4 4"/>
          
          <path d="M 0 -150 L 129.9 -75 L 129.9 75 L 0 150 L -129.9 75 L -129.9 -75 Z" strokeOpacity="0.5"/>
          
          <circle cx="0" cy="0" r="100" strokeWidth="0.5" strokeDasharray="2 4"/>
          <circle cx="0" cy="0" r="150" strokeWidth="0.5" strokeDasharray="1 6"/>
          
          {/* Alignment nodes */}
          <circle cx="86.6" cy="-50" r="3" fill="currentColor"/>
          <circle cx="-86.6" cy="-50" r="3" fill="currentColor"/>
          <circle cx="0" cy="100" r="3" fill="currentColor"/>

          {/* Technical crosshairs */}
          <path d="M -200 0 L 200 0 M 0 -200 L 0 200" strokeWidth="0.25" strokeOpacity="0.8"/>
          
          {/* Engineering measurement lines */}
          <path d="M 140 -75 L 150 -75 M 140 75 L 150 75 M 145 -75 L 145 75" strokeWidth="0.5" strokeOpacity="0.6"/>
          <text x="155" y="5" fontSize="8" fill="currentColor" opacity="0.6" style={{ fontFamily: 'monospace' }}>±0.05mm</text>
          
          <path d="M -140 -75 L -150 -75 M -140 75 L -150 75 M -145 -75 L -145 75" strokeWidth="0.5" strokeOpacity="0.6"/>
          <text x="-195" y="5" fontSize="8" fill="currentColor" opacity="0.6" style={{ fontFamily: 'monospace' }}>Ø 240</text>
        </g>
      </svg>
    </div>
  );
};
