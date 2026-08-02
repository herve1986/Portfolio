import React from 'react';
import { FibonacciSpiral } from './FibonacciSpiral';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[calc(100vh-80px)] max-w-[1400px] mx-auto px-6 sm:px-10 pt-28 pb-12 border-b border-white/10 flex flex-col">

      {/* Top Subtitle */}
      <div className="flex items-center gap-4 mb-12 text-xs sm:text-sm font-mono tracking-widest uppercase text-zinc-400">
        <span className="font-medium text-zinc-300">
          VANDENDRISSE Hervé
        </span>

        <span className="w-16 h-px bg-zinc-700" />

        <span>BACKEND DEVELOPEUR</span>
      </div>

      {/* Hero Content */}
      <div className="flex flex-1 flex-col lg:flex-row items-center justify-between gap-16 xl:gap-24">

        {/* Left Side */}
        <div className="w-full max-w-[680px] flex flex-col justify-center">

          <div className="leading-[0.95] select-none">
            <h1 className="font-syne font-extrabold uppercase tracking-tight text-white text-[clamp(3rem,5vw,5rem)]">
              BACKEND
            </h1>

            <h1 className="font-syne font-extrabold uppercase tracking-tight text-stroke-white text-[clamp(3rem,5vw,5rem)]">
              DEVELOPEUR
            </h1>
          </div>

          <p className="mt-8 max-w-[600px] text-lg sm:text-xl lg:text-2xl font-grotesk font-light leading-relaxed text-zinc-300">
            Je conçois les systèmes que vous ne voyez jamais, mais dont vous dépendez en permanence.
          </p>

        </div>

        {/* Right Side */}
        <div className="w-full max-w-[350px] shrink-0 flex justify-center lg:justify-end">
          <FibonacciSpiral />
        </div>

      </div>

    </section>
  );
};