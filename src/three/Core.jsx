import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../store/useStore.js';
import { exhibits } from '../lib/exhibits.js';

const _target = new THREE.Color();

/**
 * "The Core" — the archive's central sculpture. A brushed-titanium monolith
 * with a glowing seam, wrapped by an orbiting champagne ring and a cluster of
 * slowly circling specimen octahedra. It is the one object every camera move
 * orbits, and the visitor can grab and spin it.
 *
 * Storytelling wiring:
 *  - the seam's emissive colour eases toward the ACTIVE exhibit's mood
 *  - idle spin speed scales with the exhibit's `spin` cue
 *  - dragging adds persistent angular momentum (`artifactSpin`)
 *  - the whole piece tilts a touch toward the cursor (parallax)
 */
export default function Core({ lowPower = false }) {
  const group = useRef();
  const tilt = useRef();
  const seamMat = useRef();
  const ring = useRef();
  const sats = useRef();
  const rot = useRef(0);
  const dragging = useRef(false);
  const lastX = useRef(0);

  const addArtifactSpin = useStore((s) => s.addArtifactSpin);

  const satellites = useMemo(() => {
    const n = lowPower ? 3 : 6;
    return new Array(n).fill(0).map((_, i) => ({
      a: (i / n) * Math.PI * 2,
      r: 1.7 + (i % 2) * 0.35,
      y: 0.9 + Math.sin(i * 1.7) * 0.5,
      s: 0.09 + (i % 3) * 0.03,
      speed: 0.2 + (i % 3) * 0.12,
    }));
  }, [lowPower]);

  const onDown = (e) => {
    e.stopPropagation();
    dragging.current = true;
    lastX.current = e.clientX;
    try {
      e.target.setPointerCapture?.(e.pointerId);
    } catch {
      /* noop */
    }
    document.body.classList.add('is-grabbing');
  };
  const onMove = (e) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    addArtifactSpin(dx * 0.008);
  };
  const onUp = () => {
    dragging.current = false;
    document.body.classList.remove('is-grabbing');
  };

  useFrame((_, delta) => {
    const st = useStore.getState();
    const { pointer, progress, artifactSpin } = st;

    // Determine mood from scroll position (blend between neighbouring exhibits).
    const p = progress * (exhibits.length - 1);
    const i0 = Math.floor(p);
    const i1 = Math.min(exhibits.length - 1, i0 + 1);
    const f = p - i0;
    const m0 = exhibits[i0].mood;
    const m1 = exhibits[i1].mood;
    const spin = THREE.MathUtils.lerp(m0.spin, m1.spin, f);

    // Spin: idle rotation scaled by mood + persistent drag momentum.
    rot.current += delta * (0.12 + spin * 0.8);
    if (group.current) group.current.rotation.y = rot.current + artifactSpin;

    // Parallax tilt toward the cursor.
    if (tilt.current) {
      tilt.current.rotation.x = THREE.MathUtils.lerp(tilt.current.rotation.x, -pointer.y * 0.12, 0.05);
      tilt.current.rotation.z = THREE.MathUtils.lerp(tilt.current.rotation.z, pointer.x * 0.12, 0.05);
    }

    // Seam emissive eases toward the active mood colour and gently breathes.
    if (seamMat.current) {
      _target.set(m0.emissive).lerp(new THREE.Color(m1.emissive), f);
      seamMat.current.emissive.lerp(_target, 0.06);
      const pulse = 1.6 + Math.sin(performance.now() * 0.0016) * 0.5;
      seamMat.current.emissiveIntensity = pulse;
    }

    if (ring.current) ring.current.rotation.z += delta * 0.15;

    // Orbit the specimen octahedra.
    if (sats.current) {
      sats.current.children.forEach((c, i) => {
        const s = satellites[i];
        const a = s.a + performance.now() * 0.0002 * s.speed * 6;
        c.position.set(Math.cos(a) * s.r, s.y, Math.sin(a) * s.r);
        c.rotation.x += delta * 0.6;
        c.rotation.y += delta * 0.4;
      });
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Plinth */}
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.62, 0.72, 0.36, 48]} />
        <meshStandardMaterial color="#0c0e14" roughness={0.6} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0.37, 0]}>
        <cylinderGeometry args={[0.6, 0.62, 0.03, 48]} />
        <meshStandardMaterial color="#1a1c22" roughness={0.35} metalness={0.9} />
      </mesh>

      <group ref={tilt} position={[0, 1.1, 0]}>
        <group ref={group}>
          {/* Monolith slab — brushed titanium */}
          <RoundedBox args={[0.92, 1.5, 0.42]} radius={0.1} smoothness={6} castShadow>
            <meshStandardMaterial color="#c9ccd4" metalness={1} roughness={0.28} envMapIntensity={1.1} />
          </RoundedBox>

          {/* Glowing seam down the face */}
          <mesh position={[0, 0, 0.215]}>
            <boxGeometry args={[0.07, 1.24, 0.03]} />
            <meshStandardMaterial
              ref={seamMat}
              color="#000000"
              emissive={'#d8b06a'}
              emissiveIntensity={1.6}
              toneMapped={false}
            />
          </mesh>
          {/* Rear seam for reflections behind */}
          <mesh position={[0, 0, -0.215]}>
            <boxGeometry args={[0.07, 1.24, 0.03]} />
            <meshStandardMaterial color="#111318" metalness={0.9} roughness={0.4} />
          </mesh>

          {/* Champagne halo ring */}
          <mesh ref={ring} rotation={[Math.PI / 2.3, 0, 0]}>
            <torusGeometry args={[1.15, 0.018, 12, lowPower ? 80 : 160]} />
            <meshStandardMaterial color="#e9c893" metalness={1} roughness={0.25} emissive="#3a2c12" emissiveIntensity={0.4} />
          </mesh>
        </group>

        {/* Orbiting specimen octahedra */}
        <group ref={sats}>
          {satellites.map((s, i) => (
            <mesh key={i}>
              <octahedronGeometry args={[s.s, 0]} />
              <meshStandardMaterial color="#aeb4c0" metalness={1} roughness={0.2} envMapIntensity={1.2} />
            </mesh>
          ))}
        </group>

        {/* Invisible grab volume for spinning the sculpture */}
        <mesh
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          visible={false}
        >
          <sphereGeometry args={[1.4, 16, 16]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>
      </group>
    </group>
  );
}
