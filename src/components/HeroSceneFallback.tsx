/**
 * Lightweight theme-adaptive architectural emblem used when WebGL is unavailable,
 * during Suspense hydration, or when `prefers-reduced-motion` is enabled.
 */
export function HeroSceneFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-accent/15 blur-3xl sm:h-96 sm:w-96" />
      <svg
        viewBox="0 0 400 400"
        shapeRendering="geometricPrecision"
        className="h-[300px] w-[300px] sm:h-[380px] sm:w-[380px]"
        fill="none"
      >
        <defs>
          <radialGradient id="hero-emblem-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-cobalt)" stopOpacity="0.28" />
            <stop offset="60%" stopColor="var(--accent-cobalt)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="var(--bg-canvas)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="168" fill="url(#hero-emblem-glow)" />
        <circle
          cx="200"
          cy="200"
          r="150"
          stroke="var(--accent-cobalt)"
          strokeOpacity="0.32"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="200"
          cy="200"
          r="114"
          stroke="var(--accent-cobalt-glow)"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <polygon
          points="200,56 324,128 324,272 200,344 76,272 76,128"
          stroke="var(--text-primary)"
          strokeOpacity="0.2"
          strokeWidth="1.2"
        />
        <polygon
          points="200,92 294,146 294,254 200,308 106,254 106,146"
          stroke="var(--accent-cobalt)"
          strokeOpacity="0.68"
          strokeWidth="1.2"
        />
        <line x1="200" y1="56" x2="200" y2="344" stroke="var(--svg-line-idle)" />
        <line x1="76" y1="128" x2="324" y2="272" stroke="var(--svg-line-idle)" />
        <line x1="324" y1="128" x2="76" y2="272" stroke="var(--svg-line-idle)" />
        <circle cx="200" cy="200" r="6" fill="var(--accent-cobalt)" />
      </svg>
    </div>
  );
}

export default HeroSceneFallback;
