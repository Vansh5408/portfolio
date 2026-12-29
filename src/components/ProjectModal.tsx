import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Lightbulb,
  Target,
  X,
} from 'lucide-react';
import { useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import type { ProjectItem } from '../data/portfolioData.ts';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { cn } from '../utils/cn.ts';
import ProjectPreview, { GitHubIcon } from './ProjectPreview.tsx';

export interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Accessible project inspection dialog pausing Lenis smooth scroll while open,
 * supporting Escape dismissal, backdrop click, Tab focus trap, and focus restoration.
 */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotionSafe();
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

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0 } }
              : { opacity: 0, transition: { duration: 0.15 } }
          }
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0b0f]/55 p-4 backdrop-blur-md sm:p-6 dark:bg-[#060608]/80"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`modal-title-${project.id}`}
            aria-describedby={`modal-desc-${project.id}`}
            data-lenis-prevent
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : {
                    opacity: 0,
                    y: 8,
                    scale: 0.99,
                    transition: { duration: 0.15, ease: 'easeOut' },
                  }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.26,
              ease: EASE_OUT_EXPO,
            }}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-border-subtle bg-elevated shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-6 py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-accent-glow">
                    {project.number}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent-glow">
                      Featured System
                    </span>
                  )}
                </div>

                <h3
                  id={`modal-title-${project.id}`}
                  className="mt-2.5 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
                >
                  {project.title}
                </h3>
                <p
                  id={`modal-desc-${project.id}`}
                  className="mt-1 text-sm text-ink-secondary"
                >
                  {project.tagline}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className={cn(
                  'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink-secondary transition-colors',
                  'hover:border-border-hover hover:text-ink'
                )}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              <ProjectPreview
                previewType={project.previewType}
                title={project.shortTitle}
                variant="detail"
              />

              {/* Metrics */}
              {project.metrics.length > 0 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-border-subtle bg-surface px-4 py-3"
                    >
                      <p className="font-mono text-[11px] text-ink-dim">
                        {metric.label}
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-semibold text-ink">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Problem Statement & Solution */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border-subtle bg-surface/80 p-4">
                  <h4 className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-ink-dim uppercase">
                    <Target className="h-3.5 w-3.5 text-accent-glow" aria-hidden="true" />
                    <span>Problem Statement</span>
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="rounded-2xl border border-border-subtle bg-surface/80 p-4">
                  <h4 className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-ink-dim uppercase">
                    <Lightbulb className="h-3.5 w-3.5 text-accent-glow" aria-hidden="true" />
                    <span>Solution</span>
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Technical Architecture */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-ink-dim uppercase">
                  <Layers className="h-3.5 w-3.5 text-accent-glow" aria-hidden="true" />
                  <span>Technical Architecture</span>
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.technicalArchitecture.map((note, idx) => (
                    <li
                      key={note}
                      className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface/70 px-4 py-3 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-accent-glow">
                        0{idx + 1}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-ink-dim uppercase">
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent-glow" aria-hidden="true" />
                  <span>Key Features</span>
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technology Stack */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-ink-dim uppercase">
                  <Cpu className="h-3.5 w-3.5 text-ink-dim" aria-hidden="true" />
                  <span>Technology Stack</span>
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border-subtle bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer CTAs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle bg-surface/90 px-6 py-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-4 py-2 text-xs font-medium text-ink transition-colors',
                    'hover:border-border-hover hover:bg-surface'
                  )}
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>

                {Boolean(project.liveUrl) && project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-4 py-2 text-xs font-medium text-accent-glow transition-colors',
                      'hover:bg-accent/25'
                    )}
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <Link
                to={`/projects/${project.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-xs font-semibold text-[#f8f9ff] transition-colors hover:bg-accent-glow"
              >
                <span>Open Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;
