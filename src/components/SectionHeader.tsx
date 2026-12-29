import type { ReactNode, RefObject } from 'react';
import { cn } from '../utils/cn.ts';

export interface SectionHeaderProps {
  eyebrow: string;
  eyebrowIcon?: ReactNode;
  meta?: ReactNode;
  title: string;
  headingId?: string;
  headingAriaLabel?: string;
  headingRef?: RefObject<HTMLHeadingElement | null>;
  headingClassName?: string;
  description?: string;
  rightSlot?: ReactNode;
  className?: string;
}

/**
 * Reusable editorial section header combining monospace index eyebrow,
 * optional metadata/action slot, Space Grotesk display heading, and summary.
 */
export function SectionHeader({
  eyebrow,
  eyebrowIcon,
  meta,
  title,
  headingId,
  headingAriaLabel,
  headingRef,
  headingClassName,
  description,
  rightSlot,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-5', className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.2em] text-ink-secondary uppercase">
        <span className="inline-flex items-center gap-2 text-accent-glow">
          {eyebrowIcon}
          {eyebrow}
        </span>
        {meta && <span className="text-ink-dim">{meta}</span>}
      </div>

      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="space-y-4">
          <h2
            ref={headingRef}
            id={headingId}
            aria-label={headingAriaLabel}
            className={cn(
              'display-section max-w-3xl text-4xl text-ink uppercase sm:text-5xl',
              headingClassName
            )}
          >
            {title}
          </h2>

          {description && (
            <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {description}
            </p>
          )}
        </div>

        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </div>
  );
}

export default SectionHeader;
