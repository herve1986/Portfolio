import React from 'react';
import { ProjectCanvas } from './ProjectCanvas';

export const WorkSection: React.FC = () => {
  const projects = [
    {
      num: '001',
      title: 'Helix Ledger',
      subtitle: 'FINANCIAL CORE — 2025',
      seed: 1,
      description:
        'A double-entry ledger processing 40k transactions/sec with exactly-once semantics and sub-millisecond p99 reads.',
      tech: ['GO', 'POSTGRESQL', 'KAFKA'],
    },
    {
      num: '002',
      title: 'Spiral Mesh',
      subtitle: 'SERVICE PLATFORM — 2024',
      seed: 2,
      description:
        'Internal service mesh and gateway unifying 60+ microservices with automatic retries, tracing and circuit breaking.',
      tech: ['RUST', 'GRPC', 'KUBERNETES'],
    },
    {
      num: '003',
      title: 'Chronos Queue',
      subtitle: 'DISTRIBUTED ENGINE — 2023',
      seed: 3,
      description:
        'Distributed task engine with priority queuing, dead-letter routing, and real-time execution guarantees.',
      tech: ['PYTHON', 'REDIS', 'DOCKER'],
    },
  ];

  return (
    <section id="work" className="py-24 border-b border-white/10 px-6 sm:px-10 max-w-[1400px] mx-auto">
      {/* Section Header Line */}
      <div className="flex items-center gap-4 text-xs font-mono tracking-widest text-zinc-400 uppercase mb-20">
        <span className="text-zinc-500">[03]</span>
        <span className="text-white font-semibold">SELECTED WORK</span>
        <div className="flex-1 h-px bg-white/10 relative">
          <div className="absolute left-[12%] -top-1 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-24">
        {projects.map((project) => (
          <div
            key={project.num}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-white/5 pb-20 last:border-0"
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

            {/* Center Canvas Column */}
            <div className="lg:col-span-4 w-full">
              <ProjectCanvas seed={project.seed} title={project.title} />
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
