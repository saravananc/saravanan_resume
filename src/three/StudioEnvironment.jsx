import { Environment, Lightformer } from '@react-three/drei';

/**
 * A reflection environment built entirely from in-scene Lightformers — no
 * external HDR file, so nothing is fetched over the network at runtime.
 * These soft rectangles are what you see sliding across the metal artifact.
 * Baked once (`frames={1}`) because the light rig itself never moves.
 */
export default function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      {/* Warm key light from upper front — the "gallery ceiling". */}
      <Lightformer
        form="rect"
        intensity={3}
        color="#fff1d8"
        position={[0, 5, 2]}
        rotation={[-Math.PI / 2.4, 0, 0]}
        scale={[10, 5, 1]}
      />
      {/* Cool rim from behind for edge definition. */}
      <Lightformer
        form="rect"
        intensity={2}
        color="#8fb3ff"
        position={[-4, 3, -5]}
        scale={[6, 6, 1]}
      />
      {/* Gold accent streak — champagne highlight travelling the bevels. */}
      <Lightformer
        form="ring"
        intensity={2.4}
        color="#e9c893"
        position={[4, 2, 3]}
        scale={[3, 3, 1]}
      />
      {/* Soft under-fill so shadowed faces don't go fully black. */}
      <Lightformer form="rect" intensity={0.6} color="#3a4a66" position={[0, -3, 2]} scale={[10, 4, 1]} />
    </Environment>
  );
}
