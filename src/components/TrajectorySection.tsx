import React from 'react';

export const TrajectorySection: React.FC = () => {
  const pathItems = [
    {
      period: '2025 — Maintenant',
      role: 'Stage développeur Backend junior',
      company: 'SWCS',
      description:
        'Développement d\'applications pour les besoins internes de l\'entreprise, en utilisant des technologies modernes et en suivant les meilleures pratiques de développement.',
    },
    {
      period: '2024 — 2025',
      role: 'Stage Développeur Backend junior',
      company: 'Wall Industries',
      description:
        'Développement d\'applications backend pour la gestion des données internes.',
    },
    {
      period: '2024 — Maintenant',
      role: 'Etudiant comme developpeur',
      company: 'Ifapme',
      description:
        'Etudes en développement web backend, avec un accent sur les technologies modernes et les meilleures pratiques de développement.',
    },
  ];

  return (
    <section id="path" className="py-24 px-6 sm:px-10 max-w-[1400px] mx-auto">
      {/* Section Header Line */}
      <div className="flex items-center gap-4 text-xs font-mono tracking-widest text-zinc-400 uppercase mb-20">
        <span className="text-zinc-500">[04]</span>
        <span className="text-white font-semibold">PARCOURS</span>
        <div className="flex-1 h-px bg-white/30 relative">
          <div className="absolute left-[75%] -top-1 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
        </div>
      </div>

      {/* Timeline List */}
      <div className="space-y-16 relative">
        {pathItems.map((item, index) => (
          <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative group">
            {/* Left Column: Period */}
            <div className="md:col-span-3 font-mono text-xs text-zinc-500 uppercase tracking-widest pt-2">
              {item.period}
            </div>

            {/* Center Node Line Column */}
            <div className="hidden md:flex md:col-span-1 justify-center relative self-stretch">
              {/* Vertical line connecting nodes */}
              <div className="w-px bg-white/10 h-full absolute top-0 bottom-0" />
              {/* Node bullet */}
              <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] z-10 mt-3 group-hover:scale-125 transition-transform" />
            </div>

            {/* Right Column: Role & Details */}
            <div className="md:col-span-8 space-y-3 pl-0 md:pl-4">
              <h3 className="text-3xl sm:text-4xl font-syne font-bold text-white group-hover:text-zinc-100 transition-colors">
                {item.role}
              </h3>
              <p className="font-mono text-xs tracking-widest text-zinc-400 uppercase">{item.company}</p>
              <p className="text-zinc-300 font-grotesk text-base sm:text-lg font-light leading-relaxed max-w-2xl pt-2">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
