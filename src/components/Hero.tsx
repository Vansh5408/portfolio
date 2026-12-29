import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Download, Mail } from 'lucide-react';
import { useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import { PERSONAL_INFO } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { cn } from '../utils/cn.ts';
import { splitElementText } from '../utils/splitText.ts';
import { HeroSceneFallback } from './HeroSceneFallback.tsx';
import Magnetic from './Magnetic.tsx';
import { GitHubIcon, LinkedInIcon } from './ProjectPreview.tsx';

gsap.registerPlugin(ScrollTrigger);

const HeroScene3D = lazy(() => import('./HeroScene3D.tsx'));

export interface HeroProps {
  introReady?: boolean;
}

const ROLE_ROTATION_MS = 2800;

/**
 * Full-viewport Awwwards editorial Hero pairing coordinated GSAP SplitText typography
 * with a lazy-loaded interactive React Three Fiber 3D sculptural backdrop.
 */
export function Hero({ introReady = true }: HeroProps) {
  const prefersReducedMotion = useReducedMotionSafe();
  const { scrollTo } = useSmoothScroll();

  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const headlineRef = useRef<HTMLParagraphElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLButtonElement>(null);
  const hasAnimatedRef = useRef<boolean>(false);

  const [roleIndex, setRoleIndex] = useState<number>(0);

  useEffect(() => {
    if (prefersReducedMotion || PERSONAL_INFO.cyclingRoles.length <= 1) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.cyclingRoles.length);
    }, ROLE_ROTATION_MS);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!introReady) return undefined;

    if (prefersReducedMotion) {
      hasAnimatedRef.current = true;
      return undefined;
    }

    const sectionEl = sectionRef.current;
    const nameEl = nameRef.current;
    const headlineEl = headlineRef.current;
    if (!sectionEl || !nameEl || !headlineEl) return undefined;

    let nameSplit: ReturnType<typeof splitElementText> | null = null;
    let headlineSplit: ReturnType<typeof splitElementText> | null = null;

    const ctx = gsap.context(() => {
      if (!hasAnimatedRef.current) {
        hasAnimatedRef.current = true;

        nameSplit = splitElementText(nameEl, {
          type: 'chars',
          mask: 'chars',
        });

        headlineSplit = splitElementText(headlineEl, {
          type: 'lines,words',
          mask: 'lines',
        });

        const tl = gsap.timeline({
          defaults: { ease: 'power4.out' },
        });

        if (nameSplit.chars.length > 0) {
          tl.from(nameSplit.chars, {
            yPercent: 115,
            opacity: 0,
            duration: 0.72,
            stagger: 0.025,
          });
        } else {
          tl.from(nameEl, { y: 24, opacity: 0, duration: 0.65 });
        }

        if (headlineSplit.lines.length > 0) {
          tl.from(
            headlineSplit.lines,
            {
              yPercent: 110,
              opacity: 0,
              duration: 0.7,
              stagger: 0.09,
            },
            '-=0.42'
          );
        } else {
          tl.from(headlineEl, { y: 20, opacity: 0, duration: 0.6 }, '-=0.4');
        }

        tl.from(
          [subRef.current, actionsRef.current, socialsRef.current, scrollHintRef.current],
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
          },
          '-=0.4'
        );
      }

      if (stageRef.current) {
        gsap.to(stageRef.current, {
          yPercent: 14,
          scale: 0.96,
          opacity: 0.45,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      nameSplit?.revert();
      headlineSplit?.revert();
    };
  }, [introReady, prefersReducedMotion]);

  const currentRole = PERSONAL_INFO.cyclingRoles[roleIndex] ?? 'Software Engineer';

  const socialLinks = [
    {
      label: 'GitHub',
      href: PERSONAL_INFO.socials.github,
      icon: GitHubIcon,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: PERSONAL_INFO.socials.linkedin,
      icon: LinkedInIcon,
      external: true,
    },
    {
      label: 'LeetCode',
      href: PERSONAL_INFO.socials.leetcode,
      icon: Code2,
      external: true,
    },
    {
      label: 'Email',
      href: PERSONAL_INFO.socials.email,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Hero introduction"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-border-subtle pt-10 pb-24 sm:pt-12"
    >
      {/* Subtle Cobalt Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/[0.06] blur-[140px] dark:bg-accent/[0.08]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[-12%] h-[420px] w-[420px] rounded-full bg-accent-glow/[0.05] blur-[130px] dark:bg-accent-glow/[0.06]"
      />

      {/* Interactive 3D Sculptural Stage (Desktop right stage / mobile subtle backdrop) */}
      <div
        ref={stageRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full opacity-20 lg:pointer-events-auto lg:w-[54%] lg:opacity-95"
      >
        <Suspense fallback={<HeroSceneFallback />}>
          <HeroScene3D />
        </Suspense>
      </div>

      {/* Editorial Foreground */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6"
      >
        <div className="max-w-3xl">
          {/* Eyebrow Status Strip */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface/85 px-3.5 py-1 font-mono text-[11px] tracking-[0.18em] text-ink-secondary uppercase backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>{PERSONAL_INFO.education.university}</span>
            </span>

            <span className="font-mono text-[11px] tracking-[0.18em] text-ink-dim uppercase">
              Portfolio · 2026
            </span>
          </div>

          {/* Primary H1: Oversized Name */}
          <h1
            ref={nameRef}
            aria-label={PERSONAL_INFO.name}
            className="display-hero shadow-inflect-text text-[clamp(3.15rem,8.4vw,6.85rem)] text-ink uppercase"
          >
            VANSH JINDAL
          </h1>

          {/* Creative Editorial Headline */}
          <p
            ref={headlineRef}
            className="mt-5 max-w-2xl font-display text-xl leading-[1.15] font-semibold tracking-tight text-ink sm:text-3xl lg:text-[2.15rem]"
          >
            I BUILD DIGITAL EXPERIENCES{' '}
            <span className="accent-gradient-text">
              &amp; ENGINEER REAL-WORLD SOLUTIONS.
            </span>
          </p>

          {/* Supporting Descriptor + Cycling Role */}
          <div ref={subRef} className="mt-6 space-y-3">
            <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {PERSONAL_INFO.subheadline}
            </p>

            <div className="flex items-center gap-2.5 font-mono text-xs text-ink-secondary sm:text-sm">
              <span className="text-ink-dim uppercase tracking-widest">Role //</span>
              <span className="sr-only">{PERSONAL_INFO.cyclingRoles.join(', ')}</span>
              <div aria-hidden="true" className="relative h-6 overflow-hidden">
                {prefersReducedMotion ? (
                  <span className="inline-block font-medium text-accent-glow">
                    {currentRole}
                  </span>
                ) : (
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={currentRole}
                      initial={{ y: 16, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -16, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block font-medium text-accent-glow"
                    >
                      {currentRole}
                    </motion.span>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>

          {/* Magnetic CTA Actions */}
          <div ref={actionsRef} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic strength={0.26}>
              <button
                type="button"
                data-cursor="pointer"
                onClick={() => scrollTo('#projects', { offset: -72 })}
                className={cn(
                  'group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-[#f8f9ff] transition-all',
                  'hover:bg-accent-glow hover:shadow-[0_10px_28px_rgba(53,84,232,0.28)] dark:hover:shadow-[0_0_28px_rgba(79,110,255,0.4)]'
                )}
              >
                <span>Explore My Work</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </Magnetic>

            <Magnetic strength={0.24}>
              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFilename}
                data-cursor="pointer"
                className={cn(
                  'inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-elevated/90 px-6 py-3.5 text-sm font-medium text-ink backdrop-blur-sm transition-colors',
                  'hover:border-border-hover hover:bg-surface'
                )}
              >
                <Download className="h-4 w-4 text-accent-glow" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </Magnetic>
          </div>

          {/* Minimal Social Row */}
          <div ref={socialsRef} className="mt-9 flex flex-wrap items-center gap-2.5">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className={cn(
                    'inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface/80 text-ink-secondary backdrop-blur-sm transition-all',
                    'hover:border-border-hover hover:bg-elevated hover:text-ink'
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <button
        ref={scrollHintRef}
        type="button"
        onClick={() => scrollTo('#about', { offset: -72 })}
        aria-label="Scroll to About section"
        className="group absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-ink-dim transition-colors hover:text-ink-secondary"
      >
        <span className="font-mono text-[10px] tracking-[0.26em] uppercase">
          SCROLL TO EXPLORE
        </span>
        <span className="flex h-6 w-4 items-start justify-center rounded-full border border-border-subtle p-1">
          <ArrowDown
            className="h-2.5 w-2.5 text-accent-glow motion-safe:animate-bounce"
            aria-hidden="true"
          />
        </span>
      </button>
    </section>
  );
}

export default Hero;
