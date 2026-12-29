---
name: editorial-web-design
description: Design and build human-crafted, anti-AI-slop websites across any style (editorial, Swiss, Bento, Liquid Glass/glassmorphism, brutalism, luxury, Y2K, risograph, dark mode) with motion graphics, scroll choreography, and cinematic WebGL. Always ask the user what type of website, style, and motion intensity they want before building. Use when creating, redesigning, or auditing any website, landing page, portfolio, SaaS marketing site, or web UI.
---

# Web Design, Motion & Cinematic Craft

Build websites that look directed by a sharp human studio — anchored in typography, proportion, real media, and weighted motion rather than default LLM templates.

---

## Step 1 — Ask Before You Build (Discovery Intake)

When the user has not already specified their direction, ask concise questions **before** writing HTML/CSS (using `ask_question` or numbered choices):

1. **Website archetype**: Consumer App / SaaS Product-Led / Editorial & Essay / Portfolio & Studio / E-commerce & DTC / Docs & Knowledge Hub.
2. **Design style**: Editorial Broadsheet / Swiss Grid / Bento (true asymmetric) / Liquid Glass & Glassmorphism / Neo-Brutalism / Japanese *Ma* & Wabi-Sabi / Quiet Luxury / Technical Blueprint / Maximalism / Y2K / Risograph / Biophilic / Brutalism.
3. **Polarity & color**: Warm paper light / crisp monochrome / tinted editorial dark / single bold accent.
4. **Three taste dials** *(adapted from `Leonxlnx/taste-skill`)*:
   - **`DESIGN_VARIANCE`**: Restrained (`1`) · Balanced editorial (`2`) · Bold/experimental (`3`)
   - **`MOTION_INTENSITY`**: Utilitarian/static (`1`) · Polished/micro + scroll (`2`) · Cinematic/scrollytelling/WebGL (`3`)
   - **`VISUAL_DENSITY`**: Airy/gallery (`1`) · Normal reading (`2`) · Information-rich/dense (`3`)
5. **Media direction**: Candid editorial photography / real product UI captures / minimal typographic / WebGL or canvas sequence.
6. **Primary conversion goal**: Download, waitlist/signup, booked call, purchase, or read/explore.

If the user already gave enough direction or says "just build it", state your chosen archetype, style, and dials in one line and proceed.

---

## Step 2 — Load Only the Relevant References

Read only the sibling reference files triggered by the current task:

- **Choosing or implementing a visual style, Bento grid math, or Glassmorphism / Liquid Glass**: read [`references/design-styles.md`](references/design-styles.md).
- **Typography pairings, micro-typography, optical alignment, light/dark color theory (APCA), container queries, `clamp()`, or Core Web Vitals**: read [`references/typography-color-layout.md`](references/typography-color-layout.md).
- **UI motion, Disney's 12 principles, Emil Kowalski's frequency/300ms rules, spring physics, GSAP plugins (Flip/SplitText/Observer/MorphSVG/DrawSVG), Motion, Rive/Lottie, WAAPI, or View Transitions**: read [`references/motion-graphics.md`](references/motion-graphics.md).
- **Scroll choreography, native CSS `scroll()`/`view()`/`animation-range`/`timeline-scope`, GSAP ScrollTrigger + Lenis sync, horizontal pinning, sticky chapters, or Apple-style `<canvas>` image sequences**: read [`references/cinematic-scroll.md`](references/cinematic-scroll.md).
- **Cinematic framing (`2.39:1`, shot pacing), preloaders, curtain reveals, Three.js vs. OGL, or GLSL shaders (grain, vignette, displacement hover, chromatic aberration)**: read [`references/cinematic-web-webgl.md`](references/cinematic-web-webgl.md).
- **Primary sources, GitHub skill repos (`impeccable`, `taste-skill`, `MengTo/Skills`, `hallmark`, `awesome-copilot`), and official docs**: read [`references/open-source-skills-research.md`](references/open-source-skills-research.md).

---

## Step 3 — Core Craft Rules (Every Build)

- **Hero-first workflow**: Lock semantic CSS tokens and the hero composition as the emotional anchor before building lower sections.
- **One style, one media language**: Commit to one primary visual style and one cohesive photo/illustration treatment per site. Use transparent brand marks (`object-fit: contain`) in navbars.
- **Typography drives structure**: Pair a distinct display face with a clean body font, keep prose at `58ch–68ch`, apply `text-wrap: balance` on headings, tighten display tracking (`-0.025em` to `-0.04em`), and use `tabular-nums` on indices/metrics.
- **Hierarchy without clutter**: Separate sections with full-bleed surface shifts, generous whitespace, hairline rules, asymmetric splits, and marginalia. Reserve containers/cards strictly for intentional Bento cells (varied area = priority), overlays, or true interactive controls.
- **Compositor-only motion**: Animate `transform`, `opacity`, and `clip-path` only; honor `prefers-reduced-motion: reduce` and `prefers-reduced-transparency: reduce`; fail open when JS is absent.
- **Specific, human copy**: Lead with concrete situations and outcomes. Keep headlines short (4–9 words). Ship zero fabricated metrics, awards, or testimonials.

### Hard Slop Guardrails (Reject on Sight)
- Uniform equal-sized rounded card grids repeating `[icon inside pastel square + bold title + 2 lines]`.
- Floating eyebrow pill badges with glowing dots above every heading.
- Default indigo/purple radial blurs, neon glow on dark gray, or floating 3D phone mockups on blank white.
- Identical conveyor-belt centered sections stacked back-to-back.
- Vague pitch-deck slogans (*"Transform your workflow"*, *"Seamless experience"*, *"Powerful, intuitive tools"*).
- Boilerplate identical `fade-up 20px` on every element with default `ease` timing.

---

## Step 4 — Pre-Ship Audit (Every Build)

Check **all** of the following before finishing:

1. **Direction**: Matches the chosen archetype, single style, polarity, media language, and 3 taste dials.
2. **Slop scan**: Zero unintended card soup, icon-in-box grids, glowing pills, mixed photo/cartoon/3D styles, nested double-radius clipping, or buzzword copy.
3. **Typography & contrast**: Display/body pairing loaded; `<= 68ch` prose; WCAG `>= 4.5:1` (APCA-checked on dark/glass surfaces); tinted neutrals in dark mode.
4. **Layout & CWV**: Explicit `aspect-ratio` on media (zero CLS); `clamp()` fluid rhythm; `100svh` on mobile heroes; verified cleanly at **1440px, 768px, and 390px** (no clipping, no awkward gaps).
5. **Motion & accessibility**: Compositor-only properties; custom ease/springs; `gsap.matchMedia()` mobile fallback for pinned choreography; `prefers-reduced-motion` and `prefers-reduced-transparency` respected; reveals fail open without JS.
6. **Integrity**: Transparent navbar logo clean; all internal links, assets, and scripts return `200 OK` with zero syntax/console errors.
