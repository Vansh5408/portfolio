# Micro-Typography, Color Theory, Responsive Layout & Core Web Vitals

---

## 1. Typography System & Optical Polish

### High-Character Font Pairings (Escape Default *Inter*-Only)
| Mood / Archetype | Display Face | Body / UI Face | Mono / Metadata |
| :--- | :--- | :--- | :--- |
| Warm community / trust | `Fraunces` (soft optical serif, italic) | `Plus Jakarta Sans` or `DM Sans` | `IBM Plex Mono` |
| Sharp modern editorial | `Instrument Serif` | `Instrument Sans` | `JetBrains Mono` |
| High-contrast contemporary | `DM Serif Display` | `DM Sans` | `IBM Plex Mono` |
| Literary / quiet luxury | `Cormorant Garamond` / `Newsreader` | `Plus Jakarta Sans` or `Raleway` | `IBM Plex Mono` |
| Fashion / opulence | `Bodoni Moda` | `Inter` or `DM Sans` | — |
| Architectural / dev-tool | Tight `Space Grotesk` or `Geist` | `Geist` / `Inter` | `JetBrains Mono` |
| Bold neo-brutalist | `Syne` / `Archivo Black` | `Space Grotesk` | `Space Mono` |

### Micro-Typography Rules
- **Fluid modular scale (`clamp()`)**: Never jump awkwardly across breakpoints.
  - Display XL: `clamp(3rem, 6.2vw, 5.4rem)`, leading `0.98–1.05`, tracking `-0.03em` to `-0.04em`.
  - Section H2: `clamp(2.1rem, 4vw, 3.5rem)`, leading `1.05–1.1`, tracking `-0.025em` to `-0.03em`.
  - Body: `16px–17.5px`, leading `1.62–1.72`.
  - Small caps / kicker: `11px–12px`, tracking `0.08em–0.12em`, uppercase (sparingly — never inside glowing pills).
- **Reading measure**: Strictly constrain prose blocks to `58ch–68ch` (`max-width: 64ch`).
- **Line wrap & rag polish**:
  - `text-wrap: balance;` on headings (`h1`, `h2`, `h3`).
  - `text-wrap: pretty;` on body paragraphs.
  - `hyphens: auto;` only in narrow multi-column text with proper `<html lang="en">`.
- **Optical details**:
  - `hanging-punctuation: first;` (or subtle negative `text-indent` on blockquotes) keeps left edges razor-straight.
  - `font-variant-numeric: tabular-nums;` on counters, index rows, prices, and timelines.
  - Use a single italicized phrase in a serif display heading for voice rather than colored gradient text.

---

## 2. Color Theory (Light & Editorial Dark Mode)

### Light Editorial
- Warm paper canvas (`#FAF9F6` / `#F8F7F4`), crisp white alternating bands (`#FFFFFF`), deep ink (`#141916`), warm muted stone (`#5A615B`).
- One deep anchor color (e.g., botanical forest `#0B3D2E`) + one restrained accent.
- Avoid sterile pure `#000000` on pure `#FFFFFF` everywhere; soft warmth reads calmer and more expensive.

### Editorial Dark Mode (Zero Neon Glow / Zero Halation)
- **Tinted neutrals over achromatic gray**: Avoid cold `#000000` / `#121212`. Infuse a subtle hue:
  - *Warm editorial dark*: `#141210` base → `#1B1917` surface → `#24211F` raised → `#2C2825` overlay.
  - *Cool slate dark*: `#101316` base → `#171B20` surface → `#20262C` raised → `#293038` overlay.
- **Stepped luminance elevation**: Drop shadows disappear on dark grounds — communicate depth by stepping lightness `+3% to +7%` per layer plus hairline borders `2–4%` lighter than the surface.
- **Desaturate accents by 15–30%**: Saturated colors create optical halation (neon bleed) against dark backgrounds. Shift bright coral/blue/green to muted terracotta/steel/sage.
- **Off-white typography & APCA**: Pure `#FFFFFF` on `#000000` (21:1) causes eye strain and afterimages. Use soft parchment (`#E6E2DD` / `#F4F0EB`, ~12–15:1) with opacity steps (`0.87` primary, `0.62` secondary). Check thin serif strokes against **APCA** perceptual contrast, not WCAG 2.1 luminance alone.

---

## 3. Optical Alignment Over Pure Math
- **Overshoot rule**: Circles and triangles visually read smaller than squares of the same bounding box — give them `1–2px` optical overshoot.
- **Icon-text nudge**: Centering irregular SVG icons mathematically beside text often feels off — nudge optically by eye.
- **Hairline rules**: Use low-opacity rules (`rgba(20, 25, 22, 0.13)` light / `rgba(255, 255, 255, 0.10)` dark) instead of harsh `#CCC` or `#333`.
- **Inspect without grid overlays**: Toggle guides off and judge overall visual weight left-to-right.

---

## 4. Modern Responsive Layout & Core Web Vitals

| Technique | Pattern | Metric Win |
| :--- | :--- | :--- |
| **Container Queries** | `container-type: inline-size;` + `@container (min-width: 400px)` | Less CSS bloat, adapts cleanly in sidebars or main columns, fewer reflows |
| **Fluid `clamp()` spacing** | `--gutter: clamp(20px, 4.5vw, 56px);` | No stair-step jumps; lowers **CLS** |
| **Explicit `aspect-ratio`** | `aspect-ratio: 4 / 3; object-fit: cover;` + `width`/`height` attrs | Reserves space before image load; prevents **CLS** |
| **`content-visibility: auto`** | Apply to off-screen sections with `contain-intrinsic-size: auto 600px;` | Skips off-screen layout/paint; boosts **LCP** |
| **Compositor-only motion** | Animate only `transform`, `opacity`, `clip-path` | Frees main thread; protects **INP** |
| **Dynamic viewport units** | Use `100svh` / `100dvh` instead of rigid `100vh` on mobile | Prevents mobile browser bar jump/clipping |

---

## 5. Art Direction & Brand Integrity
- **Single photography style per site**: Never mix cartoon illustrations, floating 3D phone mockups, and candid photography in the same page.
- **Candid > staged**: Natural daylight, 35mm film feel, honest unposed expressions, coherent color temperature across every photo.
- **Transparent logos**: Confirm header brand marks have true alpha transparency (`object-fit: contain`) — never leave a solid square icon box sitting on a tinted/paper nav bar.
- **Nested border-radius math**: If a container ever holds an inner rounded media frame, obey `innerRadius = max(0, outerRadius - padding)` so corners stay concentric.

## Sources
- MDN CSS Container Queries, `content-visibility`, `clamp()`, `text-wrap`: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries
- APCA / Accessible Perceptual Contrast Algorithm: https://github.com/Myndex/SAPC-APCA
- Web Vitals (LCP, CLS, INP): https://web.dev/articles/vitals
