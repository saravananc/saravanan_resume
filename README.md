# The Archive — a Museum of Systems

An interactive 3D portfolio for **C. Saravanan**, Full-Stack Developer — reimagined
from first principles as a cinematic museum experience. The visitor steps through a
curtain into a darkened exhibition hall where a spotlit sculptural "Core" anchors the
room, and scrolling flies the camera between illuminated exhibits that hold the résumé
content.

Built with **React · Vite · React Three Fiber · Three.js · GSAP ScrollTrigger ·
Framer Motion**.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # → dist/
npm run preview
```

---

## Concept & creative direction

This is a **ground-up redesign**, not an iteration. The brief was to discard the
previous implementation's entire visual language and build a new, memorable,
Awwwards-grade experience that reuses only the content.

### Analysis of the previous version
- **Retained:** all content only — profile, summary, skills, both roles, both
  projects, education, contact.
- **Discarded:** the navy particle-field backdrop, distorted-crystal hero, dot-nav +
  scroll-spy, glassmorphism card grid, tilt cards, and fade-up reveals. Competent, but
  a very common R3F look with the 3D and the content decoupled — the scene meant nothing.
- **Key opportunity:** Saravanan builds **enterprise systems, hospital LIMS platforms,
  AI features, and secure-crypto libraries**. The experience should *frame that as
  curated craft* and bind the 3D directly to the storytelling.

### Concepts explored (5)
1. **The Archive — Museum of Systems** ✅ *chosen*
2. Mission Control — sci-fi command center
3. The Lab — interactive laboratory (nods to his LIMS domain)
4. Data Cosmos — digital universe
5. Kinetic Editorial — light luxury typography

**Why The Archive:** it reframes backend/enterprise depth as a *curated body of work* —
signalling seniority and taste rather than "another particle site" — while keeping
résumé text crisp and legible. It's cinematic where it matters (camera journey,
volumetric lighting, the morphing Core) and is the furthest thing from the prior design.

### The experience
- **Entrance:** a black curtain holds you at the threshold with a gilded *The Archive*
  masthead; "Enter" lifts the veil to reveal the lit room.
- **The Core:** a brushed-titanium monolith with a glowing seam, a champagne halo ring,
  and orbiting "specimen" octahedra, reflected in an obsidian floor. **Drag to spin it.**
  Its seam colour and spin speed ease toward each exhibit's mood as you travel.
- **Camera:** GSAP ScrollTrigger feeds scroll progress to a `CameraDirector` that dollies
  the camera between authored exhibit viewpoints — continuous cinematic moves, with gentle
  snapping onto each exhibit.
- **Exhibits:** 00 Foyer · I Curator's Note (About) · II The Corridor (Experience, as
  framed works) · III Instruments & Materials (Skills, as specimen cases) · IV The
  Collection (Projects, on pedestals) · V Provenance (Education) · VI The Guestbook
  (Contact).
- **Micro-interactions:** a bespoke gold gallery cursor, hover-lit specimen chips, a
  roman-numeral exhibit index, dotted register leaders.

---

## Technology stack (kept per brief) & why

| Tech | Role | Why |
| --- | --- | --- |
| **Vite + React 18** | app + build | Fast HMR, code-splitting, clean component model. |
| **React Three Fiber** | declarative Three.js | The 3D room is authored as React components. |
| **Three.js** | WebGL engine | Industry-standard 3D. |
| **@react-three/drei** | helpers | `MeshReflectorMaterial` (floor), `Environment`+`Lightformer` (HDR-free reflections), `SpotLight` (volumetric), `RoundedBox`, adaptive perf. |
| **@react-three/postprocessing** | post FX | Bloom + Vignette + SMAA for the cinematic finish. |
| **GSAP + ScrollTrigger** | camera cinematography | Precise scrubbed scroll → camera path, with snap. |
| **Framer Motion** | UI motion | Curtain, plaques, and content reveals; reduced-motion aware. |
| **Zustand** | shared state | 1 KB bridge between DOM and WebGL (progress, active exhibit, pointer, entered). |

> **Styling note:** the design system is hand-authored modular CSS with design tokens
> (`src/styles/archive.css`) rather than Tailwind. For a bespoke cinematic layout this
> gives tighter control over the museum typography and lighting scrims; it can be ported
> to Tailwind if preferred.

---

## Architecture

```
src/
├── main.jsx                     # bootstrap + archive.css
├── App.jsx                      # shell: curtain gate, lazy 3D, scroll wiring
│
├── data/resume.js               # SINGLE SOURCE OF TRUTH (content)
├── lib/exhibits.js              # exhibit metadata + camera keyframes + mood cues
├── store/useStore.js            # zustand: progress, activeExhibit, pointer, entered…
│
├── hooks/
│   ├── useArchiveScroll.js      # GSAP ScrollTrigger → progress (+ snap)
│   ├── useLowPower.js           # device tiering
│   └── usePrefersReducedMotion.js
│
├── three/                       # the WebGL room (pure scene graph)
│   ├── ArchiveScene.jsx         # composition
│   ├── Core.jsx                 # the morphing, draggable centerpiece
│   ├── ReflectiveFloor.jsx      # obsidian mirror floor (matte fallback)
│   ├── Spotlights.jsx           # volumetric key + rim lights
│   ├── StudioEnvironment.jsx    # Lightformer reflections (no external HDR)
│   ├── Motes.jsx                # drifting dust in the beams
│   └── CameraDirector.jsx       # scroll → cinematic camera path
│
├── components/
│   ├── Canvas3D.jsx             # <Canvas> + post-processing + perf guards
│   ├── Curtain.jsx              # cinematic entrance
│   ├── Cursor.jsx               # bespoke gallery cursor
│   ├── ExhibitIndex.jsx         # roman-numeral navigation
│   ├── Plaque.jsx               # reusable exhibit header
│   ├── Fade.jsx                 # reusable scroll reveal
│   └── exhibits/                # Foyer, About, Experience, Skills,
│                                #   Projects, Education, Contact
└── styles/archive.css           # design tokens + all component styles
```

**Component hierarchy**

```
App
├── Cursor
├── Canvas3D (lazy) → ArchiveScene
│     ├── Spotlights · StudioEnvironment · ReflectiveFloor · Motes
│     ├── Core (draggable, mood-reactive)
│     └── CameraDirector  ← reads scroll progress
├── Curtain (AnimatePresence gate)
├── ExhibitIndex
└── main → Foyer · About · Experience · Skills · Projects · Education · Contact
```

---

## Animation & motion design
- **Cinematic camera:** `exhibits.js` authors a `cam`/`target` per exhibit; the
  `CameraDirector` smoothstep-eases the camera between them each frame from scroll
  progress. Cursor adds handheld parallax.
- **The Core** morphs its emissive seam colour and spin speed toward each exhibit's
  `mood`, so the sculpture *narrates* your journey; drag imparts persistent momentum.
- **Entrance:** curtain fade + staggered masthead; content reveals via Framer
  `whileInView`.
- All continuous motion runs on the R3F `useFrame` loop / CSS — never React re-renders.

## Performance
- **Code-split** Three/R3F/Framer/GSAP; the WebGL room is `React.lazy` and mounts after
  first paint (behind the curtain).
- **Device tiering** (`useLowPower`): weak GPUs / small phones / reduced-motion get a
  matte floor, no volumetrics, no post-processing, and a static camera.
- **HDR-free reflections** via in-scene `Lightformer`s — nothing fetched at runtime.
- Capped + `AdaptiveDpr` resolution, `AdaptiveEvents`, tuned reflector blur/resolution.

## Accessibility & responsiveness
- Semantic `section`s with `aria-labelledby`; skip link; visible focus rings; the
  decorative canvas is `aria-hidden`.
- **Reduced-motion:** no camera animation, no drifting motes, instant reveals, native
  cursor, matte room.
- Custom cursor only on `pointer: fine`; the exhibit index collapses on small screens and
  every exhibit reflows to a single column. `<noscript>` still surfaces name + contacts.

---

## Credits
Content © C. Saravanan. Experience designed & built with React Three Fiber, GSAP, and
Framer Motion.
