import React, { useState, useEffect } from 'react';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'about', label: 'A PROPOS', num: '01' },
    { id: 'technology', label: 'TECHNOLOGIES', num: '02' },
    { id: 'projects', label: 'PROJETS', num: '03' },
    { id: 'path', label: 'PATH', num: '04' },
    { id: 'contact', label: 'CONTACT', num: '05' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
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
        {/* Brand Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 group cursor-pointer text-left focus:outline-none"
        >
          <span className="w-2 h-2 rounded-full bg-white group-hover:scale-125 transition-transform duration-300" />
          <span className="font-syne font-extrabold text-2xl tracking-widest text-white uppercase group-hover:opacity-90">
            ORBIT<span className="text-white">.</span>
          </span>
        </button>

        {/* Navigation Items */}
        <nav className="hidden md:flex items-center gap-8 font-mono text-[12px] tracking-widest">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center gap-1.5 transition-colors duration-200 cursor-pointer focus:outline-none ${
                  isActive ? 'text-white font-medium' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span className="text-zinc-500 text-[11px]">{item.num}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2 font-mono text-xs text-zinc-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>PARIS, FR</span>
        </div>
      </div>
    </header>
  );
};
