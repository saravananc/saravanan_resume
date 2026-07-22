import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, AdaptiveEvents, Preload } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import Scene from '../three/Scene.jsx';
import { useStore } from '../store/useStore.js';

/**
 * Fixed, full-viewport WebGL backdrop. Rendered once and shared by every
 * section. Performance safeguards:
 *  - `dpr` capped and adaptively lowered under load (AdaptiveDpr).
 *  - Post-processing bloom disabled in low-power mode.
 *  - `frameloop="demand"` is intentionally NOT used because the scene is
 *    continuously animated; instead we cap DPR and point counts.
 */
export default function Background3D({ lowPower }) {
  const setPointer = useStore((s) => s.setPointer);

  // Global pointer tracking (normalised -1..1) for scene + camera parallax.
  useEffect(() => {
    if (lowPower) return;
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);
      setPointer(x, y);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [lowPower, setPointer]);

  return (
    <div className="bg-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.4, 6], fov: 45 }}
        dpr={lowPower ? [1, 1] : [1, 1.75]}
        gl={{ antialias: !lowPower, powerPreference: 'high-performance', alpha: false }}
      >
        <Suspense fallback={null}>
          <Scene lowPower={lowPower} />
          {!lowPower && (
            <EffectComposer disableNormalPass>
              <Bloom
                intensity={0.9}
                luminanceThreshold={0.25}
                luminanceSmoothing={0.9}
                mipmapBlur
              />
              <Vignette eskil={false} offset={0.15} darkness={0.85} />
            </EffectComposer>
          )}
          <Preload all />
        </Suspense>
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
      </Canvas>
    </div>
  );
}
