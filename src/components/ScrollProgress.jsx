import { useStore } from '../store/useStore.js';

/** Thin gradient progress bar pinned to the top of the viewport. */
export default function ScrollProgress() {
  const progress = useStore((s) => s.scrollProgress);
  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress__fill" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
