import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navItems = [
    { id: 'about', label: t.navbar.about, num: '01' },
    { id: 'technology', label: t.navbar.technologies, num: '02' },
    { id: 'projects', label: t.navbar.projects, num: '03' },
    { id: 'path', label: t.navbar.trajectory, num: '04' },
    { id: 'contact', label: t.navbar.contact, num: '05' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
      });
    }

    setMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });

    setMenuOpen(false);
  };

  return (
    <>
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
              onClick={scrollToTop}
              className="flex items-center gap-2.5 group cursor-pointer text-left focus:outline-none"
            >
              <span className="font-syne font-extrabold text-2xl tracking-widest text-white uppercase group-hover:opacity-90">
                HV.Dev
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

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center">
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

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden relative z-[60] flex flex-col justify-center items-center w-10 h-10 gap-[6px] focus:outline-none"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span
              className={`w-6 h-[2px] bg-white transition-all duration-300 ${
                menuOpen ? 'rotate-45 translate-y-[4px]' : ''
              }`}
            />
            <span
              className={`w-6 h-[2px] bg-white transition-all duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-[4px]' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-40 bg-[#070709]/[0.98] backdrop-blur-xl lg:hidden transition-all duration-300 ${
          menuOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <nav className="flex flex-col justify-center items-center h-full gap-8 px-6 font-mono">
          {navItems.map((item, index) => {
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center gap-4 text-xl tracking-widest uppercase transition-all duration-300 ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-500 hover:text-white'
                }`}
                style={{
                  transitionDelay: menuOpen ? `${index * 50}ms` : '0ms',
                }}
              >
                <span className="text-xs text-zinc-600">
                  {item.num}
                </span>

                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Footer */}
        <div className="absolute bottom-10 left-0 right-0 flex justify-center">
          <span className="font-mono text-xs tracking-[0.3em] text-zinc-600 uppercase">
            HV.Dev — Portfolio
          </span>
        </div>
      </div>
    </>
  );
};
