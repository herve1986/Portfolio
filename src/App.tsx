import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { StackSection } from './components/TechnologySection';
import { WorkSection } from './components/ProjectsSection';
import { TrajectorySection } from './components/TrajectorySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('about');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'technology', 'projects', 'path', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#070709] text-zinc-100 min-h-screen relative font-grotesk selection:bg-white selection:text-black bg-grain">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.05),rgba(255,255,255,0))]" />

      <Navbar activeSection={activeSection} />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <StackSection />
        <WorkSection />
        <TrajectorySection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
