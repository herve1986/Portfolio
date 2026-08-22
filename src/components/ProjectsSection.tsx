import React, { useState } from 'react';
import { ProjectCarousel } from './ProjectCarousel';
import { ChevronDown } from 'lucide-react';
import { ProjectDetails } from './ProjectDetails';

export const WorkSection: React.FC = () => {
  const [openProject, setOpenProject] = useState<string | null>(null);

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
      ],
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
      ],
    },
    {
      num: '003',
      title: 'Warhammer Proxy Tactical',
      subtitle: "APPLICATION DE GESTION DES FICHIERS D'IMPRESSION 3D — 2026",
      seed: 3,
      description:
        "Application de gestion des fichiers d'impression 3D pour les figurines des jeux Warhammer.",
      tech: ['C#', 'REACT', 'DOCKER', 'POSTGRESQL'],
      images: [
        'images/ProxyTactical1.png',
        'images/ProxyTactical2.png',
        'images/ProxyTactical3.png',
      ],
    },
  ];

  const toggleProject = (projectNum: string) => {
    setOpenProject((current) =>
      current === projectNum ? null : projectNum
    );
  };

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10"
    >
      {/* Section Header Line */}
      <div className="mb-20 flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-zinc-400">
        <span className="text-zinc-500">[03]</span>
        <span className="font-semibold text-white">PROJETS</span>
        <div className="relative h-px flex-1 bg-white/30" />
      </div>

      {/* Projects List */}
      <div className="space-y-24">
        {projects.map((project) => {
          const isOpen = openProject === project.num;

          return (
            <div
              key={project.num}
              className="group relative grid grid-cols-1 items-center gap-8 border-b border-transparent pb-20 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-gradient-to-r after:from-transparent after:via-white/30 after:to-transparent last:border-0 last:after:hidden lg:grid-cols-12"
            >
              {/* Left Info Column */}
              <div className="flex items-start gap-6 lg:col-span-5">
                <span className="pt-3 font-mono text-xs text-zinc-500">
                  {project.num}
                </span>

                <div className="space-y-3">
                  <h3 className="font-syne text-4xl font-bold text-white transition-colors group-hover:text-zinc-200 sm:text-5xl">
                    {project.title}
                  </h3>

                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    {project.subtitle}
                  </p>

                  <button
                    type="button"
                    onClick={() => toggleProject(project.num)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.25em] text-zinc-400 transition-colors hover:text-white"
                  >
                    <span>{isOpen ? 'Fermer' : 'Inspecter'}</span>

                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Images Column */}
              <div className="w-full lg:col-span-4">
                <ProjectCarousel images={project.images} />
              </div>

              {/* Right Details Column */}
              <div className="flex flex-col justify-between space-y-6 lg:col-span-3">
                <p className="font-grotesk text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/15 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
                {isOpen && (
                  <div className="col-span-full">
                    <ProjectDetails
                      title={project.title}
                      description={project.description}
                      tech={project.tech}
                    />
                  </div>
                )}
            </div>
          );
        })}
      </div>
    </section>
  );
};