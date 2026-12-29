/**
 * Pointer-driven directional Shadow Inflection engine.
 * Updates CSS custom properties directly on :root and the active
 * `[data-shadow-inflect]` / `.elevated-card` element inside a single rAF-throttled
 * passive pointermove listener with zero React state updates or re-renders.
 */

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function clearCardVars(card: HTMLElement): void {
  card.style.setProperty('--shadow-active', '0');
  card.style.setProperty('--sx', '0');
  card.style.setProperty('--sy', '0');
}

export function initShadowInflection(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  const root = document.documentElement;
  root.style.setProperty('--global-sx', '0');
  root.style.setProperty('--global-sy', '0');

  const finePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: fine)').matches;
  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!finePointer || reducedMotion) {
    return () => {};
  }

  let rafId: number | null = null;
  let latestX = window.innerWidth / 2;
  let latestY = window.innerHeight / 2;
  let latestTarget: EventTarget | null = null;
  let activeCard: HTMLElement | null = null;

  const flush = () => {
    rafId = null;

    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    const gsx = clamp((latestX / vw - 0.5) * 2, -1, 1);
    const gsy = clamp((latestY / vh - 0.5) * 2, -1, 1);

    root.style.setProperty('--global-sx', gsx.toFixed(4));
    root.style.setProperty('--global-sy', gsy.toFixed(4));

    const targetElement =
      latestTarget instanceof Element
        ? latestTarget
        : latestTarget instanceof Node
          ? latestTarget.parentElement
          : null;

    const nextCard =
      targetElement?.closest<HTMLElement>('[data-shadow-inflect], .elevated-card') ??
      null;

    if (activeCard && activeCard !== nextCard) {
      clearCardVars(activeCard);
    }

    activeCard = nextCard;

    if (!activeCard) return;

    const rect = activeCard.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const relX = (latestX - rect.left) / rect.width;
    const relY = (latestY - rect.top) / rect.height;
    const sx = clamp((relX - 0.5) * 2, -1, 1);
    const sy = clamp((relY - 0.5) * 2, -1, 1);
    const spotX = clamp(relX * 100, 0, 100);
    const spotY = clamp(relY * 100, 0, 100);

    activeCard.style.setProperty('--sx', sx.toFixed(4));
    activeCard.style.setProperty('--sy', sy.toFixed(4));
    activeCard.style.setProperty('--spot-x', `${spotX.toFixed(2)}%`);
    activeCard.style.setProperty('--spot-y', `${spotY.toFixed(2)}%`);
    activeCard.style.setProperty('--shadow-active', '1');
  };

  const handlePointerMove = (event: PointerEvent) => {
    latestX = event.clientX;
    latestY = event.clientY;
    latestTarget = event.target;

    if (rafId === null) {
      rafId = window.requestAnimationFrame(flush);
    }
  };

  const handlePointerReset = () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }

    root.style.setProperty('--global-sx', '0');
    root.style.setProperty('--global-sy', '0');

    if (activeCard) {
      clearCardVars(activeCard);
      activeCard = null;
    }
  };

  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  document.documentElement.addEventListener('mouseleave', handlePointerReset);
  window.addEventListener('blur', handlePointerReset);

  return () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    window.removeEventListener('pointermove', handlePointerMove);
    document.documentElement.removeEventListener('mouseleave', handlePointerReset);
    window.removeEventListener('blur', handlePointerReset);
    handlePointerReset();
  };
}

export default initShadowInflection;
