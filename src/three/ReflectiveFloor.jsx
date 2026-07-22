import { MeshReflectorMaterial } from '@react-three/drei';

/**
 * The obsidian gallery floor. Its mirror reflection of the spotlit artifact
 * is the signature "premium" moment of the room. Resolution and blur are
 * tuned for a convincing but affordable reflection; on low-power devices we
 * render a plain matte plane instead (see `matte`).
 */
export default function ReflectiveFloor({ matte = false }) {
  if (matte) {
    return (
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#080a0f" roughness={0.7} metalness={0.4} />
      </mesh>
    );
  }

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[80, 80]} />
      <MeshReflectorMaterial
        resolution={1024}
        mixBlur={1}
        mixStrength={45}
        blur={[300, 90]}
        roughness={0.85}
        depthScale={1.1}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#070910"
        metalness={0.65}
        mirror={0.55}
      />
    </mesh>
  );
}
