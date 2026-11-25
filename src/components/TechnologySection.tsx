import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const StackSection: React.FC = () => {
  const { t } = useLanguage();

  const categories = [
    {
      num: '01',
      title: t.stackSection.categories.languages,
      items: ['C#.NET (Entity Framework, ASP.NET)', 'Java (Spring, Maven, Hibernate)', 'Python (FastAPI)', 'PHP', 'React'],
    },
    {
      num: '02',
      title: t.stackSection.categories.databases,
      items: ['PostgreSQL', 'SQL Server', 'MySql'],
    },
    {
      num: '03',
      title: t.stackSection.categories.infrastructure,
      items: ['Docker', 'Azure'],
    },
    {
      num: '04',
      title: t.stackSection.categories.tools,
      items: ['Git', 'Postman', 'Swagger'],
    },
  ];

  return (
    <section id="technology" className="py-24 px-6 sm:px-10 max-w-[1400px] mx-auto">
      {/* Section Header Line */}
      <div className="flex items-center gap-4 text-xs font-mono tracking-widest text-zinc-400 uppercase mb-16">
        <span className="text-zinc-500">[02]</span>
        <span className="text-white font-semibold">
          {t.stackSection.sectionTitle}
        </span>
        <div className="flex-1 h-px bg-white/30 relative"></div>
      </div>

      {/* 2x2 Bordered Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 border border-white/10 divide-y divide-white/10 md:divide-y-0 md:divide-x">
        {categories.map((cat) => (
          <div
            key={cat.num}
            className="p-8 sm:p-12 bg-white/[0.01] hover:bg-white/[0.05] transition-colors duration-300"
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
                  className="pb-2 font-grotesk font-medium text-3xl sm:text-4xl text-zinc-100 hover:text-white transition-all cursor-default hover:translate-x-1 inline-block"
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