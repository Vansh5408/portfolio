import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollToOptions {
  offset?: number;
  immediate?: boolean;
  duration?: number;
}

export interface SmoothScrollContextValue {
  lenis: Lenis | null;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: ScrollToOptions
  ) => void;
  stop: () => void;
  start: () => void;
  getScrollProgress: () => number;
  subscribeProgress: (listener: () => void) => () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(
  null
);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotionSafe();
  const lenisRef = useRef<Lenis | null>(null);
  const progressRef = useRef<number>(0);
  const listenersRef = useRef<Set<() => void>>(new Set());

  const notifyProgress = useCallback((nextProgress: number) => {
    const clamped = Math.max(0, Math.min(1, nextProgress));
    if (Math.abs(clamped - progressRef.current) < 0.0005 && clamped !== 0 && clamped !== 1) {
      return;
    }
    progressRef.current = clamped;
    document.documentElement.style.setProperty(
      '--scroll-progress',
      clamped.toFixed(4)
    );
    listenersRef.current.forEach((listener) => listener());
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const computeNativeProgress = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return 0;
      return window.scrollY / maxScroll;
    };

    if (prefersReducedMotion) {
      let resizeRafId: number | null = null;
      const handleNativeScroll = () => {
        notifyProgress(computeNativeProgress());
        ScrollTrigger.update();
      };
      const handleNativeResize = () => {
        if (resizeRafId !== null) return;
        resizeRafId = window.requestAnimationFrame(() => {
          resizeRafId = null;
          notifyProgress(computeNativeProgress());
          ScrollTrigger.refresh();
        });
      };
      window.addEventListener('scroll', handleNativeScroll, { passive: true });
      window.addEventListener('resize', handleNativeResize, { passive: true });
      handleNativeScroll();
      return () => {
        window.removeEventListener('scroll', handleNativeScroll);
        window.removeEventListener('resize', handleNativeResize);
        if (resizeRafId !== null) {
          window.cancelAnimationFrame(resizeRafId);
        }
      };
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const handleLenisScroll = ({ progress }: { progress: number }) => {
      ScrollTrigger.update();
      notifyProgress(Number.isFinite(progress) ? progress : computeNativeProgress());
    };

    lenis.on('scroll', handleLenisScroll);

    let resizeRafId: number | null = null;
    const handleResize = () => {
      if (resizeRafId !== null) return;
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = null;
        lenis.resize();
        ScrollTrigger.refresh();
      });
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (resizeRafId !== null) {
        window.cancelAnimationFrame(resizeRafId);
      }
      gsap.ticker.remove(tick);
      lenis.off('scroll', handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      document.documentElement.classList.remove('lenis-stopped');
    };
  }, [prefersReducedMotion, notifyProgress]);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options: ScrollToOptions = {}
    ) => {
      const { offset = 0, immediate = false, duration } = options;

      const resolveTargetElement = (
        input: string | HTMLElement
      ): HTMLElement | null => {
        if (typeof input !== 'string') return input;
        if (input.startsWith('#')) {
          return document.getElementById(input.slice(1));
        }
        return (
          document.getElementById(input) ||
          document.querySelector<HTMLElement>(input)
        );
      };

      if (prefersReducedMotion || !lenisRef.current) {
        if (typeof target === 'number') {
          window.scrollTo({ top: target + offset, behavior: 'instant' });
          return;
        }
        const element = resolveTargetElement(target);
        if (element) {
          const top =
            element.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top, behavior: 'instant' });
        }
        return;
      }

      let adjustedOffset = offset;
      if (typeof target !== 'number' && offset !== 0) {
        const element = resolveTargetElement(target);
        if (element) {
          const scrollMarginTop =
            Number.parseFloat(window.getComputedStyle(element).scrollMarginTop) ||
            0;
          adjustedOffset = offset + scrollMarginTop;
        }
      }

      lenisRef.current.scrollTo(target, {
        offset: adjustedOffset,
        immediate,
        duration,
      });
    },
    [prefersReducedMotion]
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
    document.documentElement.classList.add('lenis-stopped');
  }, []);

  const start = useCallback(() => {
    document.documentElement.classList.remove('lenis-stopped');
    lenisRef.current?.start();
  }, []);

  const getScrollProgress = useCallback(() => progressRef.current, []);

  const subscribeProgress = useCallback((listener: () => void) => {
    listenersRef.current.add(listener);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      get lenis() {
        return lenisRef.current;
      },
      scrollTo,
      stop,
      start,
      getScrollProgress,
      subscribeProgress,
    }),
    [scrollTo, stop, start, getScrollProgress, subscribeProgress]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error('useSmoothScroll must be used within SmoothScrollProvider');
  }
  return ctx;
}

export function useScrollProgress(): number {
  const { getScrollProgress, subscribeProgress } = useSmoothScroll();
  return useSyncExternalStore(
    subscribeProgress,
    getScrollProgress,
    () => 0
  );
}

export default SmoothScrollContext;
