import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Code2, Download, Mail, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData.ts';
import { useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { useTheme } from '../hooks/useTheme.ts';
import { cn } from '../utils/cn.ts';
import Magnetic from './Magnetic.tsx';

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
          duration: 0.48,
          ease: 'power4.inOut',
        }
      );

      if (validItems.length) {
        gsap.fromTo(
          validItems,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.055,
            delay: 0.16,
            ease: 'power3.out',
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
      aria-label="Site navigation menu"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-canvas/95 px-6 py-6 backdrop-blur-2xl sm:px-10 sm:py-8"
    >
      {/* Top Bar inside Overlay */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 border-b border-border-subtle pb-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-elevated font-mono text-xs font-semibold text-ink">
            VJ<span className="text-accent">.</span>
          </span>
          <span className="font-mono text-xs tracking-[0.2em] text-ink-secondary uppercase">
            Navigation
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
              data-cursor="pointer"
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-2 font-mono text-xs font-medium tracking-wider text-ink uppercase transition-colors hover:border-border-hover hover:bg-surface"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-accent-glow" aria-hidden="true" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </Magnetic>

          <Magnetic strength={0.2}>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-4 py-2 font-mono text-xs font-medium tracking-widest text-ink uppercase transition-colors hover:border-border-hover hover:bg-surface"
            >
              <span>Close</span>
              <X className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Main Oversized Numbered Links */}
      <nav
        aria-label="Full-screen sections"
        className="mx-auto my-8 grid w-full max-w-6xl gap-10 lg:grid-cols-12 lg:items-end"
      >
        <ul className="space-y-2 lg:col-span-8" role="list">
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeId === link.id;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <li key={link.id} className="overflow-hidden">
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
                    'group flex w-full items-baseline gap-4 border-b border-border-subtle/80 py-3 text-left transition-colors duration-300 sm:gap-6 sm:py-4',
                    isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                  )}
                >
                  <span className="font-mono text-xs font-medium text-accent sm:text-sm">
                    {num}
                  </span>
                  <span className="font-display text-3xl font-bold tracking-tight transition-transform duration-300 group-hover:translate-x-3 sm:text-5xl lg:text-6xl">
                    {link.label}
                  </span>
                  {isActive && (
                    <span className="ml-auto rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-accent uppercase">
                      Active
                    </span>
                  )}
                  {!isActive && (
                    <ArrowUpRight
                      className="ml-auto h-5 w-5 text-ink-dim opacity-0 transition-[opacity,transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right Info & Actions Column */}
        <div className="space-y-6 lg:col-span-4 lg:pb-3">
          <div className="surface-panel space-y-4 rounded-2xl p-6">
            <p className="font-mono text-[11px] tracking-[0.2em] text-ink-dim uppercase">
              Direct Contact
            </p>
            <a
              href={PERSONAL_INFO.socials.email}
              className="block font-display text-lg font-medium text-ink transition-colors hover:text-accent"
            >
              {PERSONAL_INFO.email}
            </a>
            <p className="text-xs leading-relaxed text-ink-secondary">
              {PERSONAL_INFO.education.degree} · {PERSONAL_INFO.education.university}
            </p>
            <div className="pt-1">
              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFilename}
                onClick={() => {
                  start();
                  onClose();
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold tracking-wider text-[#f8f9ff] uppercase transition-colors hover:bg-accent-glow"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-secondary">
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-elevated px-3 py-1.5 transition-colors hover:border-border-hover hover:text-ink"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-elevated px-3 py-1.5 transition-colors hover:border-border-hover hover:text-ink"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-elevated px-3 py-1.5 transition-colors hover:border-border-hover hover:text-ink"
            >
              <Code2 className="h-3 w-3 text-accent" aria-hidden="true" />
              <span>LeetCode</span>
            </a>
            <a
              href={PERSONAL_INFO.socials.email}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-elevated px-3 py-1.5 transition-colors hover:border-border-hover hover:text-ink"
            >
              <Mail className="h-3 w-3 text-accent" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Bottom Legal & Location */}
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-4 font-mono text-[11px] text-ink-dim">
        <span>{PERSONAL_INFO.location}</span>
        <span>
          &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}
        </span>
      </div>
    </div>
  );
}

export default FullScreenMenu;
