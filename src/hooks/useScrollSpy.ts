import { useEffect, useState } from 'react';

export const DEFAULT_SECTION_IDS: string[] = [
  'home',
  'about',
  'skills',
  'projects',
  'achievements',
  'journey',
  'contact',
];

export interface ScrollSpyOptions {
  rootMargin?: string;
  threshold?: number | number[];
  offset?: number;
  refreshKey?: string;
}

/**
 * Tracks the currently active section ID using IntersectionObserver
 * combined with scroll position edge handling (top/bottom of page).
 */
export function useScrollSpy(
  sectionIds: string[] = DEFAULT_SECTION_IDS,
  options: ScrollSpyOptions = {}
): string {
  const {
    rootMargin = '-20% 0px -55% 0px',
    threshold = [0, 0.15, 0.35, 0.6],
    offset = 120,
    refreshKey = '',
  } = options;

  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home');
  const idsKey = sectionIds.join('|');

  useEffect(() => {
    if (typeof window === 'undefined' || !sectionIds.length) return undefined;

    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;
    let rafId: number | null = null;
    let listening = false;
    const intersectingRatios = new Map<string, number>();

    const getConnectedElements = () =>
      sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null && el.isConnected);

    const resolveActiveFromScroll = () => {
      const elements = getConnectedElements();
      if (!elements.length) return;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY <= 64) {
        setActiveId(elements[0].id);
        return;
      }

      if (viewportHeight + scrollY >= docHeight - 40) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      let bestId: string | null = null;
      let bestRatio = 0;

      for (const el of elements) {
        const ratio = intersectingRatios.get(el.id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = el.id;
        }
      }

      if (bestId) {
        setActiveId(bestId);
        return;
      }

      const scrollMarker = scrollY + offset;
      let currentId = elements[0].id;

      for (const el of elements) {
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= scrollMarker) {
          currentId = el.id;
        } else {
          break;
        }
      }

      setActiveId(currentId);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        resolveActiveFromScroll();
      });
    };

    const attach = () => {
      const elements = getConnectedElements();
      if (!elements.length) {
        setActiveId(sectionIds[0]);
        return false;
      }

      observer?.disconnect();
      intersectingRatios.clear();

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.target.isConnected) {
              intersectingRatios.set(entry.target.id, entry.intersectionRatio);
            } else {
              intersectingRatios.delete(entry.target.id);
            }
          }
          resolveActiveFromScroll();
        },
        { rootMargin, threshold }
      );

      for (const el of elements) {
        observer.observe(el);
      }

      if (!listening) {
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll, { passive: true });
        listening = true;
      }

      resolveActiveFromScroll();
      return true;
    };

    if (!attach()) {
      mutationObserver = new MutationObserver(() => {
        if (attach()) {
          mutationObserver?.disconnect();
          mutationObserver = null;
        }
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
      if (listening) {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleScroll);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [idsKey, rootMargin, offset, refreshKey]);

  return activeId;
}

export default useScrollSpy;
