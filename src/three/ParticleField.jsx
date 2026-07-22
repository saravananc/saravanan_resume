import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../store/useStore.js';

/**
 * A slowly drifting starfield. Point count adapts to device power.
 * Reacts to scroll (slow z-drift) and pointer (parallax) without ever
 * blocking the main thread — all motion happens on the GPU render loop.
 */
export default function ParticleField({ count = 1400 }) {
  const ref = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Distribute within a spherical shell for a sense of depth.
      const r = 4 + Math.random() * 12;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const { pointer, scrollProgress } = useStore.getState();
    ref.current.rotation.y += delta * 0.02;
    ref.current.rotation.x += delta * 0.008;
    // Gentle parallax toward the cursor.
    ref.current.rotation.y += (pointer.x * 0.15 - ref.current.rotation.y * 0) * 0;
    ref.current.position.y = THREE.MathUtils.lerp(
      ref.current.position.y,
      pointer.y * 0.4 + scrollProgress * -1.5,
      0.05
    );
    ref.current.position.x = THREE.MathUtils.lerp(
      ref.current.position.x,
      pointer.x * 0.4,
      0.05
    );
  });

  return (
    <group ref={ref}>
      <Points positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#7fa8ff"
          size={0.035}
          sizeAttenuation
          depthWrite={false}
          opacity={0.9}
        />
      </Points>
    </group>
  );
}
