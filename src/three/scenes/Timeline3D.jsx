import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Line, Float } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import CinematicCanvas from '../CinematicCanvas';
import PhotoCard3D from '../PhotoCard3D';

function TimelineNode({ event, index, active, onSelect, reducedMotion }) {
  const ref = useRef();
  const base = useMemo(() => {
    const x = (index - 4.5) * 2.35;
    return { x, y: Math.sin(index * 0.85) * 0.75, z: -Math.abs(index - 4.5) * 0.32 };
  }, [index]);

  useEffect(() => {
    if (!ref.current) return;
    gsap.to(ref.current.position, {
      z: base.z + (active ? 1.35 : 0),
      y: base.y + (active ? 0.2 : 0),
      duration: 0.9,
      ease: 'power3.out',
    });
    gsap.to(ref.current.scale, {
      x: active ? 1.2 : 0.78,
      y: active ? 1.2 : 0.78,
      z: active ? 1.2 : 0.78,
      duration: 0.9,
      ease: 'power3.out',
    });
  }, [active, base]);

  return (
    <Float speed={reducedMotion ? 0 : 1.1} rotationIntensity={0.08} floatIntensity={reducedMotion ? 0 : 0.25}>
      <group
        ref={ref}
        position={[base.x, base.y, base.z]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(index);
        }}
      >
        <PhotoCard3D url={event.photo} width={1.22} height={1.52} hovered={active} />
        <mesh position={[0, -1.35, 0]}>
          <sphereGeometry args={[active ? 0.1 : 0.06, 16, 16]} />
          <meshStandardMaterial color="#D6AD72" emissive="#D6AD72" emissiveIntensity={active ? 0.8 : 0.25} metalness={0.8} roughness={0.25} />
        </mesh>
      </group>
    </Float>
  );
}

function TimelineScene({ events, activeIndex, onSelectIndex, dpr, mobile, reducedMotion }) {
  const { camera } = useThree();
  const displayed = useMemo(() => events.slice(0, 10), [events]);
  const points = useMemo(
    () =>
      displayed.map((_, i) => new THREE.Vector3((i - 4.5) * 2.35, Math.sin(i * 0.85) * 0.75 - 1.35, -Math.abs(i - 4.5) * 0.32)),
    [displayed]
  );

  useEffect(() => {
    const targetX = displayed[activeIndex] ? (activeIndex - 4.5) * 2.35 : 0;
    gsap.to(camera.position, {
      x: targetX,
      z: mobile ? 11.5 : 9.4,
      duration: 1.1,
      ease: 'power3.inOut',
      onUpdate: () => camera.lookAt(targetX, 0, -1),
    });
  }, [activeIndex, camera, displayed, mobile]);

  useFrame(() => {
    if (!reducedMotion) camera.lookAt(camera.position.x, 0, -1);
  });

  return (
    <>
      <color attach="background" args={['#350B18']} />
      <fog attach="fog" args={['#350B18', 12, 26]} />
      <Line points={points} color="#D6AD72" lineWidth={1.4} transparent opacity={0.6} />
      {displayed.map((event, i) => (
        <TimelineNode
          key={event.id || i}
          event={event}
          index={i}
          active={i === activeIndex}
          onSelect={onSelectIndex}
          reducedMotion={reducedMotion}
        />
      ))}
    </>
  );
}

export default function Timeline3DScene(props) {
  return (
    <CinematicCanvas
      dpr={props.dpr}
      camera={{ position: [0, 0.4, props.mobile ? 11.5 : 9.4], fov: 46 }}
      className="h-full w-full"
    >
      <TimelineScene {...props} />
    </CinematicCanvas>
  );
}
