import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import type { ProjectItem } from '../data/portfolioData.ts';
import ProjectPreview, { GitHubIcon } from './ProjectPreview.tsx';

export interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { stop, start } = useSmoothScroll();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return undefined;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    stop();

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 15);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      start();

      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === 'function'
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose, stop, start]);

  if (!project) return null;

  return (
    <div
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#151311]/55 p-4 backdrop-blur-sm sm:p-6 dark:bg-[#090807]/75"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`modal-title-${project.id}`}
        aria-describedby={`modal-desc-${project.id}`}
        data-lenis-prevent
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden border border-rule-strong bg-canvas shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-rule px-6 py-5 sm:px-8">
          <div className="min-w-0">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.1em] uppercase">
              <span className="tabular-nums text-accent">{project.number}</span>
              <span className="text-rule-strong">/</span>
              <span className="text-ink-muted">{project.category}</span>
            </div>

            <h3
              id={`modal-title-${project.id}`}
              className="mt-2 font-display text-[1.85rem] leading-[1.08] text-ink sm:text-[2.2rem]"
            >
              {project.title}
            </h3>
            <p
              id={`modal-desc-${project.id}`}
              className="mt-1.5 text-sm leading-relaxed text-ink-secondary"
            >
              {project.tagline}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project specification"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-ink-secondary transition-colors hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
          <ProjectPreview
            previewType={project.previewType}
            title={project.shortTitle}
            variant="detail"
          />

          {/* Verified Spec Row */}
          <dl className="grid grid-cols-3 divide-x divide-rule border-y border-rule">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="px-3 py-3.5 first:pl-0 sm:px-4">
                <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-muted uppercase">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-ink">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Problem / Solution Split */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
            <div>
              <h4 className="kicker mb-2">Problem</h4>
              <p className="text-sm leading-[1.68] text-ink-secondary">
                {project.problemStatement}
              </p>
            </div>
            <div>
              <h4 className="kicker mb-2">Solution</h4>
              <p className="text-sm leading-[1.68] text-ink-secondary">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Technical Architecture */}
          <div className="border-t border-rule pt-6">
            <h4 className="kicker mb-4">Technical Architecture</h4>
            <ol className="divide-y divide-rule border-y border-rule">
              {project.technicalArchitecture.map((note, idx) => (
                <li
                  key={note}
                  className="flex items-baseline gap-4 py-3.5 text-sm leading-relaxed text-ink-secondary"
                >
                  <span className="shrink-0 font-mono text-xs tabular-nums text-accent">
                    0{idx + 1}
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Stack Line */}
          <div>
            <h4 className="kicker mb-2">Stack</h4>
            <p className="font-mono text-xs leading-relaxed text-ink-secondary">
              {project.techStack.join(' · ')}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule bg-linen px-6 py-4 sm:px-8">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>View source on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <Link
            to={`/projects/${project.slug}`}
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-[2px] bg-ink px-5 py-2.5 text-xs font-medium text-canvas transition-colors hover:bg-accent hover:text-[#fbf9f4]"
          >
            <span>Open full case study</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
