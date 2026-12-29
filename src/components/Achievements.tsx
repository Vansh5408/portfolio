import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { ACHIEVEMENTS_DATA, CERTIFICATIONS_DATA } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { cn } from '../utils/cn.ts';

gsap.registerPlugin(ScrollTrigger);

const DISPLAY_FIGURES: Record<string, string> = {
  'icpc-regionalist': 'ICPC',
  'pw-hackathon': 'RIFT',
  'leetcode-rating': '1620',
  'leetcode-500': '500+',
};

export function Achievements() {
  const prefersReducedMotion = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-honor-item]', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-honor-grid]',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="achievements"
      aria-labelledby="achievements-heading"
      className="section-band scroll-mt-16 bg-canvas"
    >
      <div className="editorial-container">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="kicker">04 — Recognition &amp; Credentials</p>
            <h2
              id="achievements-heading"
              className="display-section-serif mt-3 text-[clamp(2.35rem,4.5vw,3.75rem)] text-ink"
            >
              Competitive milestones &amp; <em className="italic text-accent">verified</em>{' '}
              training.
            </h2>
          </div>
          <p className="font-mono text-[11px] tracking-[0.08em] text-ink-muted uppercase">
            Regional &amp; national stages
          </p>
        </div>

        {/* 2-Column Editorial Honor Roll (Hairlines only, zero cards) */}
        <div
          data-honor-grid
          className="grid grid-cols-1 border-y border-rule md:grid-cols-2"
        >
          {ACHIEVEMENTS_DATA.map((item, idx) => {
            const figure = DISPLAY_FIGURES[item.id] ?? item.metric;
            const isRightCol = idx % 2 === 1;
            const isSecondRow = idx >= 2;

            return (
              <article
                key={item.id}
                data-honor-item
                className={cn(
                  'flex flex-col justify-between py-9 sm:py-11',
                  isSecondRow && 'border-t border-rule',
                  !isSecondRow && idx > 0 && 'border-t border-rule md:border-t-0',
                  isRightCol ? 'md:border-l md:border-rule md:pl-10 lg:pl-14' : 'md:pr-10 lg:pr-14'
                )}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-[clamp(2.65rem,4.6vw,3.65rem)] leading-none tabular-nums text-accent">
                      {figure}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.08em] text-ink-muted uppercase">
                      0{idx + 1} · {item.metric}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[1.65rem] leading-[1.12] text-ink sm:text-[1.85rem]">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 font-mono text-[11.5px] text-ink-muted">
                    {item.organization}
                  </p>

                  <p className="mt-3.5 max-w-[52ch] text-sm leading-[1.68] text-ink-secondary sm:text-[15px]">
                    {item.description}
                  </p>
                </div>

                {item.url && (
                  <div className="mt-5">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link font-mono text-[11.5px] text-ink"
                    >
                      <span>Verify profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Certifications Ledger */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-[2rem] leading-tight text-ink">
              Certifications &amp; Training
            </h3>
            <p className="mt-2 max-w-[34ch] text-sm text-ink-secondary">
              Verified coursework across generative AI, algorithms, and document databases.
            </p>
          </div>

          <ul className="divide-y divide-rule border-y border-rule lg:col-span-8" role="list">
            {CERTIFICATIONS_DATA.map((cert, index) => (
              <li
                key={cert.id}
                className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs tabular-nums text-accent">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="font-medium text-ink">{cert.title}</h4>
                    <p className="mt-0.5 text-sm text-ink-secondary">{cert.description}</p>
                    <p className="mt-1 font-mono text-[11px] text-ink-muted">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4 pl-8 sm:pl-0">
                  <span className="font-mono text-[11px] text-ink-muted">
                    {cert.date}
                  </span>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link font-mono text-[11px] text-ink"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Achievements;
