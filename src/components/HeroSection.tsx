import React from 'react';
import { FibonacciSpiral } from './FibonacciSpiral';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[calc(100vh-80px)] pt-28 pb-12 flex flex-col justify-between border-b border-white/10 px-6 sm:px-10 max-w-[1400px] mx-auto">
      {/* Top Subtitle Row */}
      <div className="flex items-center gap-4 text-xs sm:text-sm font-mono tracking-widest text-zinc-400 uppercase mb-8 lg:mb-10">
        <span className="text-zinc-300 font-medium">VANDENDRISSE Hervé</span>
        <span className="h-px bg-zinc-700 w-12 sm:w-20 inline-block" />
    <span className="text-zinc-400">BACKEND DEVELOPER</span>
      </div>

      {/* Main Split Grid (Hero Headline Left, Fibonacci Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center my-auto w-full">
        {/* Left Headline Column */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8 min-w-0">
          <div className="space-y-1 select-none min-w-0">
            {/* BACKEND (Solid White) */}
            <h1 className="font-syne font-extrabold text-4xl sm:text-7xl md:text-8xl lg:text-[72px] xl:text-[92px] 2xl:text-[108px] leading-[0.95] tracking-tight text-white uppercase break-normal">
              BACKEND
            </h1>
            {/* DEVELOPER (Outlined Text) */}
            <h1 className="font-syne font-extrabold text-4xl sm:text-7xl md:text-8xl lg:text-[72px] xl:text-[92px] 2xl:text-[108px] leading-[0.95] tracking-tight text-stroke-white uppercase break-normal">
              DEVELOPER
            </h1>
          </div>

          {/* Subtext Tagline */}
          <p className="text-zinc-300 text-lg sm:text-xl lg:text-2xl font-grotesk font-light max-w-lg leading-snug pt-2 sm:pt-4">
            I design the systems you never see — but always depend on.
          </p>
        </div>

        {/* Right Fibonacci Graphic Column */}
        <div className="lg:col-span-5 w-full min-w-0">
          <FibonacciSpiral />
        </div>
      </div>

      {/* Hero Bottom Padding Spacer */}
      <div className="h-4" />
    </section>
  );
};

