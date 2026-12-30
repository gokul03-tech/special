import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

function detectWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });
    if (!gl) return false;
    const lose = gl.getExtension('WEBGL_lose_context');
    lose?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export default function use3DCapability({ forceFallback = false } = {}) {
  const reducedMotion = useReducedMotion();
  const [state, setState] = useState(() => ({
    webgl: false,
    mobile: false,
    lowPower: false,
    checked: false,
  }));

  useEffect(() => {
    const mobile =
      typeof window !== 'undefined' &&
      (/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
        window.matchMedia('(max-width: 768px)').matches);
    const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
    setState({
      webgl: detectWebGL(),
      mobile,
      lowPower: cores <= 2,
      checked: true,
    });
  }, []);

  const enabled =
    !forceFallback &&
    !reducedMotion &&
    state.checked &&
    state.webgl &&
    !(state.lowPower && state.mobile);

  return {
    enabled,
    checked: state.checked,
    webgl: state.webgl,
    mobile: state.mobile,
    reducedMotion: Boolean(reducedMotion),
    dpr: state.mobile ? [1, 1.25] : [1, 1.75],
  };
}
