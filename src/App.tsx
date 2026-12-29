import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomCursor from './components/CustomCursor.tsx';
import ErrorBoundary from './components/ErrorBoundary.tsx';
import Footer from './components/Footer.tsx';
import Navbar from './components/Navbar.tsx';
import Preloader from './components/Preloader.tsx';
import { useSmoothScroll } from './context/SmoothScrollContext.tsx';
import { useReducedMotionSafe } from './hooks/useReducedMotionSafe.ts';
import HomePage from './pages/HomePage.tsx';
import { initShadowInflection } from './utils/shadowInflection.ts';

gsap.registerPlugin(ScrollTrigger);

const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage.tsx'));

export function App() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotionSafe();
  const { lenis, scrollTo } = useSmoothScroll();

  const [introReady, setIntroReady] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const isDetailDeepLink = window.location.pathname.startsWith('/projects/');
    return prefersReducedMotion || isDetailDeepLink;
  });

  const prevPathRef = useRef<string>(location.pathname);

  const handlePreloaderComplete = useCallback(() => {
    setIntroReady(true);
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      lenis?.resize();
    });
  }, [lenis]);

  useEffect(() => {
    if (prefersReducedMotion && !introReady) {
      setIntroReady(true);
    }
  }, [prefersReducedMotion, introReady]);

  useEffect(() => initShadowInflection(), []);

  useEffect(() => {
    const pathChanged = prevPathRef.current !== location.pathname;
    prevPathRef.current = location.pathname;

    if (location.hash) {
      const targetId = location.hash.replace(/^#/, '');
      let cancelled = false;
      let attempts = 0;

      const tryScrollToAnchor = () => {
        if (cancelled) return;

        if (!targetId || targetId === 'home') {
          if (document.getElementById('home')) {
            window.requestAnimationFrame(() => {
              if (cancelled) return;
              ScrollTrigger.refresh();
              lenis?.resize();
              scrollTo(0, {
                immediate: prefersReducedMotion || pathChanged,
              });
            });
            return;
          }
        } else {
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            window.requestAnimationFrame(() => {
              if (cancelled) return;
              ScrollTrigger.refresh();
              lenis?.resize();
              scrollTo(`#${targetId}`, {
                offset: targetId === 'projects' ? -64 : -72,
                immediate: prefersReducedMotion,
                duration: 0.75,
              });
            });
            return;
          }
        }

        if (attempts < 45) {
          attempts += 1;
          window.requestAnimationFrame(tryScrollToAnchor);
        }
      };

      const rafId = window.requestAnimationFrame(tryScrollToAnchor);
      return () => {
        cancelled = true;
        window.cancelAnimationFrame(rafId);
      };
    }

    if (pathChanged) {
      scrollTo(0, { immediate: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        lenis?.resize();
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    return undefined;
  }, [location.pathname, location.hash, prefersReducedMotion, lenis, scrollTo]);

  return (
    <div className="relative flex min-h-screen flex-col bg-canvas text-ink">
      <div aria-hidden="true" className="grain-overlay" />

      {!introReady && <Preloader onComplete={handlePreloaderComplete} />}

      <CustomCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#f8f9ff]"
      >
        Skip to main content
      </a>

      <Navbar />

      <div className="flex-1">
        <ErrorBoundary>
          <Suspense
            fallback={<main id="main-content" className="min-h-screen bg-canvas text-ink" />}
          >
            <Routes>
              <Route path="/" element={<HomePage introReady={introReady} />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="*" element={<HomePage introReady={introReady} />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </div>

      <Footer />
    </div>
  );
}

export default App;
