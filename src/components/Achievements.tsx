import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  CheckCircle2,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import {
  ACHIEVEMENTS_DATA,
  CERTIFICATIONS_DATA,
  type AchievementItem,
} from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { splitElementText, type SplitTextResult } from '../utils/splitText.ts';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<AchievementItem['iconName'], typeof Award> = {
  Trophy,
  Award,
  TrendingUp,
  CheckCircle2,
};

const DISPLAY_FIGURES: Record<string, string> = {
  'icpc-regionalist': 'ICPC',
  'pw-hackathon': 'RIFT',
  'leetcode-rating': '1620',
  'leetcode-500': '500+',
};

export function Achievements() {
  const prefersReducedMotion = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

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

      gsap.from('[data-achievement-card]', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-achievements-grid]',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-cert-row]', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-certs-panel]',
          start: 'top 86%',
          once: true,
        },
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
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative scroll-mt-20 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.2em] text-ink-secondary uppercase">
            <span className="inline-flex items-center gap-2 text-accent-glow">
              <Trophy className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              04 // RECOGNITION &amp; MILESTONES
            </span>
            <span className="text-ink-dim">VERIFIED COMPETITIVE TRACK RECORD</span>
          </div>

          <h2
            ref={headingRef}
            id="achievements-heading"
            aria-label="Competitive milestones and verified credentials."
            className="display-section max-w-3xl text-4xl text-ink uppercase sm:text-5xl"
          >
            COMPETITIVE MILESTONES &amp; CREDENTIALS.
          </h2>

          <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Regional and national contest finals, algorithmic benchmarks, and verified
            technical training across computer science fundamentals.
          </p>
        </div>

        {/* 4 Verified Editorial Achievement Cards */}
        <div
          data-achievements-grid
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {ACHIEVEMENTS_DATA.map((item, index) => {
            const Icon = ICON_MAP[item.iconName] ?? Award;
            const figure = DISPLAY_FIGURES[item.id] ?? item.metric;

            return (
              <article
                key={item.id}
                data-achievement-card
                data-shadow-inflect
                className="elevated-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7"
              >
                {/* Hover Cobalt Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(53,84,232,0.12),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:bg-[radial-gradient(circle_at_top_right,rgba(79,110,255,0.16),transparent_60%)]"
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-accent-glow transition-colors group-hover:border-accent/50">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] tracking-widest text-ink-secondary">
                        0{index + 1}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="font-display text-3xl font-bold tracking-tight text-ink/12 transition-colors duration-300 group-hover:text-accent/35 sm:text-4xl"
                    >
                      {figure}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-glow">
                      {item.metric}
                    </span>
                    <span className="font-mono text-[11px] text-ink-secondary">
                      {item.organization}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>

                {item.url && (
                  <div className="relative z-10 mt-5 border-t border-border-subtle pt-4">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-wide text-accent-glow transition-colors hover:text-ink"
                    >
                      <span>VIEW VERIFIED PROFILE</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Compact Editorial Certifications List */}
        <div
          data-certs-panel
          className="surface-panel mt-10 rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
            <div className="flex items-center gap-2.5">
              <BadgeCheck className="h-5 w-5 text-accent" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold tracking-tight text-ink sm:text-lg">
                Certifications &amp; Training
              </h3>
            </div>
            <span className="font-mono text-[11px] tracking-wider text-ink-dim uppercase">
              {CERTIFICATIONS_DATA.length} verified credentials
            </span>
          </div>

          <ul className="divide-y divide-border-subtle" role="list">
            {CERTIFICATIONS_DATA.map((cert, index) => (
              <li
                key={cert.id}
                data-cert-row
                className="flex flex-col justify-between gap-3 py-4 first:pt-5 last:pb-1 md:flex-row md:items-center md:gap-6"
              >
                <div className="flex items-start gap-3.5 md:max-w-xl">
                  <span className="mt-1 font-mono text-[11px] text-ink-dim">
                    0{index + 1}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-display text-sm font-semibold text-ink sm:text-base">
                        {cert.title}
                      </h4>
                      <span className="font-mono text-[11px] text-accent-glow">
                        · {cert.issuer}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {cert.description}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4 pl-7 md:pl-0">
                  <span className="rounded-full border border-border-subtle bg-elevated px-3 py-1 font-mono text-[11px] text-ink-secondary">
                    {cert.date}
                  </span>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
