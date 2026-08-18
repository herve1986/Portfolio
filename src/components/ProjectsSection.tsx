import React from 'react';
import { ProjectCarousel } from './ProjectCarousel';

export const WorkSection: React.FC = () => {
  const projects = [
    {
      num: '001',
      title: 'Hub',
      subtitle: "PORTAIL D'ENTREPRISE — 2026",
      seed: 1,
      description:
        "Portail d'entreprise pour la gestion des applications.",
      tech: ['C#', 'REACT', 'SQL SERVER'],
      images: [
        'images/Hub1.png',
        'images/Hub2.png',
        'images/Hub3.png',
        'images/Hub4.png',
        'images/Hub5.png',
      ]
    },
    {
      num: '002',
      title: 'Note de frais',
      subtitle: 'APPLICATION DE GESTION DES NOTES DE FRAIS — 2026',
      seed: 2,
      description:
        'Application de gestion des notes de frais pour les déplacements professionnels.',
      tech: ['C#', 'REACT', 'SQL SERVER'],
      images: [
        'images/NoteDeFrais1.png',
        'images/NoteDeFrais2.png',
        'images/NoteDeFrais3.png',
        'images/NoteDeFrais4.png',
        'images/NoteDeFrais5.png',
      ]
    },
    {
      num: '003',
      title: 'Warhammer Proxy Tactical',
      subtitle: "APPLICATION DE GESTION DES FICHIERS D'IMPRESSION 3D — 2026",
      seed: 3,
      description:
        "Application de gestions des fichiers d'impression 3D pour les figurines des jeux Warhammer.",
      tech: ['C#', 'REACT', 'DOCKER', 'POSTGRESQL'],
      images: [
        'images/ProxyTactical1.png',
        'images/ProxyTactical2.png',
        'images/ProxyTactical3.png',
      ]
    },
  ];

  return (
    <section id="projects" className="py-24  px-6 sm:px-10 max-w-[1400px] mx-auto">
      {/* Section Header Line */}
      <div className="flex items-center gap-4 text-xs font-mono tracking-widest text-zinc-400 uppercase mb-20">
        <span className="text-zinc-500">[03]</span>
        <span className="text-white font-semibold">PROJETS</span>
        <div className="flex-1 h-px bg-white/30 relative"></div>
      </div>

      {/* Projects List */}
      <div className="space-y-24">
        {projects.map((project) => (
          <div
            key={project.num}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-20 last:border-0 border-b border-transparent relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-gradient-to-r after:from-transparent after:via-white/30 after:to-transparent last:after:hidden"
          >
            {/* Left Info Column */}
            <div className="lg:col-span-5 flex items-start gap-6">
              <span className="font-mono text-xs text-zinc-500 pt-3">{project.num}</span>
              <div className="space-y-3">
                <h3 className="text-4xl sm:text-5xl font-syne font-bold text-white group-hover:text-zinc-200 transition-colors">
                  {project.title}
                </h3>
                <p className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
                  {project.subtitle}
                </p>
              </div>
            </div>

            {/* Images column */}
            <div className="lg:col-span-4 w-full ">
              <ProjectCarousel images={project.images} />
            </div>

            {/* Right Details Column */}
            <div className="lg:col-span-3 flex flex-col justify-between space-y-6">
              <p className="text-zinc-300 font-grotesk text-sm sm:text-base leading-relaxed">
                {project.description}
              </p>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] tracking-wider px-2.5 py-1 border border-white/15 text-zinc-300 uppercase bg-white/[0.02]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
