import { useEffect, useMemo, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers,
  Lightbulb,
  Target,
  Terminal,
} from 'lucide-react';
import Magnetic from '../components/Magnetic.tsx';
import ProjectPreview, { GitHubIcon } from '../components/ProjectPreview.tsx';
import { useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import { PERSONAL_INFO, PROJECTS_DATA } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { cn } from '../utils/cn.ts';

const DEFAULT_TITLE = `${PERSONAL_INFO.name} | Software Engineer & Full Stack Developer`;
const DEFAULT_DESCRIPTION =
  'Portfolio of Vansh Jindal — Computer Science Engineer, Full Stack Developer, and Problem Solver crafting scalable backend architectures, interactive web platforms, and practical AI products.';
const DEFAULT_OG_TITLE = `${PERSONAL_INFO.name} | Software Engineer & Full Stack Developer`;
const DEFAULT_OG_DESCRIPTION =
  'I build digital experiences & engineer real-world solutions. Full-stack systems, distributed patterns, and applied AI.';

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

/**
 * Dedicated technical case study page for `/projects/:slug`.
 */
export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const prefersReducedMotion = useReducedMotionSafe();
  const { scrollTo } = useSmoothScroll();
  const pageRef = useRef<HTMLElement>(null);

  const { project, prevProject, nextProject } = useMemo(() => {
    const index = PROJECTS_DATA.findIndex((item) => item.slug === slug);
    if (index === -1) {
      return { project: null, prevProject: null, nextProject: null };
    }

    const prev =
      PROJECTS_DATA[(index - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length];
    const next = PROJECTS_DATA[(index + 1) % PROJECTS_DATA.length];

    return {
      project: PROJECTS_DATA[index],
      prevProject: prev,
      nextProject: next,
    };
  }, [slug]);

  useEffect(() => {
    scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug, scrollTo]);

  useEffect(() => {
    if (project) {
      const pageTitle = `${project.shortTitle} | ${PERSONAL_INFO.name}`;
      const pageDescription = `${project.title} — ${project.tagline}`;
      document.title = pageTitle;
      setMetaContent('meta[name="description"]', pageDescription);
      setMetaContent('meta[property="og:title"]', pageTitle);
      setMetaContent('meta[property="og:description"]', project.tagline);
      setMetaContent('meta[name="twitter:title"]', pageTitle);
      setMetaContent('meta[name="twitter:description"]', project.tagline);
    } else {
      document.title = `Project Not Found | ${PERSONAL_INFO.name}`;
      setMetaContent(
        'meta[name="description"]',
        `Requested project case study could not be found in ${PERSONAL_INFO.name}'s portfolio.`
      );
    }

    return () => {
      document.title = DEFAULT_TITLE;
      setMetaContent('meta[name="description"]', DEFAULT_DESCRIPTION);
      setMetaContent('meta[property="og:title"]', DEFAULT_OG_TITLE);
      setMetaContent('meta[property="og:description"]', DEFAULT_OG_DESCRIPTION);
      setMetaContent('meta[name="twitter:title"]', DEFAULT_OG_TITLE);
      setMetaContent('meta[name="twitter:description"]', DEFAULT_OG_DESCRIPTION);
    };
  }, [project]);

  useEffect(() => {
    if (prefersReducedMotion || !pageRef.current || !project) return undefined;

    const ctx = gsap.context(() => {
      const blocks = pageRef.current?.querySelectorAll<HTMLElement>('[data-detail-reveal]');
      if (!blocks || blocks.length === 0) return;

      gsap.from(blocks, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, project]);

  if (!project) {
    return (
      <main
        id="main-content"
        className="min-h-[calc(100svh-4rem)] overflow-x-clip pt-12 pb-20 sm:pt-16 sm:pb-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="elevated-card rounded-3xl p-6 text-center sm:p-10 md:p-12">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border-subtle bg-surface text-accent-glow">
              <Terminal className="h-5 w-5" aria-hidden="true" />
            </div>

            <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Case study not found
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
              No project matches{' '}
              <code className="rounded border border-border-subtle bg-surface px-1.5 py-0.5 font-mono text-xs text-ink">
                {slug}
              </code>
              . Browse all verified projects below or return to the main portfolio.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/#projects"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-[#f8f9ff] transition-colors hover:bg-accent-glow"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Work</span>
              </Link>
            </div>

            <div className="mt-10 border-t border-border-subtle pt-6 text-left">
              <p className="font-mono text-xs tracking-wider text-ink-dim uppercase">
                Available Case Studies
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PROJECTS_DATA.map((item) => (
                  <Link
                    key={item.id}
                    to={`/projects/${item.slug}`}
                    className="flex items-center justify-between rounded-xl border border-border-subtle bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-border-hover"
                  >
                    <span>
                      <span className="mr-2 font-mono text-xs text-accent-glow">
                        {item.number}
                      </span>
                      {item.shortTitle}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink-dim" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      id="main-content"
      ref={pageRef}
      className="min-h-screen overflow-x-clip pt-8 pb-16 sm:pt-12 sm:pb-20 md:pt-14 md:pb-24 lg:pt-16 lg:pb-28"
    >
      <article className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Back link */}
        <div
          data-detail-reveal
          className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8"
        >
          <Link
            to="/#projects"
            className={cn(
              'inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs font-medium text-ink-secondary transition-colors',
              'hover:border-border-hover hover:text-ink'
            )}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <span className="font-mono text-xs text-ink-dim">
            Case Study {project.number} · /projects/{project.slug}
          </span>
        </div>

        {/* Hero Header */}
        <header data-detail-reveal className="space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-accent-glow">
              {project.number}
            </span>
            <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface px-3 py-1 font-mono text-xs text-ink-secondary">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-xs text-accent-glow">
                Featured Engineering System
              </span>
            )}
          </div>

          <h1 className="display-section text-[1.9rem] leading-[1.08] text-ink sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {project.tagline}
          </p>

          <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
            <Magnetic strength={0.2}>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-[#f8f9ff] transition-colors hover:bg-accent-glow sm:w-auto"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View GitHub Repository</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Magnetic>

            {Boolean(project.liveUrl) && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-border-hover hover:bg-elevated sm:w-auto"
              >
                <ExternalLink className="h-4 w-4 text-accent-glow" aria-hidden="true" />
                <span>Open Live Demo</span>
              </a>
            )}
          </div>
        </header>

        {/* Preview Stage */}
        <div data-detail-reveal className="mt-8 sm:mt-10">
          <ProjectPreview
            previewType={project.previewType}
            title={project.shortTitle}
            variant="detail"
            className="min-h-[220px] sm:min-h-[260px]"
          />
        </div>

        {/* Verified Metrics Row */}
        {project.metrics.length > 0 && (
          <div
            data-detail-reveal
            className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-3 sm:gap-4"
          >
            {project.metrics.map((metric) => (
              <div key={metric.label} className="elevated-card rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4">
                <p className="font-mono text-xs text-ink-dim">{metric.label}</p>
                <p className="mt-1 font-mono text-lg font-semibold text-ink">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Problem Statement & Solution */}
        <div
          data-detail-reveal
          className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2"
        >
          <section className="elevated-card rounded-2xl p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-ink-dim uppercase">
              <Target className="h-4 w-4 text-accent-glow" aria-hidden="true" />
              <span>Problem Statement</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {project.problemStatement}
            </p>
          </section>

          <section className="elevated-card rounded-2xl p-5 sm:p-6">
            <h2 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-ink-dim uppercase">
              <Lightbulb className="h-4 w-4 text-accent-glow" aria-hidden="true" />
              <span>Solution</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {project.solution}
            </p>
          </section>
        </div>

        {/* Content Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-12">
          <div className="space-y-6 sm:space-y-8 lg:col-span-8">
            <section data-detail-reveal className="elevated-card rounded-2xl p-5 sm:p-6 lg:p-8">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <Terminal className="h-4.5 w-4.5 text-accent-glow" aria-hidden="true" />
                <span>Overview</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.overview}
              </p>
            </section>

            <section data-detail-reveal className="elevated-card rounded-2xl p-5 sm:p-6 lg:p-8">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <Layers className="h-4.5 w-4.5 text-accent-glow" aria-hidden="true" />
                <span>Technical Architecture</span>
              </h2>
              <ol className="mt-5 space-y-3 sm:space-y-4">
                {project.technicalArchitecture.map((note, idx) => (
                  <li
                    key={note}
                    className="flex items-start gap-3.5 rounded-xl border border-border-subtle bg-surface/80 p-3.5 sm:gap-4 sm:p-4"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-elevated font-mono text-xs font-semibold text-accent-glow">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-ink-secondary">{note}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section data-detail-reveal className="elevated-card rounded-2xl p-5 sm:p-6 lg:p-8">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <CheckCircle2 className="h-4.5 w-4.5 text-accent-glow" aria-hidden="true" />
                <span>Key Features &amp; Highlights</span>
              </h2>
              <ul className="mt-5 space-y-3">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface/80 p-3.5 text-sm leading-relaxed text-ink-secondary sm:p-4"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-glow"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <div data-detail-reveal className="elevated-card rounded-2xl p-5 sm:p-6">
              <h2 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-ink-dim uppercase">
                <Code2 className="h-4 w-4 text-accent-glow" aria-hidden="true" />
                <span>Technology Stack</span>
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 font-mono text-xs text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div data-detail-reveal className="elevated-card rounded-2xl p-5 sm:p-6">
              <h2 className="font-mono text-xs font-semibold tracking-wider text-ink-dim uppercase">
                Source &amp; Verification
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Explore route handlers, schemas, configuration, and implementation details
                directly inside the repository.
              </p>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-border-hover hover:bg-elevated"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Open on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>

        {/* Previous / Next Navigation */}
        {prevProject && nextProject && (
          <nav
            aria-label="Adjacent project case studies"
            className="mt-10 grid grid-cols-1 gap-4 border-t border-border-subtle pt-6 sm:mt-14 sm:grid-cols-2 sm:pt-8"
          >
            <Link
              to={`/projects/${prevProject.slug}`}
              className="elevated-card group flex items-center justify-between gap-4 rounded-2xl p-4"
            >
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-ink-dim">
                  Previous · {prevProject.number}
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-ink group-hover:text-accent-glow">
                  {prevProject.shortTitle}
                </p>
              </div>
              <ArrowLeft
                className="h-4 w-4 shrink-0 text-ink-dim transition-transform group-hover:-translate-x-0.5 group-hover:text-accent-glow"
                aria-hidden="true"
              />
            </Link>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="elevated-card group flex items-center justify-between gap-4 rounded-2xl p-4 sm:text-right"
            >
              <ArrowRight
                className="h-4 w-4 shrink-0 text-ink-dim transition-transform group-hover:translate-x-0.5 group-hover:text-accent-glow sm:order-last"
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] text-ink-dim">
                  Next · {nextProject.number}
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-ink group-hover:text-accent-glow">
                  {nextProject.shortTitle}
                </p>
              </div>
            </Link>
          </nav>
        )}
      </article>
    </main>
  );
}

export default ProjectDetailPage;
