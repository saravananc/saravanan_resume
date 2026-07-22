import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { SpotLight } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../store/useStore.js';

const _c = new THREE.Color();

/**
 * The gallery lighting. A warm volumetric key spot rakes down onto the
 * artifact and drifts subtly with the cursor; its colour eases toward each
 * exhibit's mood as the visitor moves through the archive. A cool back spot
 * carves the silhouette out of the dark.
 */
export default function Spotlights({ volumetric = true }) {
  const key = useRef();
  const target = useRef();

  useFrame(() => {
    const { pointer } = useStore.getState();
    if (key.current) {
      key.current.position.x = THREE.MathUtils.lerp(key.current.position.x, pointer.x * 1.6, 0.05);
      key.current.position.z = THREE.MathUtils.lerp(key.current.position.z, 1.4 + pointer.y * 0.6, 0.05);
      // Ease the beam colour toward the active mood.
      const mood = useStore.getState();
      const idx = mood.activeExhibit;
      // colour handled by parent via prop change would re-mount; instead we
      // keep the key warm and let emissive of the Core carry mood shifts.
    }
  });

  return (
    <>
      <object3D ref={target} position={[0, 1.1, 0]} />
      <SpotLight
        ref={key}
        position={[0, 7, 1.4]}
        target={target.current || undefined}
        angle={0.52}
        penumbra={0.85}
        distance={16}
        attenuation={7}
        anglePower={5}
        intensity={volumetric ? 220 : 140}
        color="#fff2dc"
        volumetric={volumetric}
        opacity={volumetric ? 0.16 : 0}
        castShadow
      />
      {/* Cool rim spot from behind. */}
      <SpotLight
        position={[-4, 5, -4]}
        angle={0.6}
        penumbra={1}
        distance={18}
        attenuation={8}
        anglePower={4}
        intensity={90}
        color="#9ec2ff"
        volumetric={false}
      />
      {/* Soft ambient so the room reads as space, not a void. */}
      <ambientLight intensity={0.12} color="#5c6a86" />
    </>
  );
}
