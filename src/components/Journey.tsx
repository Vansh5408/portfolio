import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_DATA, PERSONAL_INFO } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';

gsap.registerPlugin(ScrollTrigger);

export function Journey() {
  const prefersReducedMotion = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);
  const chronicleRef = useRef<HTMLOListElement>(null);
  const progressRailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (progressRailRef.current && chronicleRef.current) {
        gsap.fromTo(
          progressRailRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: chronicleRef.current,
              start: 'top 76%',
              end: 'bottom 70%',
              scrub: 0.45,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('[data-journey-entry]').forEach((entry) => {
        gsap.from(entry, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: entry,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      aria-labelledby="journey-heading"
      className="section-band scroll-mt-16 border-t border-rule bg-linen"
    >
      <div className="editorial-container">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="kicker">05 — Academic Progression</p>
            <h2
              id="journey-heading"
              className="display-section-serif mt-3 text-[clamp(2.35rem,4.5vw,3.75rem)] text-ink"
            >
              Four years from <em className="italic text-accent">fundamentals</em> to
              systems.
            </h2>
          </div>
          <p className="font-mono text-[11px] tracking-[0.08em] text-ink-muted uppercase tabular-nums">
            B.Tech CSE · {PERSONAL_INFO.education.duration} · CGPA{' '}
            {PERSONAL_INFO.education.cgpa}
          </p>
        </div>

        {/* Hairline Scroll-Scrubbed Chronicle */}
        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-0 w-px bg-rule"
          />
          <div
            ref={progressRailRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-0 w-[1.5px] origin-top bg-accent"
          />

          <ol
            ref={chronicleRef}
            aria-label="Academic and engineering timeline"
            className="divide-y divide-rule border-y border-rule"
          >
            {JOURNEY_DATA.map((milestone, index) => {
              const isCurrent = index === JOURNEY_DATA.length - 1;

              return (
                <li
                  key={milestone.id}
                  data-journey-entry
                  className="grid grid-cols-1 gap-5 py-9 lg:grid-cols-12 lg:gap-10 lg:py-11"
                >
                  {/* Period Column */}
                  <div className="lg:col-span-3">
                    <span className="block font-display text-[2.2rem] leading-none tabular-nums text-ink sm:text-[2.6rem]">
                      {milestone.period}
                    </span>
                    <span className="mt-2 block font-mono text-[11px] text-ink-muted">
                      {isCurrent ? 'Current phase' : milestone.institution}
                    </span>
                  </div>

                  {/* Narrative Column */}
                  <div className="lg:col-span-9">
                    {!isCurrent && (
                      <p className="sr-only">{milestone.institution}</p>
                    )}
                    <h3 className="font-display text-[1.75rem] leading-[1.12] text-ink sm:text-[2rem]">
                      {milestone.title}
                    </h3>
                    {isCurrent && (
                      <p className="mt-1 font-mono text-[11px] text-accent">
                        {milestone.institution}
                      </p>
                    )}
                    <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.68] text-ink-secondary">
                      {milestone.summary}
                    </p>

                    {milestone.highlights.length > 0 && (
                      <ul className="mt-4 max-w-[62ch] space-y-2 text-sm leading-relaxed text-ink-secondary">
                        {milestone.highlights.map((point) => (
                          <li key={point} className="flex items-baseline gap-3">
                            <span
                              aria-hidden="true"
                              className="font-mono text-xs text-accent"
                            >
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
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
