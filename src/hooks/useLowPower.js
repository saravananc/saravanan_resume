import { useMemo } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion.js';

/**
 * Decides whether to run the full-fidelity room (reflections, volumetric
 * spotlights, dust) or a lightweight version. Weak GPUs, small phones and
 * reduced-motion users get the calm version so the experience never janks.
 */
export function useLowPower() {
  const reduced = usePrefersReducedMotion();
  return useMemo(() => {
    if (typeof navigator === 'undefined') return { lowPower: false, reduced };
    const mem = navigator.deviceMemory || 8;
    const cores = navigator.hardwareConcurrency || 8;
    const small = typeof window !== 'undefined' && window.matchMedia('(max-width: 820px)').matches;
    const lowPower = reduced || (mem <= 4 && (small || cores <= 4)) || (small && cores <= 4);
    return { lowPower, reduced };
  }, [reduced]);
}
