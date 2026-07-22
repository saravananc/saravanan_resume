import { create } from 'zustand';

/**
 * Shared state bridging the DOM gallery and the WebGL room.
 * - progress      : 0..1 scroll progress through the whole archive (GSAP-fed)
 * - activeExhibit : index of the exhibit currently framed by the camera
 * - pointer       : normalised cursor (-1..1) for spotlight + artifact parallax
 * - entered       : whether the visitor has passed the entrance curtain
 * - lowPower      : disables reflections / heavy lighting on weak devices
 * - artifactSpin  : extra rotation the visitor imparts by dragging the Core
 */
export const useStore = create((set) => ({
  progress: 0,
  setProgress: (v) => set({ progress: v }),

  activeExhibit: 0,
  setActiveExhibit: (i) => set({ activeExhibit: i }),

  pointer: { x: 0, y: 0 },
  setPointer: (x, y) => set({ pointer: { x, y } }),

  entered: false,
  enter: () => set({ entered: true }),

  lowPower: false,
  setLowPower: (v) => set({ lowPower: v }),

  artifactSpin: 0,
  addArtifactSpin: (d) => set((s) => ({ artifactSpin: s.artifactSpin + d })),
}));
