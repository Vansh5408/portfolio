import type { MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, Code2, Mail } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData.ts';
import { useSmoothScroll } from '../context/SmoothScrollContext.tsx';
import Magnetic from './Magnetic.tsx';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

const QUICK_LINKS = [
  ...NAV_LINKS.filter((item) => item.id !== 'home'),
  { id: 'journey', label: 'Journey' },
];

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    scrollTo(`#${id}`, { offset: id === 'projects' ? -64 : -72 });
  };

  const socialLinks = [
    {
      label: 'GitHub',
      href: PERSONAL_INFO.socials.github,
      icon: GitHubIcon,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: PERSONAL_INFO.socials.linkedin,
      icon: LinkedInIcon,
      external: true,
    },
    {
      label: 'LeetCode',
      href: PERSONAL_INFO.socials.leetcode,
      icon: Code2,
      external: true,
    },
    {
      label: 'Email',
      href: PERSONAL_INFO.socials.email,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <footer className="border-t border-border-subtle bg-surface/50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        {/* Oversized Editorial Lockup */}
        <div className="flex flex-col justify-between gap-8 border-b border-border-subtle pb-10 md:flex-row md:items-end">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-elevated font-mono text-xs font-semibold text-ink">
                VJ<span className="text-accent">.</span>
              </span>
              <span className="font-mono text-[11px] tracking-[0.2em] text-ink-dim uppercase">
                {PERSONAL_INFO.location}
              </span>
            </div>
            <p className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              VANSH JINDAL<span className="text-accent">.</span>
            </p>
            <p className="max-w-md text-xs leading-relaxed text-ink-secondary sm:text-sm">
              Designing resilient backend systems, tactile interfaces, and applied AI experiences.
            </p>
          </div>

          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              data-cursor="pointer"
              aria-label="Back to top"
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-ink uppercase transition-colors hover:border-border-hover hover:bg-surface"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            </button>
          </Magnetic>
        </div>

        {/* Navigation + Social Links */}
        <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2" role="list">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`/#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    data-cursor="pointer"
                    className="text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  data-cursor="pointer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-elevated text-ink-secondary transition-colors hover:border-border-hover hover:text-ink"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-border-subtle pt-6 font-mono text-[11px] text-ink-dim sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p>Built with React, TypeScript, GSAP, Lenis &amp; Three.js</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
