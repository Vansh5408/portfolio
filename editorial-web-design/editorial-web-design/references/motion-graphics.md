# Motion Graphics, UI Physics & Animation Engines

Motion communicates **weight, spatial continuity, and hierarchy** — never decoration.

---

## 1. When NOT to Animate (Emil Kowalski's Frequency Rule)

Before adding any animation, check how often a user performs the action (`emilkowal.ski` / `animations.dev`):
- **High-frequency / keyboard-driven** (command palettes, rapid tab switching, typing, shortcuts): **0ms / instant.** Animation creates drag.
- **Occasional / daily UI** (tooltips, popovers, dropdowns, modals, toggles): **100–300ms**, snappy `ease-out` or tight spring.
- **Rare / narrative moments** (onboarding, landing heroes, page transitions, cinematic showcases): **400–900ms**, weighted easing or choreographed timeline.

### Tactical UI Polish Rules
- **The 300ms UI rule**: Micro-interactions `100–150ms`; popovers/dropdowns `125–250ms`; modals/drawers `200–300ms` (large mobile sheets up to `500ms` for physical mass).
- **Exits are faster than entrances**: Close/dismiss quicker than open so the UI feels eager to get out of the way.
- **Never animate from `scale(0)`**: Start from `scale(0.92)–scale(0.97)` paired with opacity so elements feel solid, not cartoonishly inflating from a dot.
- **Origin-aware transitions**: Dropdowns and popovers scale out from the exact trigger (`transform-origin`), never from screen center.
- **Smart tooltip delay**: First tooltip waits briefly and animates in; adjacent tooltips hovered immediately afterward open at `0ms`.
- **Use `ease-out` for entrances, never `ease-in`**: `ease-in` starts sluggish on click/entry; `ease-out` responds immediately and settles gracefully.

---

## 2. Disney's 12 Principles Adapted to Web UI

From *The Illusion of Life* (Frank Thomas & Ollie Johnston):
1. **Squash & Stretch**: Subtle button press (`scale(0.97)`), elastic drawer pull / rubber-banding at scroll edges.
2. **Anticipation**: Tiny pullback or weight shift before a launch/transition (e.g., menu button subtly compressing before opening drawer).
3. **Staging**: Dim/blur background (`backdrop-filter`) so attention isolates cleanly on a modal or active chapter.
4. **Slow In & Slow Out**: Custom `cubic-bezier` deceleration curves instead of robotic `linear`.
5. **Follow Through & Overlapping Action**: Modal backdrop → container → headline → CTA settle sequentially with staggered delays (`40–90ms`).
6. **Arcs**: Floating actions, drag-to-reorder, or shared element flights travel subtle arcs rather than stiff diagonal lines.
7. **Timing**: Speed communicates weight — small icon toggles move fast; full-bleed panels carry more duration.
8. **Exaggeration** *(used sparingly)*: Only for playful/consumer delight (e.g., celebratory confirmation check), never in utility tools.
9. **Solid Drawing / Dimensionality**: Consistent light source and shadow direction across interacting layers.
10. **Appeal**: Restraint and physical honesty beat flashy bounce spam.

### Trusted Custom Easing Tokens
```css
:root {
  --ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);   /* Calm editorial settle */
  --ease-out-expo:  cubic-bezier(0.16, 1, 0.3, 1);    /* Snappy UI / Awwwards crisp */
  --ease-in-out:    cubic-bezier(0.65, 0, 0.35, 1);   /* Morphs & symmetric state shifts */
  --ease-exit:      cubic-bezier(0.4, 0, 1, 1);       /* Quick clean dismissal */
}
```

---

## 3. Physics & Springs (Motion / Framer Motion)

Springs react naturally to **interruption mid-flight** (unlike fixed-duration keyframes):
- **`stiffness`**: Tension/snap (`150` soft sheet, `300–450` snappy UI control).
- **`damping`**: Friction (`20–30` crisp settle; lower = bouncy).
- **`mass`**: Perceived weight (`0.8` light badge, `1.2–1.5` heavy drawer).
- **`visualDuration` + `bounce`**: Modern intuitive parameterization in `motion.dev` (`bounce: 0` = critically damped, no overshoot).

```tsx
import { motion, AnimatePresence, useSpring } from "motion/react";

// Shared-element layout morph (FLIP under the hood)
<motion.div layoutId="active-tab-underline" transition={{ type: "spring", stiffness: 420, damping: 32 }} />

// Stateful exit animation
<AnimatePresence>
  {open && (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 4 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    />
  )}
</AnimatePresence>
```

---

## 4. GSAP Ecosystem & Plugin Mastery

Use **GSAP** when orchestrating multi-step timelines, SVG craft, complex DOM layout morphs, or scrubbed scroll narratives.

- **Core rule**: Build the static layout cleanly in CSS first; layer GSAP on top.
- **React cleanup**: Always wrap with `useGSAP()` from `@gsap/react` (scopes selectors and auto-reverts on unmount).
- **`Flip` plugin**: Capture layout before mutation (`Flip.getState(els)`), mutate DOM/classes, run `Flip.from(state, { absolute: true, duration: 0.5, ease: "power3.out" })`. Use `data-flip-id` across different parent trees.
- **`SplitText` plugin**: Split headings into lines/words/chars for masked reveal staggers (`0.06s–0.12s`). **Always run `SplitText` before `ScrollTrigger`**, and call `.revert()` before re-splitting on resize so wrappers don't nest.
- **`Observer` plugin**: Normalizes `wheel`, `touch`, and `pointer` deltas across trackpads and mobile devices — pair with `gsap.quickTo()` for butter-smooth cursor followers or magnetic pulls.
- **`MorphSVG` & `DrawSVG`**:
  - `MorphSVG`: Match node topology or tune with `findShapeIndex()` to avoid twisting.
  - `DrawSVG`: Requires explicit `stroke`; animate `stroke-dasharray`/`stroke-dashoffset` on crisp `1px` hairlines (`vector-effect="non-scaling-stroke"`).

---

## 5. Vector Runtime Graphics: Lottie vs. Rive

| Criterion | Lottie (`dotlottie-web`) | Rive (`@rive-app/canvas`) |
| :--- | :--- | :--- |
| **Best for** | Linear brand loops, rich After Effects illustrations, onboarding scenes | Interactive UI icons, stateful mascots, form feedback, progress controls |
| **Interactivity** | Play/pause/scrub frames only (limited branching) | Built-in **State Machines** (booleans, numbers, triggers) |
| **Interruption** | Hard jumps unless manually coded | Smooth blending between states mid-animation |
| **File weight** | Larger JSON/dotLottie for complex vector paths | Ultra-compact binary runtime format |

---

## 6. Native Browser Motion APIs (Zero-Dependency)

### Web Animations API (`Element.animate`)
```js
el.animate(
  [
    { transform: "translate3d(0, 14px, 0)", opacity: 0 },
    { transform: "translate3d(0, 0, 0)", opacity: 1 },
  ],
  { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" }
);
```

### View Transitions API (SPA & MPA)
- **MPA (zero-JS cross-page navigation)**:
  ```css
  @view-transition { navigation: auto; }
  ```
- **SPA**: Wrap DOM update inside `document.startViewTransition(() => updateDOM())`.
- **Shared element morph**: Give matching source and target elements a unique `view-transition-name` (must be unique per frame!).
- **Custom transitions**: Animate `::view-transition-old(name)` / `::view-transition-new(name)` using `clip-path`, `transform`, `filter`, or `opacity`.
- **Mandatory reduced-motion guard**:
  ```css
  @media (prefers-reduced-motion: reduce) {
    ::view-transition-group(*),
    ::view-transition-old(*),
    ::view-transition-new(*) {
      animation: none !important;
    }
  }
  ```

### High-Craft Micro-Interactions
- **`clip-path` image reveal**: Unmask from `inset(100% 0 0 0)` → `inset(0% 0 0 0)` while counter-scaling the inner `<img>` from `1.08` → `1.0`.
- **Magnetic button**: Measure cursor offset via `getBoundingClientRect()`, apply gentle `translate3d(dx * 0.25, dy * 0.25, 0)` on button shell and `dx * 0.12` on inner label for layered depth; reset cleanly on `pointerleave`.
- **Variable-font kinetic hover**: Animate `font-variation-settings` (`wght`/`opsz`) subtly on pointer interaction.
- **Native entry transition (`@starting-style`)**: Animate `<dialog>` / popover entry purely in CSS with `transition-behavior: allow-discrete`.

## Sources
- Emil Kowalski — UI Animation Principles & `animations.dev`: https://emilkowal.ski/ , https://animations.dev/
- GSAP Documentation (ScrollTrigger, Flip, SplitText, Observer, MorphSVG, DrawSVG): https://gsap.com/docs/v3/
- Motion Documentation (Springs, Layout, `useScroll`, `AnimatePresence`, `animateView`): https://motion.dev/docs/
- MDN Web Animations API & View Transitions API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API , https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API
- Rive State Machines & LottieFiles dotLottie: https://rive.app/docs/ , https://lottiefiles.com/
