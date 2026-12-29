import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { cn } from '../utils/cn.ts';

type CursorVariant = 'default' | 'pointer' | 'project' | 'copy';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotionSafe();
  const [enabled, setEnabled] = useState<boolean>(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [visible, setVisible] = useState<boolean>(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) {
      setEnabled(false);
      return undefined;
    }

    const finePointer =
      window.matchMedia('(pointer: fine)').matches &&
      window.matchMedia('(hover: hover)').matches;

    if (!finePointer) {
      setEnabled(false);
      return undefined;
    }

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    const resolveCursorVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return 'default';

      const projectEl = target.closest('[data-cursor="project"]');
      if (projectEl) return 'project';

      const copyEl = target.closest('[data-cursor="copy"]');
      if (copyEl) return 'copy';

      const pointerEl = target.closest(
        '[data-cursor="pointer"], a, button, [role="button"], [role="tab"], input, textarea, select'
      );
      if (pointerEl) return 'pointer';

      return 'default';
    };

    const handleMouseMove = (event: MouseEvent) => {
      setVisible(true);
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
      setVariant(resolveCursorVariant(event.target));
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setVariant('default');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isPill = variant === 'project' || variant === 'copy';
  const label = variant === 'project' ? 'VIEW PROJECT' : variant === 'copy' ? 'COPY' : '';

  return (
    <>
      {/* Precision Inner Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={cn(
          'pointer-events-none fixed top-0 left-0 z-[75] rounded-full bg-ink transition-opacity duration-200',
          visible && !isPill ? 'h-1.5 w-1.5 opacity-100' : 'h-1.5 w-1.5 opacity-0'
        )}
      />

      {/* Outer Ring / Pill */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={cn(
          'pointer-events-none fixed top-0 left-0 z-[75] flex items-center justify-center overflow-hidden whitespace-nowrap rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out',
          !visible && 'opacity-0',
          visible &&
            variant === 'default' &&
            'h-8 w-8 border-ink/40 bg-transparent opacity-100',
          visible &&
            variant === 'pointer' &&
            'h-11 w-11 border-accent/80 bg-accent/15 opacity-100',
          visible &&
            variant === 'project' &&
            'h-9 w-32 border-accent/80 bg-accent font-mono text-[10px] font-semibold tracking-widest text-[#f8f9ff] opacity-100 shadow-lg shadow-accent/25',
          visible &&
            variant === 'copy' &&
            'h-8 w-20 border-border-hover bg-elevated/95 font-mono text-[10px] font-semibold tracking-widest text-ink opacity-100 shadow-md'
        )}
      >
        {isPill && <span className="whitespace-nowrap">{label}</span>}
      </div>
    </>
  );
}

export default CustomCursor;
