import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import { useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import Hero from '../components/Hero.tsx';
import Projects from '../components/Projects.tsx';
import About from '../components/About.tsx';
import Skills from '../components/Skills.tsx';
import Achievements from '../components/Achievements.tsx';
import Journey from '../components/Journey.tsx';
import Contact from '../components/Contact.tsx';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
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
  }, [lenis]);

  return (
    <main id="main-content" className="relative overflow-x-clip">
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Achievements />
      <Journey />
      <Contact />
    </main>
  );
}

export default HomePage;
