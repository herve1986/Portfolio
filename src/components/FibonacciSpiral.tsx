import React from 'react';

export const FibonacciSpiral: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[480px] border border-white/10 p-6 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-white/[0.02] to-transparent">
      {/* Golden Ratio Grid Wireframe */}
      <svg
        viewBox="0 0 500 309"
        className="w-full h-auto max-h-[360px] my-auto opacity-90 transition-opacity duration-700 hover:opacity-100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Boundary Rectangle (Golden Ratio 500 x 309) */}
        <rect x="0.5" y="0.5" width="499" height="308" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

        {/* Subdivision 1: Square 309x309 on Left, 191x309 on Right */}
        <line x1="309" y1="0" x2="309" y2="309" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

        {/* Subdivision 2: Square 191x191 on Top Right, 191x118 on Bottom Right */}
        <line x1="309" y1="191" x2="500" y2="191" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

        {/* Subdivision 3: Square 118x118 on Bottom Right Left */}
        <line x1="427" y1="191" x2="427" y2="309" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

        {/* Subdivision 4: Horizontal division */}
        <line x1="309" y1="264" x2="427" y2="264" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

        {/* Subdivision 5: Vertical division */}
        <line x1="382" y1="191" x2="382" y2="264" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="2 2" />

        {/* Golden Spiral Path using SVG cubic/quadratic arcs */}
        <path
          d="
            M 0,309 
            A 309,309 0 0,1 309,0 
            A 191,191 0 0,1 500,191 
            A 118,118 0 0,1 427,309 
            A 73,73 0 0,1 354,264 
            A 45,45 0 0,1 382,219
            A 28,28 0 0,1 400,237
          "
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="1.5"
          fill="none"
          className="transition-all duration-1000"
        />

        {/* Dynamic Focal Center Pulse Dot */}
        <circle cx="382" cy="237" r="2" fill="#ffffff" className="animate-pulse" />
      </svg>

      {/* Footer Info inside spiral box */}
      <div className="flex justify-between items-end text-[11px] font-mono tracking-widest text-zinc-400 uppercase pt-4 border-t border-white/5">
        <span className="text-zinc-500">AVAILABLE FOR SELECT PROJECTS — 2026</span>
        <div className="flex items-center gap-2 text-zinc-400">
          <span>SCROLL</span>
          <span className="w-px h-3 bg-zinc-400 animate-pulse inline-block" />
        </div>
      </div>
    </div>
  );
};
