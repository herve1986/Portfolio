import React from 'react';

export const AboutSection: React.FC = () => {
  const aboutPoints = [
    {
      num: '01',
      title: 'Mon parcours',
      desc: "Je suis un développeur passionné par la création d'expériences numériques modernes, performantes et accessibles. Mon parcours m'a permis de travailler sur différents types de projets et de développer une approche technique.",
      activeDot: true,
    },
    {
      num: '02',
      title: 'Mon approche',
      desc: "Je conçois des architectures backend robustes, maintenables et capables d’évoluer avec les besoins du projet. Je privilégie des API claires, une bonne séparation des responsabilités, une gestion fiable des données et une attention particulière portée aux performances, à la sécurité et à l’observabilité.",
      activeDot: false,
    },
    {
      num: '03',
      title: 'Mes objectifs',
      desc: "Je souhaite continuer à développer mes compétences, découvrir de nouvelles technologies et participer à des projets ambitieux. Mon objectif est de créer des produits utiles qui combinent performance et fiabilité.",
      activeDot: false,
    },
  ];

  return (
    <section
      id="about"
      className="mx-auto max-w-[1400px] border-b border-white/10 px-6 py-24 sm:px-10"
    >
      {/* En-tête de la section */}
      <div className="mb-16 flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-zinc-400">
        <span className="text-zinc-500">[01]</span>

        <span className="font-semibold text-white">
          À propos
        </span>

        <div className="relative h-px flex-1 bg-white/10">
          <div className="absolute -top-1 left-8 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Colonne de gauche */}
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Hervé Vandendrisse
          </p>

          <p className="mt-4 max-w-xs font-grotesk text-sm leading-relaxed text-zinc-400">
            Développeur backend spécialisé dans la conception de systèmes fiables, performants et évolutifs.
          </p>
        </div>

        {/* Colonne de droite */}
        <div className="space-y-16 lg:col-span-8">
          {aboutPoints.map((item) => (
            <article
              key={item.num}
              className="group relative border-b border-white/5 pb-12 transition-all duration-300 hover:border-white/20"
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

                {item.activeDot && (
                  <div
                    aria-hidden="true"
                    className="mt-3 h-2.5 w-2.5 shrink-0 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]"
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

