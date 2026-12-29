import type { MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData.ts';
import { useSmoothScroll } from '../context/SmoothScrollContext.tsx';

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
    scrollTo(`#${id}`, { offset: -68 });
  };

  return (
    <footer className="border-t border-anchor-rule bg-anchor-deep text-anchor-ink">
      <div className="editorial-container py-12 sm:py-14">
        <div className="flex flex-col justify-between gap-8 border-b border-anchor-rule pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-[2.35rem] leading-none text-anchor-ink sm:text-[3rem]">
              Vansh Jindal<span className="text-accent-on-anchor">.</span>
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.06em] text-anchor-muted">
              {PERSONAL_INFO.education.university} · {PERSONAL_INFO.location}
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollTo(0)}
            aria-label="Scroll back to top"
            className="inline-flex w-fit items-center gap-2 border-b border-anchor-rule-strong pb-1 font-mono text-[11px] tracking-[0.1em] text-anchor-secondary uppercase transition-colors hover:border-accent-on-anchor hover:text-anchor-ink"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col justify-between gap-5 pt-7 sm:flex-row sm:items-center">
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-anchor-secondary">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`/#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className="transition-colors hover:text-anchor-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="font-mono text-[11px] text-anchor-muted">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name} · Set in Instrument Serif &amp;
            IBM Plex Mono
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
