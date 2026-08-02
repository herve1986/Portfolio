import React from 'react';

export const StackSection: React.FC = () => {
  const categories = [
    {
      num: '01',
      title: 'LANGUAGES',
      items: ['Go', 'Python', 'Rust', 'TypeScript', 'SQL'],
    },
    {
      num: '02',
      title: 'DATA',
      items: ['PostgreSQL', 'Redis', 'Kafka', 'ClickHouse', 'MongoDB'],
    },
    {
      num: '03',
      title: 'INFRA',
      items: ['Kubernetes', 'Docker', 'Terraform', 'AWS', 'gRPC'],
    },
    {
      num: '04',
      title: 'PRACTICE',
      items: ['Event-Driven', 'DDD', 'Observability', 'CI/CD', 'Load Testing'],
    },
  ];

  return (
    <section id="stack" className="py-24 border-b border-white/10 px-6 sm:px-10 max-w-[1400px] mx-auto">
      {/* Section Header Line */}
      <div className="flex items-center gap-4 text-xs font-mono tracking-widest text-zinc-400 uppercase mb-16">
        <span className="text-zinc-500">[02]</span>
        <span className="text-white font-semibold">THE STACK</span>
        <div className="flex-1 h-px bg-white/10 relative">
          <div className="absolute left-[35%] -top-1 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
        </div>
      </div>

      {/* 2x2 Bordered Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 border border-white/10 divide-y md:divide-y-0 md:divide-x border-collapse">
        {categories.map((cat, idx) => (
          <div
            key={cat.num}
            className={`p-8 sm:p-12 bg-white/[0.01] hover:bg-white/[0.03] transition-colors duration-300 ${
              idx >= 2 ? 'border-t border-white/10' : ''
            }`}
          >
            {/* Box Header */}
            <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-zinc-500 uppercase mb-10">
              <span>{cat.num}</span>
              <span>{cat.title}</span>
            </div>

            {/* Technologies List */}
            <div className="flex flex-wrap gap-x-6 gap-y-4 items-baseline">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="font-syne font-medium text-3xl sm:text-4xl text-zinc-100 hover:text-white transition-all cursor-default hover:translate-x-1 inline-block"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
