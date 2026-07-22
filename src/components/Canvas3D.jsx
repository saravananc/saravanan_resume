import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, AdaptiveEvents, Preload } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, SMAA } from '@react-three/postprocessing';
import ArchiveScene from '../three/ArchiveScene.jsx';
import { useStore } from '../store/useStore.js';

/**
 * Fixed full-viewport WebGL room, rendered once behind the gallery content.
 * Performance guards: capped/adaptive DPR, post-processing only at full
 * fidelity, and a matte scene in low-power mode. Global pointer tracking
 * feeds spotlight + artifact parallax.
 */
export default function Canvas3D({ lowPower }) {
  const setPointer = useStore((s) => s.setPointer);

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
    <div className="room" aria-hidden="true">
      <Canvas
        shadows={!lowPower}
        camera={{ position: [0, 1.4, 7.4], fov: 42, near: 0.1, far: 60 }}
        dpr={lowPower ? [1, 1] : [1, 1.7]}
        gl={{ antialias: false, powerPreference: 'high-performance', alpha: false }}
      >
        <Suspense fallback={null}>
          <ArchiveScene lowPower={lowPower} animateCamera={!lowPower} />
          {!lowPower && (
            <EffectComposer disableNormalPass multisampling={0}>
              <Bloom intensity={0.7} luminanceThreshold={0.5} luminanceSmoothing={0.9} mipmapBlur />
              <Vignette eskil={false} offset={0.2} darkness={0.92} />
              <SMAA />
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
