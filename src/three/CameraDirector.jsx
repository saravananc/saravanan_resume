import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '../store/useStore.js';
import { exhibits } from '../lib/exhibits.js';

const _pos = new THREE.Vector3();
const _tar = new THREE.Vector3();
const _look = new THREE.Vector3();

/**
 * The camera "director". Reads global scroll progress (0..1, fed by GSAP
 * ScrollTrigger), finds the two exhibits it lies between, and eases the
 * camera position + look-at target along that path — producing continuous
 * cinematic dollies between exhibits instead of hard cuts. Cursor adds a
 * gentle handheld parallax on top.
 */
export default function CameraDirector({ enabled = true }) {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(0, 1.1, 0));

  useFrame(() => {
    const { progress, pointer, setActiveExhibit } = useStore.getState();

    const p = THREE.MathUtils.clamp(progress, 0, 1) * (exhibits.length - 1);
    const i0 = Math.floor(p);
    const i1 = Math.min(exhibits.length - 1, i0 + 1);
    const f = smooth(p - i0);

    const a = exhibits[i0];
    const b = exhibits[i1];

    _pos.fromArray(a.cam).lerp(_look.fromArray(b.cam), f);
    _tar.fromArray(a.target).lerp(_look.fromArray(b.target), f);

    // Handheld parallax.
    _pos.x += pointer.x * 0.35;
    _pos.y += pointer.y * 0.22;

    if (enabled) {
      camera.position.lerp(_pos, 0.06);
      look.current.lerp(_tar, 0.06);
      camera.lookAt(look.current);
    }

    const active = Math.round(p);
    setActiveExhibit(active);
  });

  return null;
}

// Smoothstep for eased transitions between exhibits.
function smooth(t) {
  return t * t * (3 - 2 * t);
}
