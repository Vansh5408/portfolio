import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowDownToLine, Moon, Sun } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData.ts';
import { useScrollProgress, useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import { useScrollSpy } from '../hooks/useScrollSpy.ts';
import { useTheme } from '../hooks/useTheme.ts';
import { cn } from '../utils/cn.ts';
import FullScreenMenu from './FullScreenMenu.tsx';

const SECTION_IDS = ['home', ...NAV_LINKS.map((link) => link.id)];

const HEADER_LINKS = NAV_LINKS.filter((link) => link.id !== 'journey');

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

    scrollTo(`#${id}`, { offset: -68 });
    window.history.replaceState(null, '', `#${id}`);
  };

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    navigateToSection(id);
  };

  return (
    <>
      <header className="sticky top-0 z-40 nav-frosted">
        {/* 2px Editorial Reading Progress Hairline (JS synced for smooth scroll parity) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] bg-transparent"
        >
          <div
            className="reading-progress-fill h-full w-full transition-transform duration-75 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        <nav
          aria-label="Primary navigation"
          className="editorial-container flex h-16 items-center justify-between gap-4"
        >
          {/* Typographic Wordmark */}
          <a
            href="/#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="inline-flex shrink-0 items-baseline gap-1 whitespace-nowrap font-display text-[1.45rem] leading-none tracking-[-0.02em] text-ink transition-colors hover:text-accent"
            aria-label="Vansh Jindal — Home"
          >
            <span>Vansh Jindal</span>
            <span className="text-accent" aria-hidden="true">.</span>
          </a>

          {/* Primary Single-Line Links */}
          <ul
            className="hidden shrink-0 items-center gap-6 md:flex lg:gap-7"
            role="list"
          >
            {HEADER_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`/#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative inline-flex items-center whitespace-nowrap py-1 text-[13px] font-medium tracking-[0.01em] transition-colors',
                      isActive
                        ? 'text-ink'
                        : 'text-ink-secondary hover:text-ink'
                    )}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-250 ease-out',
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Utility Actions */}
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download={PERSONAL_INFO.resumeFilename}
              className="hidden items-center gap-1.5 whitespace-nowrap font-mono text-[11px] font-medium tracking-[0.08em] text-ink uppercase transition-colors hover:text-accent sm:inline-flex"
            >
              <span>Résumé</span>
              <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <span
              aria-hidden="true"
              className="hidden h-3.5 w-px bg-rule sm:inline-block"
            />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to warm paper light mode' : 'Switch to editorial dark mode'}
              aria-pressed={isDark}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] text-ink-secondary transition-colors hover:text-ink"
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-nav-menu"
              aria-label={menuOpen ? 'Close navigation index' : 'Open navigation index'}
              className="inline-flex items-center whitespace-nowrap border-b border-rule-strong pb-0.5 font-mono text-[11px] font-medium tracking-[0.1em] text-ink uppercase transition-colors hover:border-accent hover:text-accent md:hidden lg:inline-flex"
            >
              Index
            </button>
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
