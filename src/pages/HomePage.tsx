import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import { useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import Hero from '../components/Hero.tsx';
import About from '../components/About.tsx';
import Skills from '../components/Skills.tsx';
import Projects from '../components/Projects.tsx';
import Achievements from '../components/Achievements.tsx';
import Journey from '../components/Journey.tsx';
import Contact from '../components/Contact.tsx';

gsap.registerPlugin(ScrollTrigger);

export interface HomePageProps {
  introReady?: boolean;
}

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="hairline-divider mx-auto max-w-7xl px-4 sm:px-6"
    />
  );
}

export function HomePage({ introReady = true }: HomePageProps) {
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        lenis?.resize();
      });
    });

    let active = true;
    document.fonts?.ready?.then(() => {
      if (active) {
        ScrollTrigger.refresh();
        lenis?.resize();
      }
    });

    return () => {
      active = false;
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [introReady, lenis]);

  return (
    <main id="main-content" className="relative overflow-x-clip">
      <Hero introReady={introReady} />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Achievements />
      <SectionDivider />
      <Journey />
      <SectionDivider />
      <Contact />
    </main>
  );
}

export default HomePage;
