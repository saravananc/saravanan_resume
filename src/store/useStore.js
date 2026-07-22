import { create } from 'zustand';

/**
 * Tiny global store shared between the DOM UI and the WebGL scene.
 * - `activeSection` drives the dot-nav highlight AND the 3D scene mood.
 * - `scrollProgress` (0..1) lets the camera rig / particles react to scroll.
 * - `pointer` is the normalised cursor used for subtle parallax.
 * - `lowPower` disables expensive effects on weak devices / reduced motion.
 */
export const useStore = create((set) => ({
  activeSection: 'hero',
  setActiveSection: (id) => set({ activeSection: id }),

  scrollProgress: 0,
  setScrollProgress: (v) => set({ scrollProgress: v }),

  pointer: { x: 0, y: 0 },
  setPointer: (x, y) => set({ pointer: { x, y } }),

  lowPower: false,
  setLowPower: (v) => set({ lowPower: v }),
}));
