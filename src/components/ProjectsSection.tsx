import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ProjectCarousel } from './ProjectCarousel';
import { ProjectDetails } from './ProjectDetails';
import { projects } from '../data/project';

export const WorkSection: React.FC = () => {
  const [openProject, setOpenProject] = useState<string | null>(null);

  const toggleProject = (projectNum: string) => {
    setOpenProject((current) =>
      current === projectNum ? null : projectNum
    );
  };

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1400px] px-6 pt-24 pb-1 sm:px-10"
    >
      {/* Section Header */}
      <div className="mb-20 flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-zinc-400">
        <span className="text-zinc-500">[03]</span>

        <span className="font-semibold text-white">
          PROJETS
        </span>

        <div className="relative h-px flex-1 bg-white/30" />
      </div>

      {/* Projects List */}
      <div className="space-y-24">
        {projects.map((project) => {
          const isOpen = openProject === project.num;

          return (
            <div
              key={project.num}
              className="
                group relative
                grid grid-cols-1 items-center gap-8
                border-b border-transparent
                pb-20

                after:absolute
                after:bottom-0
                after:left-0
                after:h-px
                after:w-full
                after:bg-gradient-to-r
                after:from-transparent
                after:via-white/30
                after:to-transparent

                last:border-0
                last:after:hidden

                lg:grid-cols-12
              "
            >
              {/* Left Info */}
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
                    className="
                      inline-flex items-center gap-3
                      border border-white/30
                      bg-white/[0.06]
                      px-4 py-2.5
                      font-mono-tech
                      text-[10px]
                      uppercase
                      tracking-[0.22em]
                      text-white
                      transition-all
                      duration-300
                      hover:border-white
                      hover:bg-white
                      hover:text-black
                    "
                  >
                    <span>
                      {isOpen ? 'Masquer' : 'Tester l’API'}
                    </span>

                    <ChevronDown
                      aria-hidden="true"
                      className={`
                        h-3.5
                        w-3.5
                        transition-transform
                        duration-300
                        ${isOpen ? 'rotate-180' : ''}
                      `}
                    />
                  </button>
                </div>
              </div>

              {/* Images */}
              <div className="w-full lg:col-span-4">
                <ProjectCarousel images={project.images} />
              </div>

              {/* Description + Technologies */}
              <div className="flex flex-col justify-between space-y-6 lg:col-span-3">
                <p className="font-grotesk text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="
                        border border-white/15
                        bg-white/[0.02]
                        px-2.5 py-1
                        font-mono
                        text-[10px]
                        uppercase
                        tracking-wider
                        text-zinc-300
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Details */}
              {isOpen && project.playground && (
                <div className="col-span-full w-full">
                  <ProjectDetails
                    title={project.title}
                    playground={project.playground}
                  />
                </div>
              )}

              {/* Temporary message for projects without playground */}
              {isOpen && !project.playground && (
                <div className="col-span-full w-full">
                  <div className="mt-10 border border-white/10 bg-white/[0.02] p-8">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500">
                      Playground bientôt disponible pour {project.title}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};