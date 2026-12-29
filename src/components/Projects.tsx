import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS_DATA,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { cn } from '../utils/cn.ts';
import ProjectModal from './ProjectModal.tsx';
import ProjectPreview, { GitHubIcon } from './ProjectPreview.tsx';

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const prefersReducedMotion = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);

  const [viewMode, setViewMode] = useState<'spreads' | 'archive'>('spreads');
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || viewMode !== 'spreads') {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-project-plate]').forEach((plate) => {
        gsap.fromTo(
          plate,
          { clipPath: 'inset(6% 0% 100% 0%)', opacity: 0.25 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
            scrollTrigger: {
              trigger: plate,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-project-copy]').forEach((copy) => {
        gsap.from(copy, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: copy,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, viewMode]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="section-band scroll-mt-16 border-y border-rule bg-linen"
    >
      <div className="editorial-container">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="kicker">01 — Selected Work</p>
            <h2
              id="projects-heading"
              className="display-section-serif mt-3 text-[clamp(2.4rem,4.9vw,4rem)] text-ink"
            >
              Systems built <em className="italic text-accent">end-to-end.</em>
            </h2>
            <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-ink-secondary sm:text-base">
              Four production-oriented engineering builds spanning multi-role EdTech,
              TypeScript library operations, distributed fault tolerance, and hybrid ATS
              evaluation.
            </p>
          </div>

          {/* Minimal Underline View Switcher */}
          <div
            role="group"
            aria-label="Work view mode"
            className="flex shrink-0 items-center gap-6 font-mono text-[11px] tracking-[0.1em] uppercase"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'spreads'}
              onClick={() => setViewMode('spreads')}
              className={cn(
                'border-b pb-1.5 transition-colors',
                viewMode === 'spreads'
                  ? 'border-accent text-ink'
                  : 'border-transparent text-ink-muted hover:text-ink'
              )}
            >
              Spreads ({PROJECTS_DATA.length})
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'archive'}
              onClick={() => setViewMode('archive')}
              className={cn(
                'border-b pb-1.5 transition-colors',
                viewMode === 'archive'
                  ? 'border-accent text-ink'
                  : 'border-transparent text-ink-muted hover:text-ink'
              )}
            >
              Index &amp; Filter
            </button>
          </div>
        </div>

        {/* View Mode 1: Open Editorial Monograph Spreads */}
        {viewMode === 'spreads' ? (
          <div className="divide-y divide-rule">
            {PROJECTS_DATA.map((project, index) => {
              const isReversed = index % 2 === 1;

              return (
                <article
                  key={project.id}
                  className="grid items-center gap-8 py-14 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20"
                >
                  {/* Architectural Plate Column */}
                  <div
                    data-project-plate
                    className={cn(
                      'lg:col-span-7',
                      isReversed && 'lg:order-2'
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.shortTitle} architecture specification`}
                      className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <ProjectPreview
                        previewType={project.previewType}
                        title={project.shortTitle}
                        indexLabel={`Plate ${project.number}`}
                        variant="showcase"
                      />
                    </button>
                  </div>

                  {/* Narrative & Spec Column */}
                  <div
                    data-project-copy
                    className={cn(
                      'flex flex-col justify-between lg:col-span-5',
                      isReversed && 'lg:order-1'
                    )}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-3">
                        <span className="font-display text-3xl leading-none tabular-nums text-accent">
                          {project.number}
                        </span>
                        <span className="font-mono text-[11px] tracking-[0.09em] text-ink-muted uppercase">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-[clamp(1.85rem,2.9vw,2.55rem)] leading-[1.06] tracking-[-0.018em] text-ink">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="transition-colors hover:text-accent"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.68] text-ink-secondary">
                        {project.description}
                      </p>

                      {/* Verified Spec Ledger */}
                      <dl className="mt-6 grid grid-cols-3 gap-x-4 border-y border-rule py-4">
                        {project.metrics.map((metric) => (
                          <div key={metric.label}>
                            <dt className="font-mono text-[10px] tracking-[0.06em] text-ink-muted uppercase">
                              {metric.label}
                            </dt>
                            <dd className="mt-1 font-mono text-[12.5px] font-medium tabular-nums text-ink">
                              {metric.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      {/* Inline Comma-Separated Stack (Zero pill soup) */}
                      <p className="mt-4 font-mono text-[11.5px] leading-relaxed text-ink-muted">
                        {project.techStack.slice(0, 7).join(' · ')}
                        {project.techStack.length > 7
                          ? ` · +${project.techStack.length - 7} more`
                          : ''}
                      </p>
                    </div>

                    {/* Calm Action Row */}
                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="editorial-link text-sm font-medium text-ink"
                      >
                        <span>Read case study</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-ink"
                      >
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Quick spec</span>
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.shortTitle} source code on GitHub`}
                        className="ml-auto inline-flex items-center gap-1 font-mono text-[11.5px] text-ink-secondary transition-colors hover:text-accent"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Source</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* View Mode 2: Filterable Archival Ledger Index */
          <div className="pt-8">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-rule pb-5 font-mono text-[11.5px]"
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
                      'inline-flex items-baseline gap-1.5 border-b pb-1 transition-colors',
                      isActive
                        ? 'border-accent text-ink'
                        : 'border-transparent text-ink-muted hover:text-ink'
                    )}
                  >
                    <span>{category}</span>
                    <span className="text-[10px] tabular-nums opacity-75">
                      {String(count).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-rule border-b border-rule">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="grid grid-cols-1 gap-4 py-7 transition-colors lg:grid-cols-12 lg:items-baseline lg:gap-8"
                >
                  <div className="flex items-baseline gap-5 lg:col-span-5">
                    <span className="font-mono text-xs tabular-nums text-accent">
                      {project.number}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl leading-tight text-ink sm:text-[1.75rem]">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="transition-colors hover:text-accent"
                        >
                          {project.shortTitle}
                        </Link>
                      </h3>
                      <p className="mt-1.5 max-w-[44ch] text-sm text-ink-secondary">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="pl-9 font-mono text-[11px] tracking-[0.06em] text-ink-muted uppercase lg:col-span-2 lg:pl-0">
                    {project.category}
                  </div>

                  <div className="pl-9 font-mono text-[11.5px] text-ink-secondary lg:col-span-3 lg:pl-0">
                    {project.techStack.slice(0, 4).join(', ')}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pl-9 lg:col-span-2 lg:justify-end lg:pl-0">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="editorial-link text-xs font-medium text-ink"
                    >
                      <span>Case study</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.shortTitle} GitHub repository`}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted transition-colors hover:text-accent"
                    >
                      <span>Code</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;
