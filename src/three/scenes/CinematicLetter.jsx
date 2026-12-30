import React, { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Float } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import CinematicCanvas from '../CinematicCanvas';
import PhotoCard3D from '../PhotoCard3D';

const LETTER_PARTICLES = 36;

function GoldDust({ reducedMotion }) {
  const ref = useRef();
  const positions = React.useMemo(() => {
    const arr = new Float32Array(LETTER_PARTICLES * 3);
    for (let i = 0; i < LETTER_PARTICLES; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    return arr;
  }, []);
  useFrame((_, delta) => {
    if (ref.current && !reducedMotion) ref.current.rotation.y += delta * 0.03;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#D6AD72" size={0.05} transparent opacity={0.7} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function EnvelopeObject({ opened, reducedMotion }) {
  const flapRef = useRef();
  const sealRef = useRef();

  useEffect(() => {
    if (!flapRef.current || !sealRef.current) return;
    gsap.to(flapRef.current.rotation, {
      x: opened ? -Math.PI * 0.92 : 0,
      duration: reducedMotion ? 0.01 : 1.05,
      ease: 'power3.inOut',
    });
    gsap.to(sealRef.current.scale, {
      x: opened ? 0.001 : 1,
      y: opened ? 0.001 : 1,
      z: opened ? 0.001 : 1,
      duration: reducedMotion ? 0.01 : 0.45,
    });
  }, [opened, reducedMotion]);

  return (
    <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.25}>
      <group position={[0, -0.1, 0]} rotation={[-0.12, 0, 0]}>
        <RoundedBox args={[3.4, 2.2, 0.12]} radius={0.04} smoothness={3} castShadow>
          <meshStandardMaterial color="#641C32" roughness={0.68} metalness={0.12} />
        </RoundedBox>
        <mesh position={[0, 0.15, 0.07]}>
          <planeGeometry args={[3.1, 1.85]} />
          <meshStandardMaterial color="#F5EBDD" roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.4, 0.08]}>
          <planeGeometry args={[2.4, 0.015]} />
          <meshStandardMaterial color="#D6AD72" metalness={0.75} roughness={0.25} />
        </mesh>
        <group ref={flapRef} position={[0, 1.08, 0.06]}>
          <mesh position={[0, -0.55, 0]}>
            <planeGeometry args={[3.35, 1.15]} />
            <meshStandardMaterial color="#F5EBDD" roughness={0.8} side={THREE.DoubleSide} />
          </mesh>
        </group>
        <mesh ref={sealRef} position={[0, 0.2, 0.16]}>
          <cylinderGeometry args={[0.24, 0.24, 0.06, 28]} />
          <meshStandardMaterial color="#D6AD72" metalness={0.85} roughness={0.2} emissive="#D6AD72" emissiveIntensity={0.18} />
        </mesh>
      </group>
    </Float>
  );
}

function LetterScene({ opened, photos, dpr, reducedMotion, mobile }) {
  const sidePhotos = (photos || []).slice(0, 2);
  return (
    <>
      <color attach="background" args={['#350B18']} />
      <fog attach="fog" args={['#350B18', 9, 20]} />
      <GoldDust reducedMotion={reducedMotion} />
      <EnvelopeObject opened={opened} reducedMotion={reducedMotion} />
      {sidePhotos.map((photo, i) => (
        <Float key={photo.id || i} speed={1.2 + i * 0.3} rotationIntensity={0.16} floatIntensity={0.35}>
          <group
            position={[i === 0 ? (mobile ? -2.5 : -3.4) : (mobile ? 2.5 : 3.4), i === 0 ? 0.6 : -0.5, -0.8]}
            rotation={[0, i === 0 ? 0.32 : -0.32, i === 0 ? 0.08 : -0.06]}
            scale={mobile ? 0.62 : 0.82}
          >
            <PhotoCard3D url={photo.dataUrl} width={1.2} height={1.5} />
          </group>
        </Float>
      ))}
    </>
  );
}

export default function CinematicLetterScene(props) {
  return (
    <CinematicCanvas
      dpr={props.dpr}
      camera={{ position: [0, 0.4, props.mobile ? 8.5 : 7.2], fov: 44 }}
      className="h-full w-full"
    >
      <LetterScene {...props} />
    </CinematicCanvas>
  );
}
