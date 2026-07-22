import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '../store/useStore.js';

/**
 * Drives smooth, damped camera motion. The camera glides on cursor
 * parallax and dollies slightly with scroll depth — giving the "immersive
 * camera movement" feel without any jarring cuts. All easing is
 * frame-rate independent via lerp against a target.
 */
export default function CameraRig() {
  const { camera } = useThree();

  useFrame(() => {
    const { pointer, scrollProgress } = useStore.getState();
    const targetX = pointer.x * 1.2;
    const targetY = 0.4 + pointer.y * 0.8 - scrollProgress * 0.6;
    const targetZ = 6 + scrollProgress * 1.2;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.045);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.045);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.045);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
