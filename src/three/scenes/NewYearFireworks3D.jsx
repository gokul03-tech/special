import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import CinematicCanvas from '../CinematicCanvas';

function FireworkBurst({ origin, color, speed = 0.85, phase = 0, reducedMotion }) {
  const pointsRef = useRef();
  const count = 48;

  const { dirs, positions } = useMemo(() => {
    const d = [];
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 0.8 + Math.random() * 1.1;
      d.push([
        Math.sin(phi) * Math.cos(theta) * r,
        Math.sin(phi) * Math.sin(theta) * r,
        Math.cos(phi) * r,
      ]);
    }
    return { dirs: d, positions: p };
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current || reducedMotion) return;
    const cycle = ((clock.getElapsedTime() * speed + phase) % 2.4) / 2.4;
    const attr = pointsRef.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      const expand = Math.pow(cycle, 0.55);
      const gravity = cycle * cycle * 0.45;
      attr.array[i * 3] = origin[0] + dirs[i][0] * expand;
      attr.array[i * 3 + 1] = origin[1] + dirs[i][1] * expand - gravity;
      attr.array[i * 3 + 2] = origin[2] + dirs[i][2] * expand;
    }
    attr.needsUpdate = true;
    pointsRef.current.material.opacity = Math.max(0, 1 - cycle * 1.05);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.11}
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function NewYearFireworks3DScene({ dpr, reducedMotion }) {
  return (
    <CinematicCanvas
      dpr={dpr}
      camera={{ position: [0, 0, 7.5], fov: 46 }}
      className="h-full w-full"
    >
      <color attach="background" args={['#210711']} />
      <fog attach="fog" args={['#210711', 9, 22]} />
      <FireworkBurst origin={[-2.3, 1.3, -1]} color="#D6AD72" speed={0.8} phase={0} reducedMotion={reducedMotion} />
      <FireworkBurst origin={[2.2, 1.6, -1.5]} color="#F5EBDD" speed={0.75} phase={0.8} reducedMotion={reducedMotion} />
      <FireworkBurst origin={[0, 1.9, -2]} color="#D6AD72" speed={0.9} phase={1.5} reducedMotion={reducedMotion} />
      <FireworkBurst origin={[-1.4, -0.3, -1.2]} color="#9E354B" speed={0.7} phase={1.9} reducedMotion={reducedMotion} />
      <FireworkBurst origin={[1.5, -0.1, -1.4]} color="#D6AD72" speed={0.82} phase={0.4} reducedMotion={reducedMotion} />
      <Sparkles count={70} scale={10} size={2.2} speed={0.35} color="#D6AD72" opacity={0.75} />
    </CinematicCanvas>
  );
}
