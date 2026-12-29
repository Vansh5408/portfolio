import { useEffect, useMemo, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import ProjectPreview, { GitHubIcon } from '../components/ProjectPreview.tsx';
import { useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import { PERSONAL_INFO, PROJECTS_DATA } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';

const DEFAULT_TITLE = `${PERSONAL_INFO.name} — Software Engineer & Full-Stack Developer`;
const DEFAULT_DESCRIPTION =
  'Portfolio of Vansh Jindal — Computer Science undergraduate at GLA University, Mathura, building resilient backend architectures, full-stack web applications, and applied AI tools.';

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute('content', content);
}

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
    return {
      project: PROJECTS_DATA[index],
      prevProject:
        PROJECTS_DATA[(index - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length],
      nextProject: PROJECTS_DATA[(index + 1) % PROJECTS_DATA.length],
    };
  }, [slug]);

  useEffect(() => {
    scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug, scrollTo]);

  useEffect(() => {
    if (project) {
      const pageTitle = `${project.shortTitle} — ${PERSONAL_INFO.name}`;
      document.title = pageTitle;
      setMetaContent('meta[name="description"]', `${project.title} — ${project.tagline}`);
      setMetaContent('meta[property="og:title"]', pageTitle);
      setMetaContent('meta[property="og:description"]', project.tagline);
      setMetaContent('meta[name="twitter:title"]', pageTitle);
      setMetaContent('meta[name="twitter:description"]', project.tagline);
    } else {
      document.title = `Case Study Not Found — ${PERSONAL_INFO.name}`;
      setMetaContent(
        'meta[name="description"]',
        `Requested project case study could not be found in ${PERSONAL_INFO.name}'s portfolio.`
      );
    }

    return () => {
      document.title = DEFAULT_TITLE;
      setMetaContent('meta[name="description"]', DEFAULT_DESCRIPTION);
      setMetaContent('meta[property="og:title"]', DEFAULT_TITLE);
      setMetaContent(
        'meta[property="og:description"]',
        'Engineering fault-tolerant backends, scalable APIs, and calm web interfaces.'
      );
      setMetaContent('meta[name="twitter:title"]', DEFAULT_TITLE);
      setMetaContent(
        'meta[name="twitter:description"]',
        'Engineering fault-tolerant backends, scalable APIs, and calm web interfaces.'
      );
    };
  }, [project]);

  useEffect(() => {
    if (prefersReducedMotion || !pageRef.current || !project) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-case-reveal]', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, project]);

  if (!project) {
    return (
      <main id="main-content" className="min-h-[72svh] bg-canvas py-16 sm:py-24">
        <div className="editorial-container max-w-3xl">
          <p className="kicker text-accent">404 — Monograph Index</p>
          <h1 className="display-section-serif mt-3 text-4xl text-ink sm:text-5xl">
            Case study not found.
          </h1>
          <p className="mt-4 max-w-[54ch] text-base text-ink-secondary">
            No engineering record matches{' '}
            <code className="border-b border-rule-strong font-mono text-sm text-ink">
              {slug}
            </code>
            . Browse the verified systems below or return to the main index.
          </p>

          <div className="mt-8">
            <Link to="/#projects" className="editorial-link text-sm font-medium text-ink">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to selected work</span>
            </Link>
          </div>

          <ul className="mt-12 divide-y divide-rule border-y border-rule">
            {PROJECTS_DATA.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/projects/${item.slug}`}
                  className="group flex items-baseline justify-between gap-4 py-4"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs tabular-nums text-accent">
                      {item.number}
                    </span>
                    <span className="font-display text-2xl text-ink transition-colors group-hover:text-accent">
                      {item.shortTitle}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    );
  }

  return (
    <main ref={pageRef} id="main-content" className="bg-canvas py-10 sm:py-14 lg:py-20">
      <article className="editorial-container">
        {/* Top Back Link */}
        <div
          data-case-reveal
          className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5"
        >
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.09em] text-ink-secondary uppercase transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Selected Work</span>
          </Link>

          <span className="font-mono text-[11px] tracking-[0.08em] text-ink-muted uppercase tabular-nums">
            Case Study {project.number} · {project.category}
          </span>
        </div>

        {/* Title Header */}
        <header data-case-reveal className="max-w-4xl py-10 sm:py-12">
          <h1 className="display-serif text-[clamp(2.55rem,5.4vw,4.65rem)] leading-[0.98] text-ink">
            {project.title}
          </h1>
          <p className="mt-5 max-w-[62ch] text-base leading-[1.68] text-ink-secondary sm:text-[1.125rem]">
            {project.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-6">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[2px] bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-[#fbf9f4]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View GitHub repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* Architecture Plate */}
        <div data-case-reveal>
          <ProjectPreview
            previewType={project.previewType}
            title={project.shortTitle}
            indexLabel={`Plate ${project.number}`}
            variant="detail"
          />
        </div>

        {/* Metrics Strip */}
        {project.metrics.length > 0 && (
          <dl
            data-case-reveal
            className="mt-10 grid grid-cols-1 divide-y divide-rule border-y border-rule sm:grid-cols-3 sm:divide-x sm:divide-y-0"
          >
            {project.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={idx > 0 ? 'py-5 sm:px-8 sm:py-6' : 'py-5 sm:pr-8 sm:py-6'}
              >
                <dt className="kicker">{metric.label}</dt>
                <dd className="mt-1.5 font-display text-3xl leading-none tabular-nums text-ink sm:text-[2.25rem]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Asymmetric Body + Sticky Marginalia */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-12 lg:col-span-8">
            <section data-case-reveal className="max-w-[64ch]">
              <h2 className="kicker mb-3">Overview</h2>
              <p className="text-base leading-[1.72] text-ink-secondary sm:text-[17px]">
                {project.overview}
              </p>
            </section>

            <div
              data-case-reveal
              className="grid grid-cols-1 gap-8 border-y border-rule py-9 sm:grid-cols-2 sm:gap-10"
            >
              <section>
                <h2 className="kicker mb-3 text-accent">Problem</h2>
                <p className="text-[15px] leading-[1.68] text-ink-secondary">
                  {project.problemStatement}
                </p>
              </section>
              <section>
                <h2 className="kicker mb-3">Solution</h2>
                <p className="text-[15px] leading-[1.68] text-ink-secondary">
                  {project.solution}
                </p>
              </section>
            </div>

            <section data-case-reveal>
              <h2 className="kicker mb-4">Technical Architecture</h2>
              <ol className="divide-y divide-rule border-y border-rule">
                {project.technicalArchitecture.map((note, idx) => (
                  <li
                    key={note}
                    className="flex items-baseline gap-5 py-4 text-[15px] leading-[1.68] text-ink-secondary"
                  >
                    <span className="shrink-0 font-mono text-xs tabular-nums text-accent">
                      0{idx + 1}
                    </span>
                    <span className="max-w-[62ch]">{note}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section data-case-reveal>
              <h2 className="kicker mb-4">Key Highlights</h2>
              <ul className="space-y-3 text-[15px] leading-[1.68] text-ink-secondary">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="font-mono text-xs text-accent">
                      —
                    </span>
                    <span className="max-w-[62ch]">{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside
            data-case-reveal
            className="space-y-8 border-t border-rule pt-8 lg:sticky lg:top-24 lg:col-span-4 lg:self-start lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
          >
            <div>
              <h2 className="kicker mb-3">Technology Stack</h2>
              <p className="font-mono text-xs leading-[1.9] text-ink-secondary">
                {project.techStack.join(' · ')}
              </p>
            </div>

            <div className="border-t border-rule pt-6">
              <h2 className="kicker mb-3">Source Verification</h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                Inspect route handlers, schemas, configuration, and tests directly in the
                repository.
              </p>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link mt-4 font-mono text-xs text-ink"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>Open on GitHub</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>

        {/* Adjacent Case Studies */}
        {prevProject && nextProject && (
          <nav
            aria-label="Adjacent project case studies"
            className="mt-16 grid grid-cols-1 border-y border-rule sm:grid-cols-2"
          >
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group flex flex-col gap-2 py-7 sm:pr-8"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.09em] text-ink-muted uppercase">
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                <span>Previous · {prevProject.number}</span>
              </span>
              <span className="font-display text-2xl text-ink transition-colors group-hover:text-accent sm:text-3xl">
                {prevProject.shortTitle}
              </span>
            </Link>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="group flex flex-col gap-2 border-t border-rule py-7 sm:items-end sm:border-t-0 sm:border-l sm:pl-8 sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.09em] text-ink-muted uppercase">
                <span>Next · {nextProject.number}</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="font-display text-2xl text-ink transition-colors group-hover:text-accent sm:text-3xl">
                {nextProject.shortTitle}
              </span>
            </Link>
          </nav>
        )}
      </article>
    </main>
  );
}

export default ProjectDetailPage;
