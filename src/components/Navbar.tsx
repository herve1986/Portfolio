import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);

  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    {
      id: 'about',
      label: t.navbar.about,
      num: '01',
    },
    {
      id: 'technology',
      label: t.navbar.technologies,
      num: '02',
    },
    {
      id: 'projects',
      label: t.navbar.projects,
      num: '03',
    },
    {
      id: 'path',
      label: t.navbar.trajectory,
      num: '04',
    },
    {
      id: 'contact',
      label: t.navbar.contact,
      num: '05',
    },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#070709]/90 backdrop-blur-md border-white/10 py-4'
          : 'bg-[#070709]/70 backdrop-blur-sm border-white/5 py-5'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 flex items-center justify-between">
        
        {/* Brand + Language Switch */}
        <div className="flex items-center gap-6">
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
            className="flex items-center gap-2.5 group cursor-pointer text-left focus:outline-none"
          >
            <span className="font-syne font-extrabold text-2xl tracking-widest text-white uppercase group-hover:opacity-90">
              <span className="text-white">HV.Dev</span>
            </span>
          </button>

          <div className="flex items-center gap-2 font-mono text-[13px] tracking-widest uppercase">
            <button
              onClick={() => setLanguage('fr')}
              className={`cursor-pointer transition-colors duration-200 ${
                language === 'fr'
                  ? 'text-white'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
              aria-label="Passer en français"
            >
              FR
            </button>

            <span className="text-zinc-700">/</span>

            <button
              onClick={() => setLanguage('en')}
              className={`cursor-pointer transition-colors duration-200 ${
                language === 'en'
                  ? 'text-white'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
              aria-label="Switch to English"
            >
              ENG
            </button>
          </div>
        </div>
        
        {/* Navigation + Language */}
        <div className="hidden md:flex items-center">
          {/* Navigation Items */}
          <nav className="flex items-center gap-8 font-mono text-[13px] tracking-widest">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center gap-1.5 transition-colors duration-200 cursor-pointer focus:outline-none ${
                    isActive
                      ? 'text-white font-medium'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span className="text-zinc-500 text-[11px]">
                    {item.num}
                  </span>

                  <span className="uppercase">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          
        </div>
      </div>
    </header>
  );
};