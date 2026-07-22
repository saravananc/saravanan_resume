import { Suspense } from 'react';
import StudioEnvironment from './StudioEnvironment.jsx';
import ReflectiveFloor from './ReflectiveFloor.jsx';
import Spotlights from './Spotlights.jsx';
import Core from './Core.jsx';
import Motes from './Motes.jsx';
import CameraDirector from './CameraDirector.jsx';

/**
 * The complete room. Kept purely as a 3D scene graph; all DOM/scroll wiring
 * lives outside in Canvas3D and the gallery components.
 */
export default function ArchiveScene({ lowPower = false, animateCamera = true }) {
  return (
    <>
      <color attach="background" args={['#050608']} />
      <fog attach="fog" args={['#050608', 7, 24]} />

      <Spotlights volumetric={!lowPower} />
      <CameraDirector enabled={animateCamera} />

      <Suspense fallback={null}>
        <StudioEnvironment />
        <Core lowPower={lowPower} />
        <ReflectiveFloor matte={lowPower} />
        {!lowPower && <Motes count={110} />}
      </Suspense>
    </>
  );
}
