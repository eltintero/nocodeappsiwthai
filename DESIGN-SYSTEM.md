# nocodeappsiwthai.com — Design System & Front-End Reference

This document captures every visual decision, component, animation, and pattern used on the landing page. Use it as the source of truth when building service landing pages to maintain consistency.

---

## 1. Design Tokens (CSS Custom Properties)

### Colors

| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | `#08080c` | Main page background |
| `--bg-secondary` | `#0f0f15` | Alternating section background |
| `--bg-card` | `#14141c` | Card/component background |
| `--bg-card-hover` | `#1a1a24` | Card hover state background |
| `--border-color` | `rgba(255, 255, 255, 0.06)` | Default borders, dividers |
| `--border-hover` | `rgba(255, 255, 255, 0.12)` | Hover border state |
| `--purple` | `#705CF6` | Primary brand accent, CTAs, active states |
| `--purple-dark` | `#5a48d6` | Button hover state |
| `--purple-light` | `#C5BDFA` | Labels, highlighted text, metric values |
| `--purple-glow` | `rgba(112, 92, 246, 0.15)` | Glow/shadow effects |
| `--lime` | `#C5EF48` | Secondary accent, eyebrows, icons, results |
| `--lime-glow` | `rgba(197, 239, 72, 0.1)` | Lime glow/shadow effects |
| `--text-primary` | `#f5f5f7` | Headings, primary text |
| `--text-secondary` | `#a1a1aa` | Body copy, descriptions |
| `--text-muted` | `#71717a` | Labels, captions, meta text |

### Typography

| Token | Value | Usage |
|---|---|---|
| `--font-display` | `'Space Grotesk', sans-serif` | All headings, buttons, nav logo, stat values |
| `--font-body` | `'Inter', sans-serif` | Body text, paragraphs, descriptions |
| `--font-mono` | `'JetBrains Mono', monospace` | Labels, section eyebrows, detail tags, tool names |

Google Fonts import:
```
Space Grotesk: 400, 500, 600, 700
Inter: 400, 500, 600, 700
JetBrains Mono: 400, 500, 600, 700
```

### Font Sizes

| Element | Size | Notes |
|---|---|---|
| `h1` | `clamp(3rem, 6vw, 5rem)` | Hero heading only |
| `h2` | `clamp(2rem, 4vw, 3.25rem)` | Section headings |
| `h3` | `clamp(1.25rem, 2.5vw, 1.75rem)` | Card headings, sub-sections |
| `h4` | `1.125rem` | Small card headings |
| Body | `16px` (base) | Set on `body` |
| `.subtitle` | `1.25rem` | Section sub-headings |
| `.label` | `0.75rem` | Mono, uppercase, letter-spacing: 0.1em |
| `.hero .subtitle` | `1.375rem` | Larger subtitle in hero |
| Buttons | `1rem` (default), `1.125rem` (large) | |
| Small text | `0.8125rem` – `0.875rem` | Captions, meta, card descriptions |
| Tiny text | `0.6875rem` – `0.75rem` | Mono labels, timeline weeks, tool names |

### Spacing & Layout

| Token/Rule | Value |
|---|---|
| `--radius-sm` | `8px` |
| `--radius-md` | `12px` |
| `--radius-lg` | `16px` |
| `--radius-xl` | `24px` |
| `--transition` | `all 0.25s ease` |
| `.container` max-width | `1200px` |
| `.container` padding | `0 24px` |
| Section padding | `100px 0` (desktop), `72px 0` (mobile ≤768px) |
| Heading letter-spacing | `-0.02em` (all headings) |

---

## 2. Section Backgrounds Pattern

Sections alternate between `--bg-primary` and `--bg-secondary` to create visual separation:

| Section | Background |
|---|---|
| Hero | `--bg-primary` + gradient overlays |
| Marquee | `--lime` (solid) |
| Tools | `--bg-secondary` |
| Value/Metrics | `--bg-primary` |
| Trust Logos | `--bg-primary` with top/bottom borders |
| ROI | `--bg-secondary` |
| Speed/Timeline | `--bg-primary` with top/bottom borders |
| Testimonials | `--bg-secondary` |
| Screenshot Carousel | `--bg-primary` |
| Services | `--bg-secondary` |
| Case Studies (Videos) | `--bg-primary` |
| Process | `--bg-secondary` |
| Benefits Carousel | `--bg-primary` |
| FAQ | `--bg-secondary` |
| CTA | `--bg-primary` + purple gradient overlay |
| Footer | `--bg-primary` |

---

## 3. Component Library

### 3.1 Navigation

- Fixed top, `z-index: 100`
- Background: `rgba(8, 8, 12, 0.8)` with `backdrop-filter: blur(20px)`
- Bottom border: `--border-color`
- Logo: "LOW / CODE" — `--font-display`, 700, 1.25rem, slash colored `--purple`
- CTA button: `.btn .btn-primary .nav-cta` — smaller padding (`10px 24px`, `0.875rem`)

### 3.2 Buttons

| Variant | Background | Text | Hover |
|---|---|---|---|
| `.btn-primary` | `--purple` | White | `--purple-dark`, translateY(-2px), purple box-shadow |
| `.btn-outline` | Transparent | `--text-primary` | Border → `--purple`, text → `--purple-light` |
| `.btn-white` | White | `--bg-primary` | translateY(-2px), white box-shadow |
| `.btn-lg` | — | — | Padding: `20px 40px`, font: `1.125rem` |

All buttons: `--font-display`, 600 weight, `--radius-md`, `--transition`

### 3.3 Section Label (Eyebrow)

```css
.label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--purple-light);
  margin-bottom: 16px;
}
```

Used at the top of every section as a category tag (e.g., "Why AI Development", "Case Studies", "Benefits").

### 3.4 Cards

**Standard card pattern:**
```css
background: var(--bg-card);
border: 1px solid var(--border-color);
border-radius: var(--radius-lg); /* 16px */
padding: 40px;
transition: var(--transition);
```

**Hover states (choose one per card type):**
- **Border glow**: `border-color: var(--purple); box-shadow: 0 8px 32px var(--purple-glow);`
- **Scale**: `transform: scale(1.03)` or `scale(1.06)`
- **Lift**: `transform: translateY(-2px)` or `translateY(-4px)`

### 3.5 Metric Cards

- Padding: `28px`, centered text
- Value: `--font-display`, `2.5rem`, 700, `--purple-light`
- Label: `0.8125rem`, `--text-muted`
- Hover: `scale(1.06)` + purple border glow

### 3.6 Service Cards

- Numbered (`01`, `02`, etc.) in `--font-mono`, `0.75rem`, `--purple-light`
- 2-column grid on desktop, 1-column on mobile
- Hover: border → `--purple`, bg → `--bg-card-hover`

### 3.7 Process Cards

- Large background number: `--font-display`, `4rem`, 700, `rgba(112, 92, 246, 0.1)`, absolute positioned top-right
- Deliverable footer: `--font-mono`, `0.75rem`, `--purple-light`, with border-top separator
- **Sequential glow animation**: lime green border (`rgba(197, 239, 72, 0.5)`) + subtle glow shadow, loops 1→2→3 every 2 seconds while section is in view
- Number turns lime during glow: `rgba(197, 239, 72, 0.2)`

### 3.8 Trust Logos

- No card backgrounds — logos float directly on section background
- Flex layout, centered, wrapping: `gap: 48px 56px`
- Logo images: `height: 48px`, `filter: brightness(0) invert(1)` (makes all logos white)
- Default opacity: `0.4`, hover: `1`

### 3.9 Video Cards (Case Studies)

- Click-to-play pattern: YouTube thumbnail + red play button SVG overlay
- On click: replaces thumbnail with iframe embed (`youtube-nocookie.com`, autoplay)
- 3-column grid, 16:9 aspect ratio (`padding-bottom: 56.25%`)
- Card: `--radius-lg`, `--border-color`, hover lift `-4px`

---

## 4. Layout Patterns

### Two-column split
```css
display: grid;
grid-template-columns: 1fr 1fr;
gap: 80px;
align-items: center;
```
Breakpoint ≤868px: single column, gap: 48px.

Used in: Value/Metrics, Speed/Timeline, Testimonials.

### Three-column grid
```css
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 24px;
margin-top: 56px;
```
Breakpoint ≤768px or ≤968px: single column.

Used in: Case Studies, Process.

### ROI alternating rows
- 2-column grid per row, `direction: rtl` on even rows to flip layout
- Big number side: `clamp(10rem, 22vw, 18rem)` font-size
- Alternating colors: purple-light → lime → purple-light
- Alternating background gradients

---

## 5. Animations & Interactions

### 5.1 Hero — Cursor-following gradient
- CSS: `--mx` and `--my` custom properties on `.hero`, `::before` pseudo-element follows them
- JS: `mousemove` listener sets `--mx`/`--my` as percentage of hero bounds
- Gradient: `radial-gradient(circle, rgba(112, 92, 246, 0.25) 0%, transparent 70%)`, 600x600px
- Transition: `left 0.3s ease-out, top 0.3s ease-out`
- Resets to `50% 50%` on `mouseleave`

### 5.2 Hero — Water ripple text
- Each character wrapped in `<span class="ripple-char">`
- On `mousemove`: characters within 220px radius of cursor get `translateY` + `scale` based on distance
- Wave function: `Math.sin(t * Math.PI)` where `t = 1 - dist/radius`
- Max displacement: `-28px` up, scale: `1.1x`
- Transition: `transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)`
- Accent line (lime): `.accent-char { color: var(--lime) }`

### 5.3 Marquee
- Infinite horizontal scroll: `animation: marquee 30s linear infinite`
- Duplicated content for seamless loop
- Background: solid `--lime`, text: `--bg-primary` (dark on lime)
- Separators: `///` in `--purple`, `--font-mono`

### 5.4 Tool logos — Random spin
- 3D Y-axis rotation: `@keyframes tool-spin { 0% { rotateY(0deg) } 100% { rotateY(360deg) } }` — 0.6s duration
- Initial: staggered spin on all icons (200ms intervals)
- Ongoing: random icon spins every 1.8 seconds
- Default opacity: `0.5`, hover: `1`

### 5.5 Metric cards — Zoom on hover
- `transform: scale(1.06)` + purple border + `box-shadow: 0 8px 32px var(--purple-glow)`

### 5.6 ROI — Counter animation on scroll
- `IntersectionObserver` with `threshold: 0.5`
- Counts from 0 to target value over 1600ms
- Easing: cubic ease-out `(1 - Math.pow(1 - progress, 3))`
- Handles prefixes (`$`), suffixes (`%`, `K+`, `+`)
- Starts invisible (`opacity: 0`), fades in with `.visible` class

### 5.7 Speed cards — Zoom on hover
- `transform: scale(1.03)` + `border-color: var(--purple)` + `box-shadow: 0 8px 32px var(--purple-glow)`

### 5.8 Timeline — Heartbeat animation
- Triggered by `IntersectionObserver` (threshold: 0.15) on scroll
- Each node activates sequentially every 600ms
- Dot animation: `@keyframes heartbeat-dot` — scale 1 → 1.6 → 0.9 → 1 over 0.6s
- Active dot: purple fill + `box-shadow: 0 0 0 6px rgba(112, 92, 246, 0.2)`
- Last dot: lime green instead of purple
- Track fill: gradient line (`--purple` → `--lime`) grows from top to bottom tracking active dot position
- Text transitions: muted → visible on activation

### 5.9 Testimonials — 3D circular carousel
- **Left side**: 3D image carousel with CSS `preserve-3d` and perspective (1200px)
- Active slide: `translate(-50%, -50%) rotateY(0deg) scale(1)`, full opacity
- Prev/next: peek ~15% from behind active, `rotateY(±15deg) scale(0.85)`, opacity 0.35
- Far slides: hidden (opacity 0)
- Slide size: `320x400px` (portrait)
- Active border: `--purple` + `box-shadow: 0 24px 80px rgba(112, 92, 246, 0.3)`
- Transition: `0.7s cubic-bezier(0.23, 1, 0.32, 1)`
- Container has `overflow: hidden` to clip slides

- **Right side**: Name (`1.75rem`, 700) → Role (`1rem`, muted) → Quote (word-by-word animation) → Result (lime mono label) → Nav arrows
- Quote words: each wrapped in `<span class="word">`, staggered `opacity 0→1` + `translateY(8px→0)` at 40ms intervals
- Nav buttons: `48px` circle, `--purple` background, white arrows, `scale(1.1)` on hover
- Dots: 8px circles, `--purple` when active with glow
- Auto-rotation: every 5 seconds, pauses on interaction

### 5.10 Screenshot carousel
- Infinite horizontal scroll: `animation: scroll-carousel 40s linear infinite`
- Pauses on hover
- Cards: `360px` wide, `240px` image height, `--radius-lg`
- Click opens modal (full-screen overlay, `rgba(0,0,0,0.9)`)
- Modal: scale 0.9→1 entrance, close on Escape/click-outside/X button

### 5.11 Process cards — Sequential glow loop
- `IntersectionObserver` triggers when section is 30% visible
- Cards glow one at a time in order: 1→2→3→1→... every 2 seconds
- Glow: `border-color: rgba(197, 239, 72, 0.5)`, `box-shadow: 0 0 20px rgba(197, 239, 72, 0.1), inset 0 0 20px rgba(197, 239, 72, 0.03)`
- Number overlay turns lime during glow
- Stops when section leaves viewport, restarts on re-entry

### 5.12 Benefits — 3D cylindrical carousel
- 8 cards arranged in a cylinder using `rotateY` + `translateZ`
- Card size: `300x340px`
- Radius: calculated from card width + 40px extra spacing
- Perspective: `1200px`
- Drag to rotate: tracks `mousemove`/`touchmove`, multiplier `0.3`
- Snaps to nearest face on release: `0.5s cubic-bezier(0.23, 1, 0.32, 1)`
- Auto-rotation: every 3 seconds, pauses on hover
- Fade edges: 140px gradient overlays (left/right) from `--bg-primary` → transparent

### 5.13 Benefits — SVG line-drawing animation
- Uses `stroke-dasharray: 500` / `stroke-dashoffset: 500` (hidden) → `stroke-dashoffset: 0` (drawn)
- Triggered when card rotates to front (`.drawing` class)
- Duration: `2.8s` per element with `cubic-bezier(0.25, 0.1, 0.25, 1)` easing
- Staggered delays: 0s, 0.3s, 0.6s, 0.9s, 1.1s, 1.3s, 1.5s for child elements
- Fills the full 3-second center time before card rotates away
- Animation resets on each rotation via class removal + reflow

### 5.14 FAQ accordion
- Click toggles `.active` class
- Answer: `max-height: 0` → `max-height: 300px` with `0.3s ease`
- Plus icon rotates 45° to become X when active
- Only one open at a time

---

## 6. Responsive Breakpoints

| Breakpoint | Usage |
|---|---|
| `≤968px` | Benefits grid 4→2 cols, cases grid 3→1 col |
| `≤868px` | Two-column splits → single column (Value, Speed, Testimonials) |
| `≤768px` | Section padding reduces, tools grid 8→4 cols, ROI to single col, carousel cards shrink |
| `≤600px` | Hero CTA stacks vertically, hero stats wrap |
| `≤480px` | Tools grid 4→3 cols, metric cards stack, CTA buttons stack |

---

## 7. Easing Curves Used

| Curve | Usage |
|---|---|
| `cubic-bezier(0.23, 1, 0.32, 1)` | Primary spring-like ease — ripple chars, carousel snapping, tool spins, heartbeat timeline |
| `cubic-bezier(0.25, 0.1, 0.25, 1)` | SVG draw animation (slower, more even) |
| `cubic-bezier(0.4, 0, 0.2, 1)` | Material-style ease-in-out |
| `ease` | Default for simple transitions |
| `ease-out` | Hero gradient follow, simple fade-ins |
| `linear` | Marquee, screenshot carousel (constant speed) |

---

## 8. Schema Markup

Three JSON-LD blocks:
1. **Organization** — name, URL, logo, social links
2. **Service** — AI Software Development, provider, area served
3. **FAQPage** — 5 key Q&A pairs for search features

---

## 9. File Structure

```
nocodeappsiwthai/
├── index.html              # Single-file landing page (HTML + CSS + JS inline)
├── DESIGN-SYSTEM.md        # This file
├── logos/                   # Brand/tool SVGs
│   ├── cursor.svg          # Simple Icons CDN (white, 24x24 viewBox)
│   ├── claude.svg
│   ├── cocacola.svg
│   ├── americanexpress.svg
│   ├── dataiku.svg
│   ├── make.svg
│   ├── n8n.svg
│   ├── supabase.svg
│   ├── vercel.svg
│   ├── zapier.svg
│   ├── openai.svg          # Hand-created (full icon path)
│   ├── lovable.svg         # Hand-created (heart icon)
│   ├── medtronic.png       # Downloaded from 1000marcas.net
│   ├── margaritaville.svg  # Downloaded from margaritaville.com
│   └── sothebys.svg        # Hand-created (text, viewBox 0 0 108 24)
├── screenshots/            # App screenshots for carousel
│   ├── ai-video-recorder.png
│   ├── ai-video-recorder-1.png
│   ├── employee-feedback.png
│   ├── financlal-dashboard.png
│   ├── research-bot.png
│   ├── research-bot-1.png
│   └── research-bot-2.png
└── testimonial-photos/     # Client headshots
    ├── Rob Miller - Founder.png
    ├── Camilo Parra - CEO.png
    ├── Jordan Katon - Director.jpg
    ├── Nick Stonestreet - President.jpg
    ├── Byron Hughey- Director.png
    └── Matt Heffe.jpg
```

---

## 10. Copy & Tone Guidelines

- **Customer-centric**: Always "You get X" not "We do X"
- **Hero pattern**: Eyebrow (mono, lime, uppercase) → H1 (2 lines, second in accent color) → Subtitle → CTA pair → Stats row
- **Section pattern**: Label eyebrow → H2 → optional subtitle → content
- **Positioning**: "Not a freelancer. Not a vibe coder. A product team." — professional agency, not solo/indie
- **CTA text**: "Start your project" (primary), "What we build" / "Learn more about us" (secondary)
- **CTA destination**: `https://lowcode.agency/contact`

---

## 11. Key Visual Patterns to Reuse

1. **Alternating bg-primary / bg-secondary sections** with border separators
2. **Mono uppercase labels** as section eyebrows in `--purple-light`
3. **Cards with subtle borders** that glow purple on hover
4. **Big numbers** with alternating purple-light / lime colors
5. **Gradient overlays**: purple radial gradients as section backgrounds
6. **Edge fades**: gradient overlays to blend carousels into backgrounds
7. **Filter white logos**: `filter: brightness(0) invert(1)` for any non-white logo
8. **IntersectionObserver** for all scroll-triggered animations
9. **3D perspective transforms** for carousels and interactive elements
10. **Staggered animations** — elements activate sequentially, not all at once
