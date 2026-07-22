# C. Saravanan — Interactive 3D Portfolio

A modern, immersive 3D portfolio experience rebuilt from a static HTML résumé.
Built with **React + Vite + React Three Fiber + Framer Motion**. Every piece of
résumé content is preserved; the presentation is reimagined as a living,
scroll-driven WebGL experience that stays fast, responsive, and accessible.

> **Live sections:** Home · About · Skills · Experience · Projects · Education · Contact

---

## Quick start

```bash
npm install       # install dependencies
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # production build → dist/
npm run preview   # preview the production build
```

Node 18+ recommended.

---

## 1. Analysis of the original résumé

The source file (`Saravanan_Resume.html`) was a **~600 KB self-unpacking
bundle**: the real markup, fonts, and assets were base64-encoded inside a
JavaScript "bundler" that reconstructs the page at runtime.

| Aspect | Original | Assessment |
| --- | --- | --- |
| **Structure** | Single flat document, no semantic landmarks | Hard to navigate / not screen-reader friendly |
| **Content** | Complete and well-written (summary, skills, 2 roles, projects, education) | Strong — preserved verbatim |
| **Styling** | Dark navy (`#1c2431`) + blue accent (`#2f5fd0`), IBM Plex Mono | Clean but static; no hierarchy beyond type size |
| **UX** | Passive, scroll-only, requires a JS unpacking step just to display | No interaction, no motion, no wayfinding |
| **Accessibility** | "Requires JavaScript to display" with no meaningful fallback | Poor |
| **Performance** | 600 KB of inlined base64 parsed on every load | Heavy for a text résumé |

**Takeaways carried into the redesign:** keep the excellent written content and
the navy/blue identity, but add semantic structure, visual hierarchy, motion,
wayfinding, and a genuine no-JS/reduced-motion fallback.

---

## 2. Recommended technology stack (and why)

| Technology | Role | Why it's the right choice |
| --- | --- | --- |
| **Vite** | Build tool / dev server | Instant HMR, native ESM, first-class code-splitting — keeps the heavy 3D stack out of the initial bundle. |
| **React 18** | UI framework | Component model maps cleanly to résumé sections; huge ecosystem; concurrent rendering. |
| **Three.js** | WebGL engine | The industry standard for 3D on the web; mature, performant, well-documented. |
| **React Three Fiber (R3F)** | React renderer for Three.js | Lets the 3D scene be *declarative React components* instead of imperative Three.js — reusable, testable, and co-located with the UI. |
| **@react-three/drei** | R3F helpers | Battle-tested abstractions (`Float`, `Points`, `MeshDistortMaterial`, `AdaptiveDpr`) so we build features, not plumbing. |
| **@react-three/postprocessing** | Post FX | GPU **bloom + vignette** give the scene its premium glow without hand-rolling shaders. |
| **Framer Motion** | UI animation | Declarative, spring-based entrance/scroll animations with **built-in reduced-motion support**. |
| **Zustand** | State | A 1 KB store shared between the DOM UI and the WebGL scene (active section, scroll progress, pointer) with zero boilerplate and no context re-render storms. |

**Why a hybrid (WebGL background + DOM content) instead of an all-3D scene?**
Rendering résumé text as WebGL geometry would sacrifice accessibility, SEO,
selection, and performance. Instead the **3D lives as an immersive backdrop**
that reacts to scroll and cursor, while all content stays as **real, semantic,
selectable, screen-reader-friendly DOM**. The interactive skills globe uses
**CSS 3D transforms** (not a second WebGL context) so every skill label remains
real text — the best of both worlds.

---

## 3. Architecture & folder structure

```
src/
├── main.jsx                 # App bootstrap + global styles
├── App.jsx                  # Shell: layout, device detection, lazy 3D mount, scroll-spy
│
├── data/
│   └── resume.js            # SINGLE SOURCE OF TRUTH for all résumé content
│
├── store/
│   └── useStore.js          # Zustand: activeSection, scrollProgress, pointer, lowPower
│
├── hooks/
│   ├── useScrollSpy.js       # IntersectionObserver → active section + scroll progress
│   └── usePrefersReducedMotion.js
│
├── three/                    # The WebGL scene graph (no DOM concerns)
│   ├── Scene.jsx             # Lights, fog, composition
│   ├── ParticleField.jsx     # Adaptive starfield (parallax + drift)
│   ├── FloatingShapes.jsx    # Distorted "crystal" + wireframe torus knot
│   └── CameraRig.jsx         # Damped, cursor/scroll-driven camera
│
├── components/
│   ├── Background3D.jsx       # <Canvas> wrapper + post-processing + perf guards
│   ├── Navbar.jsx            # Top nav + mobile menu
│   ├── SectionNav.jsx        # Vertical dot navigation (spatial map)
│   ├── ScrollProgress.jsx    # Top gradient progress bar
│   ├── Loader.jsx           # Boot loader
│   ├── Reveal.jsx           # Reusable scroll-reveal (reduced-motion aware)
│   ├── TiltCard.jsx         # Reusable 3D-tilt glass card with glare
│   └── sections/
│       ├── Hero.jsx  About.jsx  Skills.jsx  Experience.jsx
│       ├── Projects.jsx  Education.jsx  Contact.jsx
│
└── styles/
    ├── global.css           # Design tokens, primitives (card, btn, chip, layout)
    └── components.css        # Component-scoped styles + responsive rules
```

### Component hierarchy

```
App
├── Loader                      (until boot completes)
├── Background3D (lazy)         → Canvas
│   └── Scene → CameraRig, ParticleField, FloatingShapes, EffectComposer(Bloom+Vignette)
│   └── (fallback) .bg-static   CSS gradient for low-power / reduced-motion
├── ScrollProgress
├── Navbar
├── SectionNav (dot nav)
└── main
    ├── Hero      (Framer Motion staggered entrance, live stats)
    ├── About     (Reveal + facts card)
    ├── Skills    (grouped chips + CSS-3D rotating tag globe)
    ├── Experience(animated timeline)
    ├── Projects  (TiltCard grid)
    ├── Education
    └── Contact   (channels + footer)
```

### Reusable components
- **`Reveal`** — one wrapper for every scroll entrance; automatically no-ops under reduced-motion.
- **`TiltCard`** — pointer-driven 3D tilt + glare, used by projects (extensible to any card).
- **`useStore`** — the single bridge between DOM and WebGL, so both stay in sync without prop-drilling.
- **`data/resume.js`** — change content in one place; every component is purely presentational.

---

## 4. Animation strategy

- **Entrance** — Framer Motion `whileInView` with a shared easing curve; hero uses a staggered container so elements cascade in.
- **Ambient 3D** — `useFrame` render-loop motion (particle drift, floating geometry, material distortion) runs entirely on the GPU tick, never triggering React re-renders.
- **Reactive camera** — `CameraRig` lerps toward a target derived from cursor + scroll, giving smooth, damped, frame-rate-independent "camera movement."
- **Scroll coupling** — a single rAF-throttled scroll listener writes `scrollProgress` to the store; the scene reads it to push geometry back and dim as you descend.
- **Micro-interactions** — CSS transitions on chips, buttons, tilt cards, and dot-nav labels; a CSS-3D skills sphere that follows the pointer and pauses on hover.

---

## 5. Performance optimizations

- **Code-splitting** — Three.js / R3F / Framer Motion are separate chunks (`manualChunks`); the 3D backdrop is `React.lazy` and mounted **after first paint**, so content is interactive immediately.
- **Adaptive quality** — `AdaptiveDpr` + `AdaptiveEvents` lower resolution under load; DPR is capped at 1.75.
- **Device tiering** — `detectLowPower()` (device memory, cores, viewport, reduced-motion) swaps the WebGL canvas for a lightweight CSS gradient on weak devices — no wasted GPU/battery.
- **Cheap scene** — geometry detail and particle counts drop in low-power mode; lights are hand-placed so there is **no external HDR/environment network fetch**.
- **No re-render motion** — all continuous animation happens via `useFrame`/CSS, not React state.
- **GPU-friendly effects** — `mipmapBlur` bloom; `backdrop-filter` glass; `will-change` on the transformed sphere.

---

## 6. Accessibility & responsiveness

- Semantic landmarks (`header`, `main`, `nav`, `section` with `aria-labelledby`), a **skip link**, and visible focus rings.
- **`prefers-reduced-motion`** fully honored: entrances become instant, ambient motion stops, the WebGL backdrop is replaced by a static gradient, and the skills globe renders as a plain readable grid.
- The decorative 3D canvas is `aria-hidden`; the skills globe is backed by an `sr-only` list.
- Keyboard-navigable throughout; mobile hamburger menu with `aria-expanded`.
- Fluid `clamp()` typography and spacing; breakpoints at 900 / 720 / 460 px; a `<noscript>` block still surfaces name, title, and contact details.

---

## 7. Additional interactive features

Included:
- **Interactive CSS-3D skills sphere** that follows the cursor and pauses on hover.
- **Cursor-parallax camera** and **pointer-reactive** particles/geometry.
- **Scroll-progress bar** + **dot navigation** for spatial wayfinding.
- **3D tilt project cards** with a glare highlight.
- **Live stats** and an "Available for opportunities" status pulse.

Easy future extensions (content-first, non-distracting):
- Light/dark theme toggle and a "reduce effects" user switch.
- One-click **PDF résumé** download / print stylesheet.
- Command-palette (`⌘K`) section jumper.
- A tiny contact form wired to a serverless function.

---

## Credits

Content © C. Saravanan. Built with React, React Three Fiber, and Framer Motion.
