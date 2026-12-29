# Cinematic Scroll & Scrollytelling Architecture

Treat the scrollbar as a **timeline scrubber**, not merely a navigation rail — while preserving native usability and 60/120fps compositor performance.

---

## 1. Native CSS Scroll-Driven Animations (Zero JS, GPU Compositor)

Always reach for native CSS scroll timelines first when the effect maps cleanly to scroll position or viewport visibility. Wrap in `@supports (animation-timeline: view())` for progressive enhancement.

### Timeline Types
- **Scroll Progress Timeline (`scroll()` / `scroll-timeline-name`)**: Tracks absolute scroll position of a scroll container (`0%` → `100%`). Ideal for reading progress hairlines and global hero parallax.
- **View Progress Timeline (`view()` / `view-timeline-name`)**: Tracks an individual element's visibility journey through the scrollport. Ideal for image reveals, parallax frames, and sticky chapter fades.
- **`timeline-scope`**: By default a named timeline only serves descendants. Setting `timeline-scope: --chapter;` on a shared ancestor lets siblings or headers react to another element's view timeline.

### `animation-range` Keywords
| Keyword | Start (`0%`) | End (`100%`) | Typical Use |
| :--- | :--- | :--- | :--- |
| **`cover`** | Leading edge enters viewport | Trailing edge exits viewport | Full parallax depth travel |
| **`entry`** | Leading edge enters viewport | Element completely inside viewport | Fade/unmask entrance |
| **`contain`** | Element fully inside viewport | Leading edge begins exiting | Sticky chapter animations |
| **`exit`** | Leading edge begins exiting | Trailing edge completely leaves | Soft fade/scale exit |

### Pattern A: Reading Progress Hairline
```css
@supports (animation-timeline: scroll()) {
  .scroll-progress {
    position: fixed;
    top: 0; left: 0; right: 0;
    height: 2px;
    transform-origin: 0 50%;
    background: var(--accent);
    animation: grow-x linear both;
    animation-timeline: scroll(root);
  }
  @keyframes grow-x {
    from { transform: scaleX(0); }
    to   { transform: scaleX(1); }
  }
}
```

### Pattern B: Sticky Scrollytelling Chapter (Zero JS)
```css
.scrolly-runway {
  height: 300vh;
  position: relative;
  view-timeline: --scrolly block;
  timeline-scope: --scrolly;
}
.scrolly-stage {
  position: sticky;
  top: 12vh;
  height: 76vh;
}
.scrolly-visual {
  animation: stage-morph linear both;
  animation-timeline: --scrolly;
  animation-range: cover 0% cover 100%;
}
```

### Pattern C: Smooth Image Parallax Inside Frame
```css
.parallax-frame { overflow: hidden; }
@supports (animation-timeline: view()) {
  .parallax-frame img {
    scale: 1.12;
    animation: img-drift linear both;
    animation-timeline: view();
    animation-range: cover 0% cover 100%;
  }
  @keyframes img-drift {
    from { transform: translateY(-5%); }
    to   { transform: translateY(5%); }
  }
}
```

---

## 2. GSAP ScrollTrigger + Lenis Architecture (Cinematic Tier)

When you need **multi-element timeline scrubbing**, **horizontal pinned galleries**, **coordinated text/media chapters**, or **weighted inertia**, pair GSAP ScrollTrigger with **Lenis**.

### Exact Ticker Synchronization (Prevents Jitter & Desync)
```js
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential smooth settle
  smoothTouch: false, // Keep native momentum scrolling on touch devices!
});

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000); // GSAP uses seconds; Lenis expects milliseconds
});

gsap.ticker.lagSmoothing(0); // Prevent jarring catch-up jumps after tab switch
```

### Critical ScrollTrigger Rules (Official Docs)
1. **Never nest `scrollTrigger` inside a child tween of a parent timeline**: Attach `scrollTrigger` strictly to the **parent timeline** so one playhead controls everything.
2. **Use numeric `scrub`** (`scrub: 0.5` to `1.2`) rather than `scrub: true` for cohesive physical weight matching Lenis inertia.
3. **Create triggers top-to-bottom** (or assign `refreshPriority`) so pinning offsets calculate accurately.
4. **Refresh after layout settles**: Call `ScrollTrigger.refresh()` after fonts, images, or accordions change height.
5. **Horizontal scroll galleries**: Use `ease: "none"` on the main horizontal tween, and pass `containerAnimation: scrollTween` to nested triggers inside panels.
6. **Clean up on unmount**: Destroy Lenis and kill ScrollTriggers (`ScrollTrigger.getAll().forEach((st) => st.kill())`), or use `@gsap/react`'s `useGSAP()`.

### Mandatory Mobile Fallback (`gsap.matchMedia()`)
Heavy pinning breaks on mobile browsers because dynamic address bars constantly resize `100vh`. Always isolate pinned desktop choreography:
```js
const mm = gsap.matchMedia();

mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
  // Desktop-only pinned timelines, horizontal scroll, parallax
  const tween = gsap.to(".track", {
    xPercent: -66.6,
    ease: "none",
    scrollTrigger: {
      trigger: ".track-wrap",
      pin: true,
      scrub: 0.8,
      end: () => `+=${document.querySelector(".track").scrollWidth}`,
    },
  });
  return () => tween.kill();
});
```

---

## 3. Apple-Style `<canvas>` Image Sequence Scrubbing

Raw `<video>` scrubbing stalls/seeks poorly across browsers. Frame-sequence scrubbing via `<canvas>` (2D or WebGL) gives instant, crisp backward/forward playback:

1. **Extract frames** at target resolution as compressed **WebP** (e.g., 80–150 frames for a 4–6s hero sequence) — cut file weight dramatically vs PNG/JPG.
2. **Pin runway**: Place `<canvas>` inside `position: sticky; top: 0; height: 100svh;` wrapped by a `300vh–500vh` section.
3. **Draw on frame change only**:
   ```js
   const ctx = canvas.getContext("2d");
   const state = { frame: 0 };
   const dpr = Math.min(window.devicePixelRatio || 1, 2); // Cap DPR at 2 for GPU safety

   function render() {
     const img = images[Math.round(state.frame)];
     if (!img?.complete) return;
     // Cover-fit drawImage math preserving aspect ratio
     const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
     const x = (canvas.width - img.naturalWidth * scale) / 2;
     const y = (canvas.height - img.naturalHeight * scale) / 2;
     ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale);
   }

   gsap.to(state, {
     frame: frameCount - 1,
     snap: "frame",
     ease: "none",
     scrollTrigger: { trigger: ".seq-runway", start: "top top", end: "bottom bottom", scrub: 0.5 },
     onUpdate: render,
   });
   ```
4. **Progressive preload**: Draw frame `0` immediately on load (`LCP` safety!), then preload remaining frames in batches / `requestIdleCallback`.
5. **Reduced motion / mobile fallback**: Show a single crisp keyframe still (or short muted looping `<video playsinline muted loop>`) instead of loading 150 frames on cellular/low-power devices.

---

## 4. Scroll-Linked Typography & Pacing Patterns
- **Word-by-word opacity scrub**: Dim narrative copy lines to `opacity: 0.2`, scrub each span to `opacity: 1` across `view()`/`contain` range as the reader moves down.
- **Scale-down hero exit**: As the user leaves the hero, gently scale media `1.0 → 0.94` and soften opacity `1 → 0.6` so the next band arrives like a film cut.
- **Scroll velocity skew (sparingly)**: Derive delta velocity from Lenis (`lenis.velocity`), clamp tightly (`±3deg` max skewY), lerp back to `0` — subtle kinetic life without nausea.

## 5. Non-Negotiable Guardrails
- Animate **only** `transform`, `opacity`, and `clip-path` on scroll.
- Apply `will-change: transform` strictly on active scrub targets, never globally on `body`.
- Always provide `@media (prefers-reduced-motion: reduce)` turning off pins, scrubs, and parallax so content displays statically at `opacity: 1; transform: none`.

## Sources
- MDN CSS Scroll-Driven Animations (`scroll()`, `view()`, `animation-range`, `timeline-scope`): https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
- GSAP ScrollTrigger Docs & Best Practices: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- Lenis Smooth Scroll (`darkroomengineering/lenis`): https://github.com/darkroomengineering/lenis
- Motion `useScroll` / `useTransform`: https://motion.dev/docs/react-use-scroll
