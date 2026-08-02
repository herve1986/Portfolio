import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 sm:px-10 max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-xs text-zinc-500 uppercase tracking-widest">
      <div className="flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
        <span>ORBIT. © 2026 — AURÉLIEN FIBONACCI</span>
      </div>

      <div className="flex items-center gap-6 text-[11px] text-zinc-500">
        <span>ALL SYSTEMS OPERATIONAL</span>
        <span className="text-zinc-700">•</span>
        <span>LATENCY 0.4MS</span>
      </div>
    </footer>
  );
};
