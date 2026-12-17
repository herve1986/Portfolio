import React, { useEffect } from 'react';
import { Square } from './Square';
import { useLanguage } from '../context/LanguageContext';
import { API_URL, BUMBLEBEES_API_URL } from './config/api';

const wakeServer = async () => {
  try {
    await Promise.allSettled([
      await fetch(`${API_URL}/api/Universes`),
      await fetch(`${BUMBLEBEES_API_URL}/concerts/`)
    ]);
  }
  catch (error) {
    console.error('Error waking server:', error);
  }
};

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();

  useEffect(() => {
    wakeServer();
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-80px)] max-w-[1400px] mx-auto px-6 sm:px-10 pt-28 pb-12 flex flex-col">

      {/* Top Subtitle */}
      <div className="flex items-center gap-4 mb-3 mt-8 text-sm sm:text-base font-mono tracking-widest uppercase text-zinc-400">
        <span className="font-medium text-zinc-300">
          VANDENDRISSE Hervé
        </span>

        <span className="w-16 h-px bg-zinc-700" />

        <span>{t.hero.role}</span>
      </div>

      {/* Hero Content */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_350px] items-center gap-16 lg:gap-24">

        {/* Left Side */}
        <div className="w-full min-w-0 flex flex-col justify-center">

          <div className="leading-[0.95] select-none">
            <h1 className="font-syne font-extrabold uppercase tracking-tight text-white text-[clamp(2.7rem,4.3vw,4.7rem)]">
              {t.hero.titleTop}
            </h1>

            <h1 className="font-syne font-extrabold uppercase tracking-tight text-stroke-white text-[clamp(2.7rem,4.3vw,4.7rem)]">
              {t.hero.titleBottom}
            </h1>
          </div>

          <p className="mt-8 max-w-[600px] text-lg sm:text-xl lg:text-2xl font-grotesk font-light leading-relaxed text-zinc-300">
            {t.hero.description}
          </p>

        </div>

        {/* Right Side */}
        <div className="w-full flex justify-center lg:justify-end">
          <Square />
        </div>

      </div>

    </section>
  );
};