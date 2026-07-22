import { Suspense } from 'react';
import ParticleField from './ParticleField.jsx';
import FloatingShapes from './FloatingShapes.jsx';
import CameraRig from './CameraRig.jsx';

/**
 * The contents of the background Canvas. Kept free of any DOM concerns so
 * it can be reasoned about purely as a 3D scene graph.
 */
export default function Scene({ lowPower = false }) {
  return (
    <>
      <color attach="background" args={['#070b16']} />
      <fog attach="fog" args={['#070b16', 8, 22]} />

      {/* Lighting — hand-placed so there is no external HDR dependency. */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.1} color="#8fb3ff" />
      <pointLight position={[-6, -2, -4]} intensity={40} color="#7c5cff" distance={20} />
      <pointLight position={[6, 3, 2]} intensity={30} color="#4f8cff" distance={20} />

      <CameraRig />

      <Suspense fallback={null}>
        <ParticleField count={lowPower ? 500 : 1400} />
        <FloatingShapes lowPower={lowPower} />
      </Suspense>
    </>
  );
}
