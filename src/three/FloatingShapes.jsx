import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Icosahedron, TorusKnot } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../store/useStore.js';

/**
 * Hero-anchored abstract geometry: a glowing distorted "crystal" and an
 * orbiting wireframe torus knot. The whole group drifts away and dims as
 * the user scrolls past the hero, keeping focus on the content below.
 */
export default function FloatingShapes({ lowPower = false }) {
  const group = useRef();
  const knot = useRef();

  useFrame((state, delta) => {
    if (!group.current) return;
    const { scrollProgress, pointer } = useStore.getState();
    // Fade + push the whole cluster back on scroll.
    const target = -scrollProgress * 6;
    group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, target, 0.06);
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      pointer.x * 0.5,
      0.05
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      pointer.y * 0.3,
      0.05
    );
    if (knot.current) knot.current.rotation.z += delta * 0.3;
  });

  return (
    <group ref={group} position={[2.1, 0.3, 0]}>
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.1}>
        <Icosahedron args={[1.15, lowPower ? 2 : 6]}>
          <MeshDistortMaterial
            color="#2f5fd0"
            emissive="#1b3a8a"
            emissiveIntensity={0.5}
            roughness={0.18}
            metalness={0.6}
            distort={lowPower ? 0.2 : 0.38}
            speed={1.6}
          />
        </Icosahedron>
      </Float>

      <Float speed={2} rotationIntensity={1} floatIntensity={1.4}>
        <TorusKnot ref={knot} args={[0.55, 0.14, lowPower ? 64 : 140, 16]} position={[-0.4, -1.3, -0.6]}>
          <meshStandardMaterial
            color="#7c5cff"
            wireframe
            emissive="#7c5cff"
            emissiveIntensity={0.5}
          />
        </TorusKnot>
      </Float>
    </group>
  );
}
