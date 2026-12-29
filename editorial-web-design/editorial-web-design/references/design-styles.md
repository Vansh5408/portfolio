# Design Styles, Visual Art Movements & Layout Systems

Choose **one primary style** (optionally one restrained secondary accent) per project. Mixing three aesthetics produces visual noise.

---

## 1. Layout Systems

### Bento Grid (True Hierarchy vs. Card Slop)
- **What separates real Bento from slop**: Equal-sized 3×2 boxes = card slop. True Bento binds cells to a shared baseline grid where **cell area equals content priority** (Apple, Linear, Vercel).
- **Grid math**: Use a **4-column desktop grid** (`grid-auto-rows: 160px–200px`) with explicit row tracks:
  - Hero feature: `span 2 / span 2` (limit to **one** focal anchor per section).
  - Secondary feature: `span 2 / span 1`.
  - Supporting detail/metric: `span 1 / span 1`.
- **Unity rules**: Share **one** `gap` token (`16px–24px`) and **one** `border-radius` token (`20px–24px`) across every cell. Balance heavy dark/image cells diagonally.
- **Anti-monotony rule**: Mix content types — live UI slice, giant single metric, concise copy, quiet product texture. Never repeat `[icon square + bold title + 2-line paragraph]` in every cell.
- **Mobile collapse (`< 768px`)**: Dissolve all spans into a single-column stack ordered by priority (hero cell first).
- **Skip Bento when**: You have 3 items of equal weight (use vertical-rule columns or a hairline ledger instead).

### Glassmorphism & Apple Liquid Glass
- **Core HIG rule** (`developer.apple.com`): Glass belongs **strictly on the floating navigation/control layer** (tab bars, toolbars, sidebars, floating sheets) — never on underlying content layers or stacked glass-on-glass.
- **Material stack**: Semi-transparent tint + `backdrop-filter: blur(24px) saturate(180%)` + directional specular rim border (brighter top/left edge, fainter bottom/right) + subtle inset top highlight.
- **Refraction trick (Chromium progressive enhancement)**: Pair `blur()` with an SVG `<feTurbulence>` + `<feDisplacementMap>` filter via `backdrop-filter: blur(20px) url(#glass-refraction)`. Always provide a clean opaque/high-opacity fallback.
- **Accessibility (non-negotiable)**:
  - Keep WCAG 2.2 text contrast ≥ `4.5:1` by raising tint opacity (`≥ 0.50` for dark text on light glass) or using an inner backing plane. Never place thin white text on low-opacity glass over arbitrary imagery.
  - Honor `@media (prefers-reduced-transparency: reduce)` by swapping to a solid background and `backdrop-filter: none`.
  - Limit simultaneous `backdrop-filter` layers to preserve frame rate on mobile GPUs.

### Editorial / Broadsheet
- **Traits**: Warm paper ground (`#FAF9F6`), display serif + clean sans, hairline rules (`border-top: 1px solid`), `58–68ch` reading measure, marginalia columns, generous vertical whitespace, zero box-shadow cards.
- **Best for**: Essays, consumer trust brands, legal/docs hubs, magazines, culture & hospitality.

---

## 2. Historical & Modern Visual Art Styles

| Style | Core Philosophy | Visual & CSS Signature | Typography | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **Swiss (International Typographic)** | Objective clarity, zero ornament | Strict mathematical grid, asymmetry, stark contrast, candid photography | Clean grotesk (`Helvetica`, `Inter`, `Neue Haas`, `Geist`) | Architecture, design systems, corporate, editorial |
| **Bauhaus** | Form follows function, geometric honesty | Primary colors (red, blue, yellow) + black/white, circles/squares/triangles, modular blocks | Geometric sans (`Futura`, `Jost`, `Space Grotesk`) | Design schools, creative tech, cultural exhibits |
| **Art Deco** | Opulent symmetry, machine-age glamour | Chevrons, sunbursts, stepped borders, dark jewel tones + muted brass/gold | Elongated high-contrast display (`Cinzel`, `Poiret One`, `Bodoni Moda`) | Hospitality, luxury goods, fine dining, events |
| **Brutalism** | Raw honesty, anti-design | Unstyled HTML cues, exposed grids, sharp `0px` corners, stark contrast, raw photography | System / monospace (`Courier`, `IBM Plex Mono`, bold grotesk) | Avant-garde fashion, art collectives, experimental statements |
| **Neo-Brutalism** | Bold playfulness + real usability | Thick `2–3px` `#000` borders, hard unblurred offset shadows (`4px 4px 0 #000`), punchy saturated hues | Chunky display grotesk (`Syne`, `Archivo Black`, `Space Grotesk`) | Modern SaaS, creator tools (Gumroad-style), indie fintech |
| **Japanese *Ma* (間)** | Negative space as active meaning | Extreme breathing room, quiet poise, minimal ink, balanced pauses between sections | Refined light sans or delicate serif | Craft, ceramics, luxury tech, calm lifestyle |
| **Wabi-Sabi** | Beauty in imperfection & impermanence | Earth tones (clay, moss, linen), organic subtle grain, gentle asymmetry, matte textures | Soft old-style serif (`Fraunces`, `Cormorant`, `Newsreader`) | Wellness, artisanal e-commerce, slow living, interiors |
| **Maximalism** | Abundance, expressive collage | Layered overlapping media, saturated clashing palettes, zero empty corners, kinetic energy | Mixed oversized display, italic, condensed, script | Music festivals, entertainment, youth fashion |
| **Y2K / Cyber-Pop** | Late-90s/00s digital optimism | Liquid chrome, translucent glossy plastic, pixel accents, acid lime/silver/ice blue | Wide/pixel/futuristic display (`Chakra Petch`, `VT323`, extended sans) | Streetwear, music releases, experimental portfolios |
| **Risograph / Analog Print** | Tactile indie print imperfection | Halftone dot textures, limited soy-ink spot colors (orange/teal/pink), subtle misregistration, paper grain | Humanist sans, bold grotesque, typewriter mono | Zines, indie communities, illustrators, publications |
| **Quiet Luxury** | Understated prestige & restraint | Warm stone/ivory/espresso neutrals, huge whitespace, whisper-thin rules, refined pacing | High-contrast serif (`Didot`, `Bodoni Moda`, `Cormorant`) + light sans | Fashion houses, boutiques, advisory, real estate |
| **Biophilic / Organic** | Human connection to nature | Moss/sage/bark/terracotta tones, organic blob radii, natural-light foliage photography | Humanist sans + warm serif | Climate tech, wellness, outdoor, food brands |
| **Technical Blueprint** | Precision engineering aesthetic | Navy/graphite canvas, faint `1px` grid (`20px`), crosshairs, CAD ticks, dashed guides | Monospace (`JetBrains Mono`, `IBM Plex Mono`) | Developer tools, hardware, infrastructure, architecture |
| **Collage / Zine** | Cut-and-paste DIY energy | Paper cutout edges, halftone stickers, rotated accents (`-2deg` to `3deg`), Xerox grain | Typewriter, bold stencil, condensed sans | Independent press, creative portfolios, culture hubs |
| **Frutiger Aero** | Late-2000s glossy optimism | Sky-blue/grass-green daylight gradients, specular glass orbs, translucent panels | Rounded humanist sans (`Segoe UI`-inspired, `Nunito`, `Plus Jakarta`) | Retro/nostalgia web projects, playful consumer apps |
| **Skeuomorphism** | Tactile real-world material cues | Subtle brushed metal, stitched seams, realistic top-lit bevels, physical dial feedback | Clean utility sans or engraved label type | Audio plugins, instruments, tactile specialty apps |
| **Neumorphism (Soft UI)** | Extruded monochrome surface | Dual opposing shadows matching base (`+9px` dark / `-9px` light). **Caution**: fails WCAG contrast easily — always add crisp focus/border states | Clean neutral sans | Strictly decorative widgets, sliders (avoid full-page UI) |
| **Claymorphism** | Playful inflated 3D soft forms | Large radii (`24–32px`), pastel hues, inner top highlight + inner bottom shade + soft drop shadow | Rounded geometric sans (`Fredoka`, `Plus Jakarta Sans`) | Kids/education, playful onboarding, light 3D illustrations |

---

## 3. Token Architecture (Theme Scoping)

Encapsulate style decisions into semantic CSS custom properties (`--surface`, `--ink`, `--rule`, `--accent`, `--radius`, `--shadow-style`, `--font-display`, `--font-body`) so switching or tuning an aesthetic requires editing one `:root` block rather than hunting through components.

```css
/* Example: Soft Tactile vs. Technical Blueprint vs. Zine Sticker */
:root {
  --neumorph-out: 9px 9px 16px #a3b1c6, -9px -9px 16px #ffffff;
  --neumorph-in: inset 6px 6px 12px #a3b1c6, inset -6px -6px 12px #ffffff;
  --clay-shadow: 0 20px 40px -10px rgba(163, 177, 198, 0.5),
                 inset 0 -8px 12px rgba(0, 0, 0, 0.1),
                 inset 0 8px 12px rgba(255, 255, 255, 0.8);
  --brutal-shadow: 4px 4px 0 #141414;
  --blueprint-grid:
    linear-gradient(rgba(100, 255, 218, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(100, 255, 218, 0.08) 1px, transparent 1px);
}
```

## Sources
- Apple Human Interface Guidelines — Materials / Liquid Glass: https://developer.apple.com/design/human-interface-guidelines/
- CSS `backdrop-filter` & `prefers-reduced-transparency`: https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter
- Bento Grid layout & hierarchy studies (Apple / Linear / Vercel patterns): https://www.setproduct.com/ , https://www.saasframe.io/
- Historical & contemporary style references (Swiss, Bauhaus, Art Deco, Brutalism, Ma, Wabi-Sabi, Y2K, Risograph, Neumorphism, Claymorphism): https://neumorphism.io/ , https://designreviewed.com/
