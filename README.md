# Vansh Jindal — Developer Portfolio

Interactive software engineering portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **GSAP (ScrollTrigger & SplitText)**, **Lenis**, and **React Three Fiber / Three.js**.

## Key Features

- **Editorial Dual-Theme System**: Persistent Dark (`#060608`) and Swiss-gallery Light (`#f5f4ef`) themes synced via `localStorage` and a pre-paint `<head>` script with zero flash of unstyled content.
- **Smooth Scroll & Choreography**: `Lenis` smooth wheel scrolling synchronized to `gsap.ticker` and `ScrollTrigger`, paired with `SplitText` typography reveals and reduced-motion (`prefers-reduced-motion`) fallbacks.
- **Interactive 3D Hero Stage**: Lazy-loaded React Three Fiber / Three.js sculptural geometry with custom GLSL Fresnel shading, pointer-driven `PCFShadowMap` shadows, and a lightweight SVG fallback.
- **Directional Shadow Inflection Engine**: Zero-rerender `pointermove` CSS variable engine (`--sx`, `--sy`, `--spot-x`, `--spot-y`, `--global-sx`, `--global-sy`) casting directional elevation shadows and specular rim highlights across cards, portrait, and headings.
- **Interactive Technology Ecosystem**: Desktop SVG dependency constellation highlighting cross-layer relationships across Programming Languages, Frontend, Backend, Databases, Tools, and Core CS without arbitrary proficiency bars.
- **Featured Engineering Showcase & Case Studies**: Desktop pinned horizontal showcase (`01`–`04`) and filterable `2x2` Grid mode with architectural system schematics, modal breakdown, and dedicated `/projects/:slug` case study routes for **EduMentor**, **AI-Powered Library Management System**, **Circuit Breaker Pattern Implementation**, and **AI CareerForge**.
- **Accessible Static Contact Flow**: Client-side validated contact form composing prefilled `mailto:` drafts with one-click email and formatted-message copy actions.

## Tech Stack

- **Core**: React 19, TypeScript, React Router v7, Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`), Space Grotesk, Manrope, JetBrains Mono
- **Animation & 3D**: GSAP 3 (`ScrollTrigger`, `SplitText`), Lenis, Framer Motion, Three.js, `@react-three/fiber`, `@react-three/drei`, Lucide React

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── Vansh_Jindal_Resume.pdf
├── src/
│   ├── assets/
│   │   └── vansh-jindal.jpg
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Achievements.tsx
│   │   ├── Contact.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Footer.tsx
│   │   ├── FullScreenMenu.tsx
│   │   ├── Hero.tsx
│   │   ├── HeroScene3D.tsx
│   │   ├── HeroSceneFallback.tsx
│   │   ├── Journey.tsx
│   │   ├── Magnetic.tsx
│   │   ├── Navbar.tsx
│   │   ├── Preloader.module.css
│   │   ├── Preloader.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── ProjectPreview.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   ├── context/
│   │   └── SmoothScrollContext.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── hooks/
│   │   ├── useReducedMotionSafe.ts
│   │   ├── useScrollSpy.ts
│   │   └── useTheme.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   └── ProjectDetailPage.tsx
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   │   ├── cn.ts
│   │   ├── shadowInflection.ts
│   │   └── splitText.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

### Verification Scripts

```bash
npm run typecheck   # Run TypeScript strict type checking (tsc --noEmit)
npm run build       # Build production bundle into dist/
npm run preview     # Preview built dist/ output locally
```

## Vercel Deployment

The repository includes `vercel.json` configured for Vite (`dist/` output directory):
- SPA fallback rewrite (`/(.*) -> /index.html`) ensures direct navigation or refreshes on `/projects/:slug` resolve cleanly.
- Immutable caching headers for `/assets/*` and clean revalidation headers for `/Vansh_Jindal_Resume.pdf`.
