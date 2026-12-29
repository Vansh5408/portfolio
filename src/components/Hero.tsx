import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownToLine, ArrowRight, ArrowUpRight } from 'lucide-react';
import vanshPortrait from '../assets/vansh-jindal.jpg';
import { useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import { PERSONAL_INFO } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { splitElementText } from '../utils/splitText.ts';

const HERO_LEDGER = [
  { figure: '500+', label: 'LeetCode problems solved' },
  { figure: '1620', label: 'Competitive contest rating' },
  { figure: '362', label: 'API route handlers in EduMentor' },
  { figure: '7.62', label: 'B.Tech CSE CGPA (scale of 10)' },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotionSafe();
  const { scrollTo } = useSmoothScroll();

  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const leadRef = useRef<HTMLParagraphElement>(null);
  const portraitFrameRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    let nameSplit: ReturnType<typeof splitElementText> | null = null;

    const ctx = gsap.context(() => {
      if (nameRef.current) {
        nameSplit = splitElementText(nameRef.current, {
          type: 'lines,words',
          mask: 'lines',
        });

        if (nameSplit.words.length > 0) {
          gsap.from(nameSplit.words, {
            yPercent: 108,
            opacity: 0,
            duration: 0.78,
            stagger: 0.06,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          });
        }
      }

      if (leadRef.current) {
        gsap.from(leadRef.current, {
          y: 18,
          opacity: 0,
          duration: 0.65,
          delay: 0.16,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      gsap.from('[data-hero-stagger]', {
        y: 14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        delay: 0.24,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (portraitFrameRef.current) {
        gsap.fromTo(
          portraitFrameRef.current,
          { clipPath: 'inset(6% 0% 100% 0%)', opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.85,
            delay: 0.12,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
          }
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      nameSplit?.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between bg-canvas pt-6 pb-0 sm:pt-8"
    >
      <div className="editorial-container flex flex-1 flex-col justify-between">
        {/* Top Broadsheet Colophon Strip */}
        <div
          data-hero-stagger
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 border-b border-rule pb-3.5 font-mono text-[11px] tracking-[0.11em] text-ink-muted uppercase"
        >
          <span>{PERSONAL_INFO.location}</span>
          <span className="hidden sm:inline">
            {PERSONAL_INFO.education.university} · {PERSONAL_INFO.education.duration}
          </span>
          <span>Open to SDE &amp; Full-Stack roles</span>
        </div>

        {/* Asymmetric Masthead + Portrait Spread */}
        <div className="grid flex-1 items-center gap-10 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-14">
          {/* Left Column: Monumental Display Typography */}
          <div className="flex flex-col justify-center lg:col-span-7 xl:col-span-8">
            <p data-hero-stagger className="kicker mb-4 text-accent">
              Software Engineer · Full-Stack Systems
            </p>

            <h1
              ref={nameRef}
              className="display-serif pb-1 text-[clamp(3.85rem,9.8vw,8.75rem)] leading-[0.98] tracking-[-0.03em] text-ink"
            >
              Vansh Jindal
            </h1>

            <p
              ref={leadRef}
              className="mt-6 max-w-[26ch] font-display text-[clamp(1.75rem,3.35vw,2.85rem)] leading-[1.09] tracking-[-0.018em] text-ink"
            >
              Engineering <em className="italic text-accent">fault-tolerant</em> backends,
              scalable APIs, and calm web interfaces.
            </p>

            <p
              data-hero-stagger
              className="mt-5 max-w-[54ch] text-[15px] leading-[1.68] text-ink-secondary sm:text-base"
            >
              Computer Science undergraduate at GLA University, Mathura. I build modular
              REST systems, asynchronous Redis queues, and TypeScript applications—grounded
              in algorithmic rigor as an ICPC Regional Finalist.
            </p>

            {/* Primary Actions */}
            <div
              data-hero-stagger
              className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"
            >
              <button
                type="button"
                onClick={() => scrollTo('#projects', { offset: -68 })}
                className="group inline-flex items-center gap-2.5 rounded-[2px] bg-ink px-6 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-[#fbf9f4]"
              >
                <span>View selected work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFilename}
                className="editorial-link text-sm font-medium text-ink"
              >
                <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download résumé (PDF)</span>
              </a>
            </div>

            {/* Quiet Typographic Links */}
            <ul
              data-hero-stagger
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-rule pt-5 font-mono text-[11.5px] text-ink-secondary"
            >
              <li>
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-accent"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li aria-hidden="true" className="text-rule-strong">
                /
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-accent"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li aria-hidden="true" className="text-rule-strong">
                /
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-accent"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li aria-hidden="true" className="hidden text-rule-strong sm:inline">
                /
              </li>
              <li className="w-full sm:w-auto">
                <a
                  href={PERSONAL_INFO.socials.email}
                  className="transition-colors hover:text-accent"
                >
                  {PERSONAL_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column: Editorial Portrait Plate */}
          <figure
            ref={portraitFrameRef}
            className="mx-auto w-full max-w-[340px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[380px] xl:col-span-4"
          >
            <div className="border border-rule bg-plate p-2.5 sm:p-3">
              <div className="portrait-parallax relative aspect-[4/5] w-full overflow-hidden bg-linen">
                <img
                  src={vanshPortrait}
                  alt="Vansh Jindal standing beside carved sandstone columns in Mathura"
                  width={1600}
                  height={1600}
                  sizes="(max-width: 1024px) 340px, 380px"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[50%_18%] contrast-[1.03] saturate-[0.86] sepia-[0.06]"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.06em] text-ink-muted uppercase">
                <span>Fig. 01 — Portrait</span>
                <span>Mathura, IN</span>
              </figcaption>
            </div>
          </figure>
        </div>

        {/* Bottom Hairline Specification Ledger */}
        <dl
          data-hero-stagger
          className="grid grid-cols-2 border-t border-rule md:grid-cols-4"
        >
          {HERO_LEDGER.map((item, idx) => (
            <div
              key={item.label}
              className={[
                'py-5 sm:py-6',
                idx % 2 === 1 ? 'border-l border-rule pl-5 md:px-7' : 'pr-4 md:pr-7',
                idx >= 2 ? 'border-t border-rule md:border-t-0 md:border-l md:border-rule md:pl-7' : '',
                idx === 3 ? 'md:pr-0' : '',
              ].join(' ')}
            >
              <dt className="sr-only">{item.label}</dt>
              <dd>
                <span className="block font-display text-[2.15rem] leading-none tabular-nums text-ink sm:text-[2.6rem]">
                  {item.figure}
                </span>
                <span className="mt-1.5 block font-mono text-[10.5px] tracking-[0.05em] text-ink-muted uppercase">
                  {item.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Hero;
