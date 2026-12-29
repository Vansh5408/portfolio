import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, GraduationCap, Server } from 'lucide-react';
import vanshPortrait from '../assets/vansh-jindal.jpg';
import { ABOUT_DATA, PERSONAL_INFO, type AboutCardItem } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { splitElementText, type SplitTextResult } from '../utils/splitText.ts';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<AboutCardItem['iconName'], typeof Code2> = {
  GraduationCap,
  Server,
  Code2,
};

interface StatItem {
  id: string;
  target: number;
  decimals: number;
  suffix: string;
  label: string;
  detail: string;
}

const VERIFIED_STATS: StatItem[] = [
  {
    id: 'leetcode-solved',
    target: 500,
    decimals: 0,
    suffix: '+',
    label: 'LeetCode Solved',
    detail: 'Easy, Medium & Hard DSA',
  },
  {
    id: 'leetcode-rating',
    target: 1620,
    decimals: 0,
    suffix: '',
    label: 'Contest Rating',
    detail: 'LeetCode Competitive Contests',
  },
  {
    id: 'edumentor-routes',
    target: 362,
    decimals: 0,
    suffix: '',
    label: 'API Route Handlers',
    detail: 'EduMentor /api/v1 Backend',
  },
  {
    id: 'cgpa',
    target: 7.62,
    decimals: 2,
    suffix: '',
    label: 'B.Tech CSE CGPA',
    detail: 'GLA University · Scale / 10',
  },
];

function formatStat(value: number, decimals: number, suffix: string): string {
  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
  return `${formatted}${suffix}`;
}

export function About() {
  const prefersReducedMotion = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const portraitRef = useRef<HTMLElement>(null);
  const statValueRefs = useRef<(HTMLSpanElement | null)[]>([]);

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
            duration: 0.72,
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

      gsap.utils.toArray<HTMLElement>('[data-about-rule]').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: rule,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          {
            clipPath: 'inset(10% 0% 100% 0%)',
            scale: 1.04,
            opacity: 0,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 0.9,
            delay: 0.1,
            ease: 'power3.out',
            clearProps: 'clipPath,transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      gsap.from('[data-about-reveal]', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          once: true,
        },
      });

      VERIFIED_STATS.forEach((stat, index) => {
        const el = statValueRefs.current[index];
        if (!el) return;

        const counter = { value: 0 };
        gsap.to(counter, {
          value: stat.target,
          duration: 1.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = formatStat(counter.value, stat.decimals, stat.suffix);
          },
          onComplete: () => {
            el.textContent = formatStat(stat.target, stat.decimals, stat.suffix);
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
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Editorial Eyebrow + Monumental Display Heading */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.2em] text-ink-secondary uppercase">
            <span className="inline-flex items-center gap-2 text-accent-glow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              01 // ABOUT &amp; PHILOSOPHY
            </span>
            <span className="text-ink-dim">
              {PERSONAL_INFO.education.university} · {PERSONAL_INFO.education.duration}
            </span>
          </div>

          <h2
            ref={headingRef}
            id="about-heading"
            aria-label="Not just code. I build solutions."
            className="display-section max-w-4xl text-3xl text-ink uppercase sm:text-5xl lg:text-6xl"
          >
            NOT JUST CODE. I BUILD SOLUTIONS.
          </h2>
        </div>

        <div data-about-rule className="hairline-divider mt-8 mb-12" />

        {/* 12-Column Asymmetric Swiss Editorial Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (5 cols): Editorial Portrait Composition + Narrative */}
          <div className="space-y-6 lg:col-span-5">
            <figure
              ref={portraitRef}
              data-shadow-inflect
              className="group relative overflow-hidden rounded-2xl border border-border-subtle bg-surface transition-[border-color] duration-300 hover:border-accent/40"
            >
              <div className="relative aspect-[4/5] max-h-[440px] w-full overflow-hidden">
                <img
                  src={vanshPortrait}
                  alt="Vansh Jindal — Software Developer & B.Tech CSE Undergraduate"
                  width={1600}
                  height={1600}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="h-full w-full object-cover object-[50%_15%] contrast-[1.03] saturate-[0.88] transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.02] group-hover:saturate-100"
                />

                {/* Dark Edge Vignette & Scrims */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/15 to-[#060608]/35"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_48%,rgba(6,6,8,0.52)_100%)]"
                />

                <figcaption className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 bg-[#09090d]/85 px-4 py-3 backdrop-blur-md">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#f3f1eb] uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4f6eff]" aria-hidden="true" />
                    PORTRAIT // VANSH JINDAL
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#c4c4cf] uppercase">
                    UTTAR PRADESH, INDIA
                  </span>
                </figcaption>
              </div>
            </figure>

            <div data-about-reveal className="space-y-4">
              <p className="text-base leading-relaxed font-medium text-ink sm:text-lg">
                {ABOUT_DATA.summary}
              </p>
              {ABOUT_DATA.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-relaxed text-ink-secondary sm:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right Column (7 cols): Verified Metrics + 3 Asymmetric Focus Cards */}
          <div className="space-y-8 lg:col-span-7">
            {/* Verified Animated Statistics Grid */}
            <div
              data-about-reveal
              className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
            >
              {VERIFIED_STATS.map((stat, index) => (
                <div
                  key={stat.id}
                  data-shadow-inflect
                  className="surface-panel rounded-xl p-4 transition-colors hover:border-border-hover"
                >
                  <span
                    ref={(el) => {
                      statValueRefs.current[index] = el;
                    }}
                    className="block font-display text-2xl font-bold tracking-tight text-ink tabular-nums sm:text-3xl"
                  >
                    {formatStat(stat.target, stat.decimals, stat.suffix)}
                  </span>
                  <span className="mt-1.5 block font-mono text-[11px] font-medium text-accent-glow uppercase">
                    {stat.label}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-ink-secondary">
                    {stat.detail}
                  </span>
                </div>
              ))}
            </div>

            <div data-about-rule className="hairline-divider" />

            {/* 3 Asymmetric Editorial Cards */}
            <div className="space-y-4">
              {ABOUT_DATA.cards.map((card, index) => {
                const Icon = ICON_MAP[card.iconName] ?? Code2;
                const isOffset = index === 1;

                return (
                  <article
                    key={card.id}
                    data-about-reveal
                    data-shadow-inflect
                    className={`elevated-card group rounded-2xl p-5 sm:p-6 ${
                      isOffset ? 'lg:ml-8' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5">
                        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-accent-glow transition-colors group-hover:border-accent/40">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] text-ink-secondary">
                              0{index + 1}
                            </span>
                            <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                              {card.title}
                            </h3>
                          </div>
                          <p className="mt-0.5 font-mono text-xs text-ink-secondary">
                            {card.subtitle}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full border border-border-subtle bg-surface px-3 py-1 font-mono text-[11px] font-medium text-ink-secondary">
                        {card.badge}
                      </span>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary">
                      {card.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
