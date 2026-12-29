import { useContext, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import SmoothScrollContext from '../context/SmoothScrollContext.tsx';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import styles from './Preloader.module.css';

export interface PreloaderProps {
  onComplete?: () => void;
}

const PRELOADER_SESSION_KEY = 'vj_preloader_seen';

function hasSeenPreloader(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markPreloaderSeen(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
  } catch {
    // Ignore storage access failures in restricted browsing modes
  }
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotionSafe();
  const smoothScroll = useContext(SmoothScrollContext);
  const overlayRef = useRef<HTMLDivElement>(null);
  const vPathRef = useRef<SVGPathElement>(null);
  const jPathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState<number>(0);
  const [done, setDone] = useState<boolean>(() => hasSeenPreloader());

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (prefersReducedMotion || hasSeenPreloader()) {
      markPreloaderSeen();
      setPercent(100);
      setDone(true);
      onCompleteRef.current?.();
      return undefined;
    }

    smoothScroll?.stop();

    const overlay = overlayRef.current;
    const vPath = vPathRef.current;
    const jPath = jPathRef.current;
    const dot = dotRef.current;
    const fill = fillRef.current;

    if (!overlay || !vPath || !jPath || !dot || !fill) {
      setDone(true);
      smoothScroll?.start();
      onCompleteRef.current?.();
      return undefined;
    }

    const vLen = vPath.getTotalLength();
    const jLen = jPath.getTotalLength();

    const ctx = gsap.context(() => {
      gsap.set(vPath, { strokeDasharray: vLen, strokeDashoffset: vLen });
      gsap.set(jPath, { strokeDasharray: jLen, strokeDashoffset: jLen });
      gsap.set(dot, { scale: 0, transformOrigin: 'center center', opacity: 0 });
      gsap.set(fill, { scaleX: 0 });

      const counter = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          markPreloaderSeen();
          setDone(true);
          smoothScroll?.start();
          onCompleteRef.current?.();
        },
      });

      tl.to(
        vPath,
        {
          strokeDashoffset: 0,
          duration: 0.48,
          ease: 'power3.inOut',
        },
        0
      )
        .to(
          jPath,
          {
            strokeDashoffset: 0,
            duration: 0.48,
            ease: 'power3.inOut',
          },
          0.1
        )
        .to(
          dot,
          {
            scale: 1,
            opacity: 1,
            duration: 0.25,
            ease: 'back.out(2.2)',
          },
          0.42
        )
        .to(
          counter,
          {
            value: 100,
            duration: 0.65,
            ease: 'power2.out',
            onUpdate: () => {
              setPercent(Math.round(counter.value));
            },
          },
          0
        )
        .to(
          fill,
          {
            scaleX: 1,
            duration: 0.65,
            ease: 'power2.out',
          },
          0
        )
        .to(
          overlay,
          {
            clipPath: 'inset(0 0 100% 0)',
            duration: 0.45,
            ease: 'power4.inOut',
          },
          0.68
        );
    }, overlayRef);

    return () => {
      ctx.revert();
      smoothScroll?.start();
    };
  }, [prefersReducedMotion, smoothScroll]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className={styles.overlay}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading Vansh Jindal portfolio"
    >
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-ink-secondary uppercase">
        <span>VANSH JINDAL</span>
        <span>PORTFOLIO // 2026</span>
      </div>

      <div className="flex flex-col items-center justify-center gap-6">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          className={styles.svgMark}
          aria-hidden="true"
        >
          <rect
            x="1.5"
            y="1.5"
            width="61"
            height="61"
            rx="14"
            stroke="var(--border-hover)"
            strokeWidth="1.5"
          />
          <path
            ref={vPathRef}
            d="M13 20.5L21 42.5L29 20.5"
            stroke="var(--text-primary)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={jPathRef}
            d="M41 20.5V35.5C41 40.5 37.8 43 33.5 43C31.2 43 29.5 42.2 28.5 41"
            stroke="var(--text-primary)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle ref={dotRef} cx="50" cy="40.5" r="3.2" fill="var(--accent-cobalt)" />
        </svg>

        <p className="font-mono text-xs tracking-[0.22em] text-ink-secondary uppercase">
          INITIALIZING ARCHITECTURE
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex items-baseline justify-between font-mono">
          <span className="text-[11px] tracking-widest text-ink-dim uppercase">
            SYSTEMS READY
          </span>
          <span className="font-display text-3xl font-bold tracking-tight text-ink tabular-nums sm:text-4xl">
            {String(percent).padStart(3, '0')}
            <span className="text-accent">%</span>
          </span>
        </div>
        <div className={styles.hairlineTrack}>
          <div ref={fillRef} className={styles.hairlineFill} />
        </div>
      </div>
    </div>
  );
}

export default Preloader;
