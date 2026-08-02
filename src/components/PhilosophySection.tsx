import React from 'react';

export const ManifestoSection: React.FC = () => {
  const points = [
    {
      num: '01',
      title: 'Systems over surfaces',
      desc: 'Interfaces come and go. The value lives in the architecture beneath — the queues, the schemas, the invariants that hold at 3AM under load. I build for that layer.',
      activeDot: true,
    },
    {
      num: '02',
      title: 'Boring is a feature',
      desc: 'Predictable systems let teams sleep. I favour proven primitives, clear boundaries and observability over clever abstractions that impress in review and fail in production.',
      activeDot: false,
    },
    {
      num: '03',
      title: 'Scale is a sequence',
      desc: 'Like Fibonacci, growth compounds from simple rules. Design the core right, and capacity becomes an equation, not a crisis.',
      activeDot: false,
    },
  ];

  return (
    <section id="philosophie" className="py-24 border-b border-white/10 px-6 sm:px-10 max-w-[1400px] mx-auto">
      {/* Section Header Line */}
      <div className="flex items-center gap-4 text-xs font-mono tracking-widest text-zinc-400 uppercase mb-16">
        <span className="text-zinc-500">[01]</span>
        <span className="text-white font-semibold">PHILOSOPHIE</span>
        <div className="flex-1 h-px bg-white/10 relative">
          <div className="absolute left-8 -top-1 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Subtitle Column */}
        <div className="lg:col-span-4 text-xs font-mono tracking-widest text-zinc-500 uppercase">
          AURÉLIEN FIBONACCI — PARIS, FR
        </div>

        {/* Right Manifesto Items Column */}
        <div className="lg:col-span-8 space-y-16">
          {points.map((item) => (
            <div
              key={item.num}
              className="group relative border-b border-white/5 pb-12 transition-all duration-300 hover:border-white/20"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-baseline gap-6 sm:gap-10">
                  <span className="font-mono text-sm text-zinc-500">{item.num}</span>
                  <div className="space-y-4">
                    <h3 className="text-3xl sm:text-4xl font-syne font-bold text-white group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-zinc-400 text-base sm:text-lg font-grotesk font-light leading-relaxed max-w-2xl">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {item.activeDot && (
                  <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)] mt-3 shrink-0" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
