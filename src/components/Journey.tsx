import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Check, GraduationCap } from 'lucide-react';
import { JOURNEY_DATA } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { cn } from '../utils/cn.ts';
import { splitElementText, type SplitTextResult } from '../utils/splitText.ts';

gsap.registerPlugin(ScrollTrigger);

export function Journey() {
  const prefersReducedMotion = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return undefined;

    let split: SplitTextResult | null = null;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        split = splitElementText(headingRef.current, {
          type: 'lines,words',
          mask: 'lines',
        });

        if (split.words.length > 0) {
          gsap.from(split.words, {
            yPercent: 110,
            opacity: 0,
            duration: 0.7,
            stagger: 0.032,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 86%',
              once: true,
            },
          });
        }
      }

      if (progressLineRef.current && timelineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: 0.4,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('[data-journey-item]').forEach((item) => {
        gsap.from(item, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      aria-labelledby="journey-heading"
      className="relative scroll-mt-20 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.2em] text-ink-secondary uppercase">
            <span className="inline-flex items-center gap-2 text-accent-glow">
              <GraduationCap className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              05 // ACADEMIC &amp; LEARNING JOURNEY
            </span>
            <span className="text-ink-dim">B.TECH CSE · 2023–2027</span>
          </div>

          <h2
            ref={headingRef}
            id="journey-heading"
            aria-label="Academic and engineering progression."
            className="display-section max-w-3xl text-4xl text-ink uppercase sm:text-5xl"
          >
            ACADEMIC &amp; ENGINEERING PROGRESSION.
          </h2>

          <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            My university computer science learning timeline at GLA University, Mathura —
            progressing from programming fundamentals and DSA to fault-tolerant backend
            systems and applied AI.
          </p>
        </div>

        {/* Vertical Timeline with GSAP Scroll-Scrubbed Progress Rail */}
        <div ref={timelineRef} className="relative mt-14">
          {/* Base Subtle Track */}
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-[15px] w-px bg-border-subtle sm:left-[19px]"
          />

          {/* Scrubbed Cobalt Progress Line */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-[15px] w-px origin-top bg-gradient-to-b from-accent via-accent-glow to-accent/40 sm:left-[19px]"
          />

          <ol className="space-y-6 sm:space-y-8">
            {JOURNEY_DATA.map((milestone, index) => {
              const isCurrent = index === JOURNEY_DATA.length - 1;

              return (
                <li
                  key={milestone.id}
                  data-journey-item
                  className="relative pl-10 sm:pl-14"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute top-7 left-[7px] flex h-[17px] w-[17px] items-center justify-center rounded-full border-2 bg-canvas sm:left-[11px]',
                      isCurrent ? 'border-accent' : 'border-border-hover'
                    )}
                  >
                    <span
                      className={cn(
                        'h-2 w-2 rounded-full',
                        isCurrent ? 'bg-accent' : 'bg-ink-secondary'
                      )}
                    />
                  </span>

                  <article
                    data-shadow-inflect
                    className="elevated-card rounded-2xl p-6 sm:p-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-md border border-accent/35 bg-accent/12 px-2.5 py-1 font-mono text-xs font-semibold text-accent-glow">
                          {milestone.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary">
                          <BookOpen className="h-3.5 w-3.5 text-ink-dim" aria-hidden="true" />
                          <span>{milestone.institution}</span>
                        </span>
                      </div>

                      {isCurrent && (
                        <span className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary">
                          Current Academic Phase
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3.5 font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {milestone.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                      {milestone.summary}
                    </p>

                    {milestone.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2 border-t border-border-subtle pt-4">
                        {milestone.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-accent-glow"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Journey;
