# Secret Level — Inspired Landing Page

A cinematic AI studio landing page built with **Next.js 14**, **GSAP + ScrollTrigger**, and **Framer Motion**, inspired by [secretlevel.co](https://www.secretlevel.co/).

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS + CSS custom properties |
| Scroll Animation | **GSAP 3 + ScrollTrigger** |
| Component Animation | **Framer Motion 11** |
| Fonts | DM Sans + DM Serif Display (next/font) |
| Images | Mux CDN thumbnails (real secretlevel.co assets) |

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Key Animation Details

### 1. Horizontal Pinned Reel Scroll (GSAP)
`components/ui/ReelSection.tsx`

This is the **core Secret Level mechanic**:
- Container is pinned for `N × 100vh` via `ScrollTrigger`
- A horizontal flex track translates `xPercent` as you scroll
- Each panel **snaps** into place (`snapTo: 1/(n-1)`)
- Background images have **counter-parallax** (`xPercent` in opposite direction)
- Text elements reveal with `y: 60 → 0` + `opacity` as each panel enters
- Eyebrow text uses `clipPath: inset(0 100% 0 0)` → `inset(0 0% 0 0)` reveal
- Progress dots on the right track the active panel

```tsx
// Core scroll mechanic
gsap.to(trackRef.current, {
  xPercent: -(100 / panels.length) * (panels.length - 1),
  ease: 'none',
  scrollTrigger: {
    trigger: containerRef.current,
    pin: true,
    scrub: 1,
    snap: {
      snapTo: 1 / (panels.length - 1),
      duration: { min: 0.4, max: 0.8 },
      ease: 'power3.inOut',
    },
  },
})
```

### 2. Hero Entrance (GSAP Timeline)
`components/ui/HeroSection.tsx`

- Background image scales from `1.08 → 1`
- Title lines clip from `translateY(110%)` → 0 (overflow hidden parent)
- Staggered: eyebrow → title line 1 → title line 2 → subtitle → actions → scroll indicator
- Scroll line indicator loops with `repeat: -1`

### 3. Scroll Reveals (GSAP ScrollTrigger)
`PhilosophySection`, `CapabilitiesSection`

- Section divider lines draw left-to-right (`scaleX: 0 → 1`)
- Text blocks stagger `y: 40 → 0` + opacity
- Stat counters animate from 0 on `once: true` scroll trigger

### 4. Page/Component Transitions (Framer Motion)
`CtaSection`, `Footer`, `Navbar`

- `useInView` from Framer Motion triggers `variants` animations
- Nav entrance uses `motion` with `delay: 1.6` (after hero)
- CTA section uses `staggerChildren` container variant

### 5. Custom Cursor
`components/ui/Cursor.tsx`

- Dot follows mouse exactly (no lag)
- Ring uses `lerp(a, b, 0.1)` for smooth trailing
- Both use `requestAnimationFrame` — no CSS transitions for position
- `cursor-hover` body class scales both on interactive elements
- `cursor-video` class expands ring on project panels

---

## Motion Philosophy (from secretlevel.co research)

> Cinematic restraint. No bouncy transitions. No playful physics.  
> Easing is always `ease-out` or custom cubic-bezier.  
> Things decelerate into place — they don't spring.  
> Durations: 600–900ms. The motion language communicates: **controlled, confident, cinematic**.

Motion tokens defined in `styles/globals.css`:
```css
--ease-cinematic: cubic-bezier(0.22, 1, 0.36, 1);
--ease-in-sharp:  cubic-bezier(0.55, 0, 1, 0.45);
--duration-slow:  700ms;
--duration-scene: 900ms;
```

---

## File Structure

```
secretlevel-nextjs/
├── app/
│   ├── layout.tsx          # Root layout (fonts, cursor, grain, nav)
│   └── page.tsx            # Home page (assembles all sections)
├── components/
│   ├── ui/
│   │   ├── Cursor.tsx          # Custom lerp cursor
│   │   ├── FilmGrain.tsx       # Fixed grain overlay
│   │   ├── HeroSection.tsx     # GSAP entrance timeline
│   │   ├── ReelSection.tsx     # GSAP horizontal pinned scroll ← CORE
│   │   ├── MarqueeBand.tsx     # CSS marquee ticker
│   │   ├── PhilosophySection.tsx  # GSAP scroll reveals + counters
│   │   ├── CapabilitiesSection.tsx # GSAP stagger grid
│   │   └── CtaSection.tsx      # Framer Motion entrance
│   └── layout/
│       ├── Navbar.tsx       # Transparent → frosted scroll nav
│       └── Footer.tsx       # Framer Motion entrance
├── lib/
│   ├── data.ts              # Projects data (real Mux thumbnail URLs)
│   └── types.ts             # TypeScript types
├── styles/
│   └── globals.css          # Tailwind + film grain + cursor + tokens
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## Swapping in Real Video

Replace the `<Image>` components in `HeroSection` and `ReelSection` with `@mux/mux-player-react`:

```tsx
import MuxPlayer from '@mux/mux-player-react'

<MuxPlayer
  playbackId="YOUR_MUX_PLAYBACK_ID"
  autoPlay="muted"
  loop
  muted
  playsInline
  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
/>
```

---

## Deploy

```bash
# Vercel (recommended)
npx vercel

# Or push to GitHub and connect Vercel via dashboard
```
