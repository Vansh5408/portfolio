import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ArrowDownToLine, ArrowUpRight, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData.ts';
import { useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { useTheme } from '../hooks/useTheme.ts';
import { cn } from '../utils/cn.ts';

export interface FullScreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeId: string;
  onNavigate: (id: string) => void;
  returnFocusRef?: RefObject<HTMLButtonElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function FullScreenMenu({
  isOpen,
  onClose,
  activeId,
  onNavigate,
  returnFocusRef,
}: FullScreenMenuProps) {
  const prefersReducedMotion = useReducedMotionSafe();
  const { isDark, toggleTheme } = useTheme();
  const { stop, start } = useSmoothScroll();
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef<boolean>(false);
  const shouldRestoreFocusRef = useRef<boolean>(true);

  useEffect(() => {
    if (isOpen) {
      shouldRestoreFocusRef.current = true;
      if (!wasOpenRef.current) {
        previousFocusRef.current =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
      }
      wasOpenRef.current = true;
      stop();
      closeBtnRef.current?.focus();
    } else {
      start();
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        if (shouldRestoreFocusRef.current) {
          const restoreTarget =
            returnFocusRef?.current ?? previousFocusRef.current;
          if (restoreTarget && restoreTarget.isConnected) {
            window.requestAnimationFrame(() =>
              restoreTarget.focus({ preventScroll: true })
            );
          }
        }
      }
    }

    return () => {
      start();
    };
  }, [isOpen, stop, start, returnFocusRef]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && overlayRef.current) {
        const focusable = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !overlayRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !overlayRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !overlayRef.current) return undefined;
    if (prefersReducedMotion) {
      gsap.set(overlayRef.current, { clipPath: 'inset(0 0 0% 0)' });
      return undefined;
    }

    const validItems = itemRefs.current.filter(
      (el): el is HTMLButtonElement => el !== null
    );

    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlayRef.current,
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.42,
          ease: 'power4.inOut',
        }
      );

      if (validItems.length) {
        gsap.fromTo(
          validItems,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.045,
            delay: 0.14,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }, overlayRef);

    return () => ctx.revert();
  }, [isOpen, prefersReducedMotion]);

  if (!isOpen) return null;

  return (
    <div
      id="fullscreen-nav-menu"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Table of contents"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-canvas py-6 sm:py-8"
    >
      {/* Top Bar */}
      <div className="editorial-container flex items-center justify-between gap-4 border-b border-rule pb-5">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-2xl leading-none text-ink">
            Vansh Jindal<span className="text-accent">.</span>
          </span>
          <span className="kicker hidden sm:inline">Table of Contents</span>
        </div>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-ink-secondary uppercase transition-colors hover:text-ink"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Paper</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close table of contents"
            className="inline-flex items-center gap-1.5 border-b border-rule-strong pb-0.5 font-mono text-[11px] font-medium tracking-[0.1em] text-ink uppercase transition-colors hover:border-accent hover:text-accent"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Editorial Table of Contents */}
      <nav
        aria-label="Portfolio sections"
        className="editorial-container my-10 grid flex-1 items-end gap-12 lg:grid-cols-12"
      >
        <ol className="divide-y divide-rule border-y border-rule lg:col-span-8">
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeId === link.id;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <li key={link.id}>
                <button
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => {
                    shouldRestoreFocusRef.current = false;
                    start();
                    onClose();
                    onNavigate(link.id);
                  }}
                  className={cn(
                    'group flex w-full items-baseline gap-5 py-4 text-left transition-colors sm:gap-8 sm:py-5',
                    isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                  )}
                >
                  <span className="font-mono text-xs tabular-nums text-accent">
                    {num}
                  </span>
                  <span className="font-display text-4xl leading-none tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-2 sm:text-6xl">
                    {link.label}
                  </span>
                  <span className="ml-auto font-mono text-[11px] tracking-[0.1em] text-ink-muted uppercase">
                    {isActive ? 'Current' : 'Go →'}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Marginalia Column */}
        <div className="space-y-8 border-t border-rule pt-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <div className="space-y-2">
            <p className="kicker">Correspondence</p>
            <a
              href={PERSONAL_INFO.socials.email}
              className="editorial-link font-display text-2xl text-ink"
            >
              {PERSONAL_INFO.email}
            </a>
            <p className="pt-1 text-sm text-ink-secondary">
              {PERSONAL_INFO.education.degree}, {PERSONAL_INFO.education.university} (
              {PERSONAL_INFO.education.duration}).
            </p>
          </div>

          <div className="space-y-3 border-t border-rule pt-6">
            <p className="kicker">Profiles &amp; CV</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download={PERSONAL_INFO.resumeFilename}
                  onClick={() => {
                    start();
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 font-medium text-ink transition-colors hover:text-accent"
                >
                  <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Résumé (PDF)</span>
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Bottom Colophon */}
      <div className="editorial-container flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-4 font-mono text-[11px] text-ink-muted">
        <span>{PERSONAL_INFO.location}</span>
        <span>
          &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}
        </span>
      </div>
    </div>
  );
}

export default FullScreenMenu;
