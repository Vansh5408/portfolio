import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_DATA, PERSONAL_INFO } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const prefersReducedMotion = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-about-fade]').forEach((el) => {
        gsap.from(el, {
          y: 18,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 87%',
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
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 bg-canvas"
    >
      {/* Chiaroscuro Editorial Breath Band */}
      <div className="bg-anchor text-anchor-ink">
        <div className="editorial-container py-20 sm:py-24 lg:py-28">
          <div data-about-fade className="max-w-4xl">
            <p className="kicker-anchor mb-5">Engineering Note</p>
            <blockquote className="font-display text-[clamp(1.85rem,3.6vw,3.15rem)] leading-[1.15] tracking-[-0.015em] text-anchor-ink italic">
              &ldquo;From algorithmic contests and memory basics to persistent state
              machines and async queues—I care about systems that remain readable when
              they fail.&rdquo;
            </blockquote>
            <p className="mt-6 font-mono text-[11px] tracking-[0.1em] text-anchor-muted uppercase">
              {PERSONAL_INFO.name} · {PERSONAL_INFO.education.university}
            </p>
          </div>
        </div>
      </div>

      {/* Main Warm-Paper Essay & Marginalia Layout */}
      <div className="section-band">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Marginalia Rail */}
            <aside
              data-about-fade
              className="space-y-6 lg:sticky lg:top-24 lg:col-span-4 lg:self-start"
            >
              <div>
                <p className="kicker">02 — About</p>
                <h2
                  id="about-heading"
                  className="display-section-serif mt-3 text-[clamp(2.25rem,4vw,3.35rem)] text-ink"
                >
                  Engineering with <em className="italic text-accent">clarity</em> and
                  restraint.
                </h2>
              </div>

              <dl className="divide-y divide-rule border-y border-rule text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-mono text-[10.5px] tracking-[0.08em] text-ink-muted uppercase">
                    Degree
                  </dt>
                  <dd className="text-right font-medium text-ink">B.Tech CSE</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-mono text-[10.5px] tracking-[0.08em] text-ink-muted uppercase">
                    Institution
                  </dt>
                  <dd className="text-right text-ink-secondary">
                    {PERSONAL_INFO.education.university}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-mono text-[10.5px] tracking-[0.08em] text-ink-muted uppercase">
                    Cohort
                  </dt>
                  <dd className="text-right font-mono text-xs tabular-nums text-ink-secondary">
                    {PERSONAL_INFO.education.duration}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-mono text-[10.5px] tracking-[0.08em] text-ink-muted uppercase">
                    CGPA
                  </dt>
                  <dd className="text-right font-mono text-xs tabular-nums text-ink">
                    {PERSONAL_INFO.education.cgpa}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-mono text-[10.5px] tracking-[0.08em] text-ink-muted uppercase">
                    Based In
                  </dt>
                  <dd className="text-right text-ink-secondary">
                    {PERSONAL_INFO.location}
                  </dd>
                </div>
              </dl>
            </aside>

            {/* Right Essay Prose + Hairline Capability Index */}
            <div className="lg:col-span-8">
              <div data-about-fade className="max-w-[64ch] space-y-5">
                <p className="text-[1.125rem] leading-[1.68] font-medium text-ink sm:text-[1.2rem]">
                  {ABOUT_DATA.summary}
                </p>

                {ABOUT_DATA.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[15.5px] leading-[1.72] text-ink-secondary sm:text-[16.5px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Hairline-Ruled Focus Ledger (Zero Card Soup) */}
              <div className="mt-14 divide-y divide-rule border-y border-rule">
                {ABOUT_DATA.cards.map((item, idx) => (
                  <article
                    key={item.id}
                    data-about-fade
                    className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6 sm:py-8"
                  >
                    <div className="flex items-baseline gap-4 sm:col-span-5">
                      <span className="font-mono text-xs tabular-nums text-accent">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-[1.65rem] leading-tight text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] text-ink-muted">
                          {item.badge}
                        </p>
                      </div>
                    </div>

                    <div className="pl-8 sm:col-span-7 sm:pl-0">
                      <p className="text-sm leading-[1.68] text-ink-secondary sm:text-[15px]">
                        {item.description}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-ink-muted">
                        {item.subtitle}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
