import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  const aboutPoints = t.about.points.map((point, index) => ({
    num: `0${index + 1}`,
    title: point.title,
    desc: point.desc,
  }));

  return (
    <section
      id="about"
      className="scroll-mt-24 mx-auto max-w-[1400px] px-6 py-24 sm:px-10"
    >
      {/* En-tête de la section */}
      <div className="mb-16 flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-zinc-400">
        <span className="text-zinc-500">[01]</span>

        <span className="font-semibold text-white">
          {t.about.sectionTitle}
        </span>

        <div className="relative h-px flex-1 bg-white/30" />
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Colonne de gauche */}
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Hervé Vandendrisse
          </p>

          <p className="mt-4 max-w-xs font-grotesk text-sm leading-relaxed text-zinc-400">
            {t.about.roleDescription}
          </p>
        </div>

        {/* Colonne de droite */}
        <div className="space-y-16 lg:col-span-8">
          {aboutPoints.map((item) => (
            <article
              key={item.num}
              className="group relative border-b border-white/10 pb-12 transition-all duration-300 hover:border-white/40"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-baseline gap-6 sm:gap-10">
                  <span className="font-mono text-sm text-zinc-500">
                    {item.num}
                  </span>

                  <div className="space-y-4">
                    <h3 className="font-syne text-3xl font-bold text-white transition-colors sm:text-4xl">
                      {item.title}
                    </h3>

                    <p className="max-w-2xl font-grotesk text-base font-light leading-relaxed text-zinc-400 sm:text-lg">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};