# Cinematic Website Design, Film Grammar & WebGL Shaders

Treat the viewport as a **camera frame** and the visit as a **short film** — with intentional lighting, framing, pacing, texture, and optical restraint.

---

## 1. Film Grammar Translated to the Web

### Aspect Ratios & Framing
- **`2.39:1` (Anamorphic widescreen)**: Signals theatrical prestige. Use letterboxed hero bands or full-width visual chapters to shift visitors out of "scanning mode" into "watching mode."
- **`16:9` / `16:10`**: Balanced narrative documentary chapters & product films.
- **`4:3` / `3:4`**: Intimate editorial portraits and candid human scenes (magazine warmth, Kinfolk/Monzo feel).
- **Explicit CSS framing**: Always declare `aspect-ratio` + `object-fit: cover` so framing stays intentional and CLS stays `0`.

### Shot List Rhythm (Vary Distance Per Section!)
Avoid repeating the exact same framing height every band:
1. **Establishing Wide Shot (Hero)**: Expansive scene or oversized typography across the full viewport.
2. **Medium Shot (Story Split)**: Context + human/product relationship (`5fr / 7fr` asymmetric split).
3. **Close-Up / Macro (Detail Chapter)**: Tight crop on texture, material, or real UI interaction with quiet caption.
4. **Pause / Black-Frame Breath**: Deep matte anchor band (`#0B3D2E` / `#141210`) with a single italic statement or pull-quote before the closing act.

### Lighting & Atmosphere
- **Chiaroscuro / tonal contrast**: Avoid flat, evenly lit UI across the whole page. Alternate warm paper / matte dark / deep anchor bands to create cinematic pacing.
- **Cursor-following ambient spotlight** *(optional on dark cinematic sites)*: Update CSS custom properties `--mx` / `--my` with `pointermove` (throttled via `requestAnimationFrame`) driving a subtle low-opacity radial highlight (`rgba(255,255,255,0.05)`) — never a garish neon torch.
- **Analog film grain overlay**: Breaks sterile digital perfection. Keep opacity whisper-light (`0.025–0.05`) using a tiny SVG `<feTurbulence>` noise tile or procedural GLSL shader pass.

### Pacing & Sound
- **The Edit**: Slow the visual density around emotional peaks; give high-impact quotes/visuals vast margins.
- **Sound UX**: Always **muted by default** with a crisp, accessible opt-in toggle (`Sound off / on`). Never autoplay unmuted audio.

---

## 2. Preloaders & Curtain Reveals

Use preloaders **only** when heavy real assets (WebGL scenes, 3D models, image sequences) actually need time to decode. Never add a fake 3-second spinner to a lightweight HTML page — it hurts LCP and frustrates visitors.

### Fast Curtain Reveal Pattern
- Track real asset readiness (first frame + critical fonts via `document.fonts.ready`).
- Cap maximum wait / fail open so a slow asset never traps users behind a black screen.
- Part the curtain using compositor-only `clip-path` (`inset(0% 0% 0% 0%)` → `inset(0% 0% 100% 0%)`) or dual panel `translateY(-100%)` with `cubic-bezier(0.76, 0, 0.24, 1)`, overlapped with a subtle `scale(1.06) → 1.0` settle on the hero image behind it.

---

## 3. WebGL Engines: Three.js vs. OGL

| Engine | Bundle Weight | Best Use Case |
| :--- | :--- | :--- |
| **Three.js** | Heavyweight | Full 3D scenes, GLTF models, PBR lighting, `EffectComposer` post-processing passes |
| **OGL** (`oframe/ogl`) | Ultra-lean | 2D full-screen shaders, image sequence texture swaps, displacement hovers, subtle grain/vignette without Three.js overhead |

### Production WebGL Guardrails
- Cap pixel ratio: `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`.
- Disable expensive `antialias` when rendering full-screen post-processed image planes.
- Pause the `requestAnimationFrame` loop when the canvas is off-screen (`IntersectionObserver`) or tab is hidden (`visibilitychange`).
- Dispose geometries, textures, and renderers on unmount to prevent GPU memory leaks.
- **Always provide a crisp static CSS/image fallback** if WebGL context creation fails, on low-power devices, or when `prefers-reduced-motion: reduce` is enabled.

---

## 4. Essential GLSL Fragment Shader Techniques

### A. Procedural Moving Film Grain + Subtle Vignette
```glsl
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uGrain; // Keep subtle: 0.03–0.08
varying vec2 vUv;

float hash(vec2 co) {
  return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec4 tex = texture2D(tDiffuse, vUv);
  float grain = (hash(vUv * (uTime + 1.0)) - 0.5) * uGrain;
  vec3 col = tex.rgb + grain;

  // Soft edge vignette
  vec2 uv = vUv * (1.0 - vUv.yx);
  float vig = pow(clamp(uv.x * uv.y * 15.0, 0.0, 1.0), 0.22);
  col *= mix(0.86, 1.0, vig);

  gl_FragColor = vec4(col, tex.a);
}
```

### B. Velocity-Driven RGB Chromatic Aberration (Keep Restrained!)
Shift R and B channels minimally (`0.001–0.006`) only during rapid scroll bursts or hover peaks, lerping cleanly back to `0.0`:
```glsl
uniform float uShift; // e.g. clamped scroll velocity * 0.0008
vec2 offset = vec2(uShift, 0.0);
float r = texture2D(tDiffuse, vUv + offset).r;
float g = texture2D(tDiffuse, vUv).g;
float b = texture2D(tDiffuse, vUv - offset).b;
gl_FragColor = vec4(r, g, b, 1.0);
```

### C. Displacement Hover / Liquid Transition
Sample a grayscale noise/displacement texture to subtly warp `vUv` during hover (`uHover` lerped `0 → 1`):
```glsl
uniform sampler2D tImage;
uniform sampler2D tDisp;
uniform float uHover;
varying vec2 vUv;

void main() {
  vec4 disp = texture2D(tDisp, vUv);
  vec2 warpedUv = vUv + (disp.rg - 0.5) * uHover * 0.04;
  gl_FragColor = texture2D(tImage, warpedUv);
}
```

### D. Subtle Pure-CSS Film Grain (No WebGL Needed)
```css
.grain-layer::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 999;
  opacity: 0.032;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

## Sources
- Three.js Docs & `EffectComposer` Post-Processing: https://threejs.org/docs/
- OGL (Lightweight WebGL Library): https://github.com/oframe/ogl
- Film grammar, aspect ratio framing, GLSL displacement & chromatic aberration patterns: https://gsap.com/community/ , https://thebookofshaders.com/
