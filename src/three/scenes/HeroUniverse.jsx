import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import CinematicCanvas from '../CinematicCanvas';
import PhotoCard3D from '../PhotoCard3D';

const GOLDEN_PARTICLES = 64;

function ParticleField({ reducedMotion }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(GOLDEN_PARTICLES * 3);
    for (let i = 0; i < GOLDEN_PARTICLES; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!reducedMotion && ref.current) ref.current.rotation.y += delta * 0.025;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#D6AD72"
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function LightRays() {
  return (
    <group position={[0, 3, -6]} rotation={[0.25, 0, -0.15]}>
      {[-3.2, 0, 3.2].map((x, i) => (
        <mesh key={x} position={[x, -1, i * -0.5]} rotation={[0, 0, 0.12 * (i - 1)]}>
          <planeGeometry args={[1.8, 12]} />
          <meshBasicMaterial
            color="#D6AD72"
            transparent
            opacity={0.045}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

function FloatingPolaroid({ photo, index, total, selected, onSelect, reducedMotion }) {
  const groupRef = useRef();
  const angle = (index / total) * Math.PI * 2 + 0.4;
  const radius = 3.1 + (index % 3) * 1.15;
  const sizeScale = index % 3 === 0 ? 1.14 : index % 3 === 1 ? 0.86 : 1.0;
  const base = useMemo(
    () => ({
      x: Math.cos(angle) * radius,
      y: Math.sin(angle * 1.3) * 1.55 + ((index % 3) - 1) * 0.5,
      z: -2.4 + (index % 4) * 1.15,
      rx: ((index % 3) - 1) * 0.09,
      ry: Math.cos(angle) * -0.32,
      rz: ((index % 5) - 2) * 0.055,
      scale: sizeScale,
    }),
    [angle, radius, index, sizeScale]
  );

  useEffect(() => {
    if (!groupRef.current) return;
    const target = selected
      ? { x: 0, y: 0.1, z: 3.1, scale: 1.35, ry: 0, rx: 0, rz: 0 }
      : { x: base.x, y: base.y, z: base.z, scale: base.scale, ry: base.ry, rx: base.rx, rz: base.rz };
    gsap.to(groupRef.current.position, {
      x: target.x,
      y: target.y,
      z: target.z,
      duration: 0.95,
      ease: 'power3.out',
    });
    gsap.to(groupRef.current.rotation, {
      x: target.rx,
      y: target.ry,
      z: target.rz,
      duration: 0.95,
      ease: 'power3.out',
    });
    gsap.to(groupRef.current.scale, {
      x: target.scale,
      y: target.scale,
      z: target.scale,
      duration: 0.95,
      ease: 'power3.out',
    });
  }, [selected, base]);

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion || selected) return;
    const t = clock.getElapsedTime();
    groupRef.current.position.y = base.y + Math.sin(t * 0.55 + index * 1.4) * 0.14;
    groupRef.current.rotation.z = base.rz + Math.sin(t * 0.35 + index) * 0.02;
  });

  return (
    <group
      ref={groupRef}
      position={[base.x, base.y, base.z]}
      rotation={[base.rx, base.ry, base.rz]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(selected ? null : photo);
      }}
    >
      <PhotoCard3D url={photo.dataUrl} width={1.28} height={1.62} hovered={selected} />
    </group>
  );
}

function HeroGlassCube({ photo, reducedMotion }) {
  const cubeRef = useRef();
  useFrame(({ clock }) => {
    if (cubeRef.current && !reducedMotion) {
      const t = clock.getElapsedTime();
      cubeRef.current.rotation.y = t * 0.28;
      cubeRef.current.rotation.x = Math.sin(t * 0.4) * 0.18;
    }
  });
  if (!photo) return null;
  return (
    <group ref={cubeRef} position={[0, 0.1, -3.2]}>
      <mesh>
        <boxGeometry args={[1.35, 1.35, 1.35]} />
        <meshPhysicalMaterial
          color="#F5EBDD"
          transmission={0.78}
          thickness={0.35}
          roughness={0.08}
          ior={1.45}
          transparent
          opacity={0.72}
        />
      </mesh>
      <mesh>
        <boxGeometry args={[1.4, 1.4, 1.4]} />
        <meshStandardMaterial color="#D6AD72" wireframe transparent opacity={0.38} />
      </mesh>
      <group scale={0.72}>
        <PhotoCard3D url={photo.dataUrl} width={1.1} height={1.1} />
      </group>
    </group>
  );
}

function GoldLightTrail({ reducedMotion }) {
  const ringRef = useRef();
  useFrame((_, delta) => {
    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z += delta * 0.08;
    }
  });
  return (
    <group ref={ringRef} position={[0, 0, -3.5]} rotation={[0.38, 0.2, 0]}>
      <mesh>
        <torusGeometry args={[4.4, 0.014, 12, 96]} />
        <meshBasicMaterial color="#D6AD72" transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[0.45, 0.3, 0]}>
        <torusGeometry args={[5.1, 0.01, 12, 96]} />
        <meshBasicMaterial color="#9E354B" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function UniverseScene({ photos, dpr, reducedMotion, mobile, onSelectPhoto, selectedId }) {
  const { camera, pointer } = useThree();
  const displayed = useMemo(() => photos.slice(0, mobile ? 6 : 9), [photos, mobile]);

  useFrame(() => {
    if (reducedMotion) return;
    const targetX = selectedId ? pointer.x * 0.25 : pointer.x * 0.85;
    const targetY = selectedId ? pointer.y * 0.2 : pointer.y * 0.55;
    camera.position.x += (targetX - camera.position.x) * 0.035;
    camera.position.y += (targetY - camera.position.y) * 0.035;
    camera.lookAt(0, 0, -1);
  });

  return (
    <>
      <color attach="background" args={['#350B18']} />
      <fog attach="fog" args={['#350B18', 9, 22]} />
      <ParticleField reducedMotion={reducedMotion} />
      <LightRays />
      <GoldLightTrail reducedMotion={reducedMotion} />
      {!mobile && <HeroGlassCube photo={displayed[0]} reducedMotion={reducedMotion} />}
      {displayed.map((photo, i) => (
        <FloatingPolaroid
          key={photo.id || i}
          photo={photo}
          index={i}
          total={displayed.length}
          selected={selectedId === photo.id}
          onSelect={onSelectPhoto}
          reducedMotion={reducedMotion}
        />
      ))}
    </>
  );
}

export default function HeroUniverseScene(props) {
  return (
    <CinematicCanvas
      dpr={props.dpr}
      camera={{ position: [0, 0, 9.2], fov: 44 }}
      className="h-full w-full"
    >
      <UniverseScene {...props} />
    </CinematicCanvas>
  );
}
