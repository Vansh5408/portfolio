import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  FolderGit2,
  LayoutGrid,
  Layers,
  MoveHorizontal,
} from 'lucide-react';
import { useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import {
  PROJECT_CATEGORIES,
  PROJECTS_DATA,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { cn } from '../utils/cn.ts';
import Magnetic from './Magnetic.tsx';
import ProjectModal from './ProjectModal.tsx';
import ProjectPreview, { GitHubIcon } from './ProjectPreview.tsx';

gsap.registerPlugin(ScrollTrigger);

const MAX_CARD_TAGS = 6;

function ProjectSlideContent({
  project,
  index,
  isHovered,
  onHoverChange,
  onSelectProject,
  compact = false,
}: {
  project: ProjectItem;
  index: number;
  isHovered: boolean;
  onHoverChange: (id: string | null) => void;
  onSelectProject: (project: ProjectItem) => void;
  compact?: boolean;
}) {
  const isReversed = !compact && index % 2 === 1;
  const visibleTags = project.techStack.slice(0, compact ? 4 : MAX_CARD_TAGS);
  const extraTags = Math.max(0, project.techStack.length - visibleTags.length);

  return (
    <article
      data-shadow-inflect
      onMouseEnter={() => onHoverChange(project.id)}
      onMouseLeave={() => onHoverChange(null)}
      className={cn(
        'elevated-card group relative flex flex-col overflow-hidden rounded-3xl',
        compact ? 'h-full p-5 sm:p-6' : 'p-5 sm:p-6 lg:p-4 xl:p-6'
      )}
    >
      {/* Subtle hover background accent tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(620px circle at 50% 25%, ${project.accentHex}18, transparent 70%)`,
        }}
      />

      {/* Oversized Ghost Index Number */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute top-3 right-5 font-display font-bold tracking-tighter text-ink/[0.05] select-none transition-colors duration-300 group-hover:text-ink/[0.09]',
          compact ? 'text-5xl' : 'text-6xl sm:text-7xl lg:text-8xl'
        )}
      >
        {project.number}
      </span>

      <div
        className={cn(
          'relative z-10 grid flex-1 gap-5',
          compact ? 'grid-cols-1' : 'grid-cols-1 items-center lg:grid-cols-12 lg:gap-5 xl:gap-7'
        )}
      >
        {/* Visual Preview Frame */}
        <div
          className={cn(
            !compact && 'lg:col-span-6',
            isReversed && 'lg:order-2'
          )}
        >
          <button
            type="button"
            data-cursor="project"
            data-project-visual
            onClick={() => onSelectProject(project)}
            aria-label={`Inspect ${project.shortTitle} technical architecture`}
            className="block w-full overflow-hidden rounded-2xl text-left focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
              <ProjectPreview
                previewType={project.previewType}
                title={project.shortTitle}
                variant="showcase"
                className={
                  compact
                    ? 'min-h-[225px] sm:min-h-[240px]'
                    : 'min-h-[230px] sm:min-h-[245px] lg:min-h-[205px] xl:min-h-[270px]'
                }
              />
            </div>
          </button>
        </div>

        {/* Narrative & Actions */}
        <div
          className={cn(
            'flex flex-col justify-between',
            !compact && 'lg:col-span-6',
            isReversed && 'lg:order-1'
          )}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-accent-glow">
                {project.number}
              </span>
              <span className="text-ink-dim" aria-hidden="true">
                /
              </span>
              <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary">
                {project.category}
              </span>
              {project.featured && (
                <span className="inline-flex items-center rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[10.5px] text-accent-glow">
                  Featured
                </span>
              )}
            </div>

            <h3
              className={cn(
                'mt-2.5 font-display font-bold tracking-tight text-ink lg:mt-2 xl:mt-2.5',
                compact ? 'text-xl' : 'text-2xl lg:text-[1.35rem] lg:leading-tight xl:text-[1.75rem]'
              )}
            >
              <Link
                to={`/projects/${project.slug}`}
                className="transition-colors hover:text-accent-glow"
              >
                {project.title}
              </Link>
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-ink-secondary lg:mt-1.5 lg:text-[13px] lg:leading-snug xl:mt-2 xl:text-sm xl:leading-relaxed">
              {project.description}
            </p>

            {/* Key Highlights */}
            <ul className="mt-3.5 space-y-1.5 border-t border-border-subtle pt-3.5 lg:mt-2.5 lg:space-y-1 lg:pt-2.5 xl:mt-3.5 xl:space-y-1.5 xl:pt-3.5">
              {project.highlights.slice(0, compact ? 2 : 3).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary lg:text-[11.5px] lg:leading-snug xl:text-xs xl:leading-relaxed"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-glow"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Verified Tech Stack */}
            <div className="mt-4 flex flex-wrap gap-1.5 lg:mt-2.5 xl:mt-4">
              {visibleTags.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
              {extraTags > 0 && (
                <span className="rounded-md border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-dim">
                  +{extraTags}
                </span>
              )}
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-border-subtle pt-3.5 lg:mt-3 lg:pt-2.5 xl:mt-5 xl:pt-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <Magnetic strength={0.18}>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-[#f8f9ff] transition-colors hover:bg-accent-glow"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Architecture</span>
                </button>
              </Magnetic>

              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-border-hover hover:bg-elevated"
              >
                <span>Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-accent-glow" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.shortTitle} source on GitHub`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-border-hover hover:text-ink"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>

              {Boolean(project.liveUrl) && project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/15 px-3.5 py-2 text-xs font-medium text-accent-glow transition-colors hover:bg-accent/25"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Projects showcase section (#projects):
 * - Desktop (`>=1024px`) pinned horizontal editorial scrub via `gsap.matchMedia()` + quick-jump `01..04` index
 * - Mobile/tablet (`<1024px`) stacked alternating editorial cards with ScrollTrigger reveal
 * - Optional View All / Grid mode with category filtering
 */
export function Projects() {
  const prefersReducedMotion = useReducedMotionSafe();
  const { scrollTo } = useSmoothScroll();

  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const jumpButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mmRef = useRef<gsap.MatchMedia | null>(null);
  const pinTriggerRef = useRef<ScrollTrigger | null>(null);
  const activeSlideRef = useRef<number>(0);

  const [viewMode, setViewMode] = useState<'editorial' | 'grid'>('editorial');
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  useLayoutEffect(() => {
    if (viewMode !== 'editorial' || prefersReducedMotion) {
      mmRef.current?.revert();
      mmRef.current = null;
      pinTriggerRef.current = null;
      const timer = window.requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => window.cancelAnimationFrame(timer);
    }

    const sectionEl = sectionRef.current;
    const pinEl = pinStageRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !pinEl || !trackEl) return undefined;

    const mm = gsap.matchMedia();
    mmRef.current = mm;

    mm.add('(min-width: 1024px)', () => {
      const getScrollDistance = () =>
        Math.max(0, trackEl.scrollWidth - pinEl.clientWidth);

      const horizontalTween = gsap.to(trackEl, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          id: 'projects-horizontal-pin',
          trigger: pinEl,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          start: 'top 64px',
          end: () => `+=${Math.max(1, getScrollDistance())}`,
          onUpdate: (self) => {
            const idx = Math.min(
              PROJECTS_DATA.length - 1,
              Math.max(0, Math.round(self.progress * (PROJECTS_DATA.length - 1)))
            );
            if (idx !== activeSlideRef.current) {
              activeSlideRef.current = idx;
              setActiveSlideIndex(idx);
            }
          },
        },
      });

      pinTriggerRef.current = horizontalTween.scrollTrigger ?? null;

      const visuals = trackEl.querySelectorAll<HTMLElement>('[data-project-visual]');
      visuals.forEach((visual, idx) => {
        if (idx === 0) return;
        gsap.fromTo(
          visual,
          { clipPath: 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: visual,
              containerAnimation: horizontalTween,
              start: 'left 96%',
              once: true,
            },
          }
        );
      });
    });

    mm.add('(max-width: 1023px)', () => {
      pinTriggerRef.current = null;
      const cards = trackEl.querySelectorAll<HTMLElement>('[data-project-slide]');
      cards.forEach((card) => {
        gsap.from(card, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    });

    const refreshId = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(refreshId);
      pinTriggerRef.current = null;
      mm.revert();
      if (mmRef.current === mm) {
        mmRef.current = null;
      }
    };
  }, [viewMode, prefersReducedMotion]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(raf);
  }, [activeCategory]);

  const handleViewModeChange = (nextMode: 'editorial' | 'grid') => {
    if (nextMode === viewMode) return;

    const wasPinnedMidway =
      Boolean(pinTriggerRef.current) &&
      window.scrollY > (pinTriggerRef.current?.start ?? 0) + 40;

    // Revert GSAP pin spacer synchronously before React reconciles viewMode DOM
    mmRef.current?.revert();
    mmRef.current = null;
    pinTriggerRef.current = null;
    activeSlideRef.current = 0;
    setActiveSlideIndex(0);
    setViewMode(nextMode);

    if (wasPinnedMidway && sectionRef.current) {
      window.requestAnimationFrame(() => {
        if (sectionRef.current) {
          scrollTo(sectionRef.current, { offset: -72, immediate: true });
        }
        ScrollTrigger.refresh();
      });
    }
  };

  const handleJumpToSlide = (index: number) => {
    const st = pinTriggerRef.current;
    if (!st) {
      const targetCard = trackRef.current?.querySelectorAll<HTMLElement>('[data-project-slide]')[index];
      if (targetCard) {
        scrollTo(targetCard, { offset: -84 });
      }
      return;
    }

    const ratio =
      PROJECTS_DATA.length > 1 ? index / (PROJECTS_DATA.length - 1) : 0;
    const targetY = st.start + (st.end - st.start) * ratio;
    scrollTo(targetY, { duration: 0.85 });
  };

  const handleJumpKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % PROJECTS_DATA.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = PROJECTS_DATA.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    jumpButtonRefs.current[nextIndex]?.focus();
    handleJumpToSlide(nextIndex);
  };

  const isEditorialPinned = viewMode === 'editorial' && !prefersReducedMotion;

  const projectsHeader = (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3.5 py-1 font-mono text-[11px] tracking-[0.18em] text-ink-secondary uppercase">
            <FolderGit2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>03 · Selected Engineering Work</span>
          </div>

          <h2
            id="projects-heading"
            className="display-section mt-2 text-3xl text-ink sm:text-4xl lg:text-[2.15rem] xl:mt-3 xl:text-[2.65rem]"
          >
            Featured Systems.
          </h2>

          <p className="mt-1 text-sm leading-snug text-ink-secondary lg:text-[13px] xl:mt-2 xl:text-sm xl:leading-relaxed">
            Four production-oriented engineering builds spanning EdTech, smart library platforms,
            resilient distributed middleware, and AI career tooling.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Projects layout mode"
            className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface p-1"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'editorial'}
              onClick={() => handleViewModeChange('editorial')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors',
                viewMode === 'editorial'
                  ? 'bg-accent text-[#f8f9ff]'
                  : 'text-ink-secondary hover:text-ink'
              )}
            >
              <MoveHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Showcase</span>
            </button>

            <button
              type="button"
              aria-pressed={viewMode === 'grid'}
              onClick={() => handleViewModeChange('grid')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors',
                viewMode === 'grid'
                  ? 'bg-accent text-[#f8f9ff]'
                  : 'text-ink-secondary hover:text-ink'
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View All / Grid</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className={cn(
        'relative scroll-mt-20 border-b border-border-subtle',
        isEditorialPinned ? 'pt-14 pb-14 lg:py-0' : 'pt-20 pb-16 md:pt-24 md:pb-20'
      )}
    >
      {/* Dedicated pin wrapper keeps GSAP pin-spacer isolated from section/modal nodes */}
      <div className="relative">
        <div
          ref={pinStageRef}
          className={cn(
            'relative overflow-hidden',
            isEditorialPinned &&
              'lg:flex lg:h-[calc(100vh-4rem)] lg:min-h-[540px] lg:flex-col lg:justify-between lg:py-2.5 xl:pt-4 xl:pb-6'
          )}
        >
          <div className="shrink-0">{projectsHeader}</div>

          {viewMode === 'editorial' ? (
            <>
              <div
                ref={trackRef}
                className={cn(
                  'mt-8 flex flex-col gap-8 px-4 sm:px-6 lg:mt-0',
                  prefersReducedMotion
                    ? 'mx-auto max-w-6xl'
                    : 'lg:w-max lg:flex-row lg:items-center lg:gap-10 lg:px-[5vw] xl:gap-12 xl:px-[7vw]'
                )}
              >
                {PROJECTS_DATA.map((project, index) => (
                  <div
                    key={project.id}
                    data-project-slide
                    className={cn(
                      'w-full',
                      !prefersReducedMotion &&
                        'lg:w-[88vw] lg:max-w-[1060px] lg:shrink-0 xl:w-[82vw]'
                    )}
                  >
                    <ProjectSlideContent
                      project={project}
                      index={index}
                      isHovered={hoveredProjectId === project.id}
                      onHoverChange={setHoveredProjectId}
                      onSelectProject={setSelectedProject}
                    />
                  </div>
                ))}
              </div>

              {/* Desktop Quick-Jump 01..04 Index Bar */}
              {!prefersReducedMotion && (
                <div className="mx-auto hidden w-full max-w-6xl shrink-0 items-center justify-between gap-4 px-6 lg:flex">
                  <div
                    role="group"
                    aria-label="Jump to project slide"
                    className="flex items-center gap-2"
                  >
                    {PROJECTS_DATA.map((project, index) => {
                      const isActive = activeSlideIndex === index;
                      return (
                        <button
                          key={project.id}
                          ref={(el) => {
                            jumpButtonRefs.current[index] = el;
                          }}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => handleJumpToSlide(index)}
                          onKeyDown={(event) => handleJumpKeyDown(event, index)}
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition-all',
                            isActive
                              ? 'border-accent/60 bg-accent/15 text-ink'
                              : 'border-border-subtle bg-surface text-ink-dim hover:border-border-hover hover:text-ink-secondary'
                          )}
                        >
                          <span>{project.number}</span>
                          {isActive && (
                            <span className="max-w-[140px] truncate text-ink-secondary">
                              · {project.shortTitle}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <span className="font-mono text-[11px] tracking-widest text-ink-dim uppercase">
                    Scroll or select index · {String(activeSlideIndex + 1).padStart(2, '0')} /{' '}
                    {String(PROJECTS_DATA.length).padStart(2, '0')}
                  </span>
                </div>
              )}
            </>
          ) : (
            /* Mode 2: Filterable All-Projects Grid */
            <div className="mx-auto mt-10 w-full max-w-6xl px-4 sm:px-6">
              <div
                role="group"
                aria-label="Filter projects by category"
                className="mb-8 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-border-subtle bg-surface p-1.5"
              >
                {PROJECT_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  const count =
                    category === 'All'
                      ? PROJECTS_DATA.length
                      : PROJECTS_DATA.filter((p) => p.category === category).length;

                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
                        isActive
                          ? 'border border-border-subtle bg-elevated text-ink'
                          : 'text-ink-secondary hover:text-ink'
                      )}
                    >
                      <span>{category}</span>
                      <span
                        className={cn(
                          'font-mono text-[10.5px]',
                          isActive ? 'text-accent-glow' : 'text-ink-dim'
                        )}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredProjects.map((project, index) => (
                  <ProjectSlideContent
                    key={project.id}
                    project={project}
                    index={index}
                    compact
                    isHovered={hoveredProjectId === project.id}
                    onHoverChange={setHoveredProjectId}
                    onSelectProject={setSelectedProject}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;
