# Open-Source Design Skills & Primary Reference Index

Synthesized from leading community AI-design-skill repositories and primary documentation so best practices stay grounded in real, tested engineering work.

---

## 1. Anti-AI-Slop Agent Skills (GitHub)

### `pbakaus/impeccable` — Governance, Vocabulary & Audit Loop
- **Repo**: https://github.com/pbakaus/impeccable
- **Key ideas adopted**:
  - Dedicated review loop (**critique** + **audit**) as a strict gate before declaring UI finished.
  - Deterministic slop detection rules (catching nested cards-in-cards, gray text on tinted surfaces, rounded-square icon tiles above headings).
  - Named color-role discipline and steering refinements (bolder, quieter, polish, distill) instead of vague "make it look nicer."
  - Explicit stated design point of view + product context (`PRODUCT.md` / `DESIGN.md`) before writing code.

### `Leonxlnx/taste-skill` — Configurable Dials & Headless Browser Checks
- **Repo**: https://github.com/Leonxlnx/taste-skill (site: https://tasteskill.dev/)
- **Key ideas adopted**:
  - Three explicit upfront dials: **`DESIGN_VARIANCE`**, **`MOTION_INTENSITY`**, **`VISUAL_DENSITY`**.
  - Rejecting default presets (automatic purple themes, floating status pills, symmetrical 3-card rows).
  - Mandatory **real viewport visual verification** (`1440px`, `768px`, `390px`) checking for clipping, awkward blank gaps, uneven media, and edge alignment.
  - Plain-language copywriting rules and substantive multi-section page architecture.

### `MengTo/Skills` — Hero-First Craft & Component Guardrails
- **Repo**: https://github.com/MengTo/Skills
- **Key ideas adopted**:
  - **Context-first prompting (`no-ai-design-slop`)**: Extract hierarchy, rhythm, and contrast from real references/constraints, not template habits.
  - **Hero-First workflow**: Lock the hero composition as the emotional anchor before expanding into subsequent sections incrementally.
  - **Icon & typography diversification**: Move away from generic font/icon defaults; enforce **one cohesive illustration/photo style per page** and prevent nested double-radius clipping.
  - **Cinematic GSAP + Lenis pacing**: Tokenize weighty eases (`power3.out`, `power4.out`, `expo.out`) and crisp line/row staggers (`0.06s–0.14s`).

### `github/awesome-copilot` (`gsap-framer-scroll-animation`)
- **Repo**: https://github.com/github/awesome-copilot
- **Key ideas adopted**: Production scroll recipes combining React `useGSAP()`, Framer Motion/Motion, and proper ScrollTrigger cleanup.

### `Nutlope/hallmark`
- **Repo**: https://github.com/Nutlope/hallmark
- **Key ideas adopted**: Custom theme generation, cohesive real asset/photo handling, and pre-flight layout validation.

---

## 2. Primary Motion, CSS & Design Docs

- **Emil Kowalski (`animations.dev`)** — Frequency rule, 300ms UI rule, origin-aware animations, `scale(0.92+)` entrances, smart tooltip delays: https://emilkowal.ski/ | https://animations.dev/
- **GSAP Docs v3** — ScrollTrigger, Flip, SplitText, Observer, MorphSVG, DrawSVG, `useGSAP`, `matchMedia`: https://gsap.com/docs/v3/
- **Motion Docs** — Spring physics, `layoutId`, `AnimatePresence`, `useScroll`, `useTransform`, `animateView`: https://motion.dev/docs/
- **Lenis Smooth Scroll** (`darkroomengineering/lenis`) — Ticker sync, exponential easing, `smoothTouch: false`: https://github.com/darkroomengineering/lenis
- **MDN CSS Scroll-Driven Animations** — `scroll()`, `view()`, `animation-range`, `timeline-scope`: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
- **MDN View Transitions API & WAAPI**: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API | https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API
- **Apple HIG — Materials / Liquid Glass**: https://developer.apple.com/design/human-interface-guidelines/
- **Rive State Machines**: https://rive.app/docs/
- **LottieFiles / dotLottie**: https://lottiefiles.com/
- **Three.js Docs** & **OGL**: https://threejs.org/docs/ | https://github.com/oframe/ogl
- **The Book of Shaders**: https://thebookofshaders.com/
- **APCA Contrast**: https://github.com/Myndex/SAPC-APCA
- **Web Vitals (LCP, CLS, INP)**: https://web.dev/articles/vitals
