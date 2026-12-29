import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Download, Moon, Sun } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData.ts';
import { useScrollProgress, useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import { useScrollSpy } from '../hooks/useScrollSpy.ts';
import { useTheme } from '../hooks/useTheme.ts';
import { cn } from '../utils/cn.ts';
import FullScreenMenu from './FullScreenMenu.tsx';
import Magnetic from './Magnetic.tsx';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const scrollProgress = useScrollProgress();
  const { scrollTo } = useSmoothScroll();
  const scrollActiveId = useScrollSpy(SECTION_IDS, {
    refreshKey: location.pathname,
  });
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isHomePage = location.pathname === '/';
  const activeId = location.pathname.startsWith('/projects')
    ? 'projects'
    : scrollActiveId;

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const navigateToSection = (id: string) => {
    if (!isHomePage) {
      navigate(id === 'home' ? '/' : `/#${id}`);
      return;
    }

    if (id === 'home') {
      scrollTo(0);
      window.history.replaceState(null, '', '/');
      return;
    }

    scrollTo(`#${id}`, { offset: id === 'projects' ? -64 : -72 });
    window.history.replaceState(null, '', `#${id}`);
  };

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    navigateToSection(id);
  };

  return (
    <>
      <header className="sticky top-0 z-40 glass-surface">
        {/* Top 1.5px Electric Cobalt Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 h-[1.5px] bg-transparent"
        >
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-accent via-accent-glow to-accent transition-transform duration-75 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 md:px-5 lg:px-6"
        >
          {/* Architectural VJ. Mark */}
          <a
            href="/#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-1 py-1 text-sm font-semibold tracking-tight text-ink transition-colors hover:text-ink"
            aria-label="Vansh Jindal — Home"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-elevated font-mono text-xs font-semibold text-ink transition-colors group-hover:border-border-hover">
              VJ<span className="text-accent">.</span>
            </span>
            <span className="hidden whitespace-nowrap font-display text-sm font-semibold tracking-tight text-ink lg:inline">
              {PERSONAL_INFO.name}
            </span>
          </a>

          {/* Desktop Compact Editorial Links */}
          <ul
            className="hidden shrink-0 items-center gap-0.5 md:flex lg:gap-1"
            role="list"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.id === 'home' ? '/#home' : `/#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative inline-flex items-center whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-medium tracking-wide transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas lg:px-3 lg:text-[13px]',
                      isActive
                        ? 'text-ink'
                        : 'text-ink-secondary hover:text-ink'
                    )}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-2 bottom-0.5 h-[1.5px] rounded-full bg-accent lg:inset-x-3"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Actions: Magnetic Resume + Theme Toggle + MENU Trigger */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Magnetic strength={0.22}>
              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFilename}
                className="hidden items-center gap-1.5 whitespace-nowrap rounded-lg border border-border-subtle bg-elevated px-2.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-ink uppercase transition-colors hover:border-border-hover hover:bg-surface sm:inline-flex lg:px-3"
              >
                <Download className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </Magnetic>

            <Magnetic strength={0.22}>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                aria-pressed={isDark}
                data-cursor="pointer"
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-elevated text-ink-secondary transition-colors hover:border-border-hover hover:bg-surface hover:text-ink"
              >
                <Sun
                  className={cn(
                    'h-4 w-4 text-accent-glow transition-[opacity,transform] duration-200',
                    isDark
                      ? 'scale-100 rotate-0 opacity-100'
                      : 'pointer-events-none absolute scale-50 -rotate-45 opacity-0'
                  )}
                  aria-hidden="true"
                />
                <Moon
                  className={cn(
                    'h-4 w-4 text-accent transition-[opacity,transform] duration-200',
                    !isDark
                      ? 'scale-100 rotate-0 opacity-100'
                      : 'pointer-events-none absolute scale-50 rotate-45 opacity-0'
                  )}
                  aria-hidden="true"
                />
              </button>
            </Magnetic>

            <Magnetic strength={0.22}>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="fullscreen-nav-menu"
                aria-label={menuOpen ? 'Close full-screen menu' : 'Open full-screen menu'}
                className="group inline-flex h-8 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-border-subtle bg-elevated px-2.5 font-mono text-[11px] font-medium tracking-widest text-ink uppercase transition-colors hover:border-border-hover hover:bg-surface focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas lg:px-3"
              >
                <span className="flex flex-col gap-1" aria-hidden="true">
                  <span className="block h-[1.5px] w-3.5 bg-ink transition-transform duration-200 group-hover:translate-x-0.5" />
                  <span className="block h-[1.5px] w-2.5 bg-accent transition-all duration-200 group-hover:w-3.5" />
                </span>
                <span>MENU</span>
              </button>
            </Magnetic>
          </div>
        </nav>
      </header>

      <FullScreenMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeId={activeId}
        onNavigate={navigateToSection}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}

export default Navbar;
