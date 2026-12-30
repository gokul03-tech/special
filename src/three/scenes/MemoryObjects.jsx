import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RoundedBox, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import CinematicCanvas from '../CinematicCanvas';
import { useCinematicTexture } from '../PhotoCard3D';

function PhotoPlane({ url, args, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const texture = useCinematicTexture(url);
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={args} />
      <meshStandardMaterial map={texture} roughness={0.5} metalness={0.03} />
    </mesh>
  );
}

function GlassFrameObject({ photo, selected, onSelect }) {
  const ref = useRef();
  useEffect(() => {
    if (!ref.current) return;
    gsap.to(ref.current.scale, {
      x: selected ? 1.3 : 1,
      y: selected ? 1.3 : 1,
      z: selected ? 1.3 : 1,
      duration: 0.8,
      ease: 'power3.out',
    });
    gsap.to(ref.current.position, {
      z: selected ? 2.2 : 0,
      duration: 0.8,
      ease: 'power3.out',
    });
  }, [selected]);
  return (
    <Float speed={1.4} rotationIntensity={0.14} floatIntensity={0.35}>
      <group ref={ref} position={[-3.3, 0.2, 0]} onClick={(e) => { e.stopPropagation(); onSelect(photo); }}>
        <RoundedBox args={[1.9, 2.4, 0.1]} radius={0.05} smoothness={3} castShadow>
          <meshPhysicalMaterial
            color="#FFFFFF"
            transmission={0.82}
            thickness={0.25}
            roughness={0.08}
            ior={1.45}
            transparent
            opacity={0.95}
          />
        </RoundedBox>
        <Suspense fallback={null}>
          <PhotoPlane url={photo.dataUrl} args={[1.55, 1.95]} position={[0, 0.1, 0.06]} />
        </Suspense>
        <mesh position={[0, -1.02, 0.06]}>
          <planeGeometry args={[1.2, 0.015]} />
          <meshStandardMaterial color="#D6AD72" metalness={0.7} roughness={0.25} />
        </mesh>
      </group>
    </Float>
  );
}

function PhotoCubeObject({ photo, selected, onSelect }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current && !selected) ref.current.rotation.y += delta * 0.32;
  });
  useEffect(() => {
    if (!ref.current) return;
    gsap.to(ref.current.position, { z: selected ? 2.2 : 0, duration: 0.8, ease: 'power3.out' });
  }, [selected]);
  return (
    <Float speed={1.2} floatIntensity={0.5}>
      <group ref={ref} position={[-1.05, 0.1, 0]} onClick={(e) => { e.stopPropagation(); onSelect(photo); }}>
        <RoundedBox args={[1.55, 1.55, 1.55]} radius={0.06} smoothness={3} castShadow>
          <meshStandardMaterial color="#F5EBDD" roughness={0.75} />
        </RoundedBox>
        <Suspense fallback={null}>
          <PhotoPlane url={photo.dataUrl} args={[1.35, 1.35]} position={[0, 0, 0.79]} />
          <PhotoPlane url={photo.dataUrl} args={[1.35, 1.35]} position={[0, 0, -0.79]} rotation={[0, Math.PI, 0]} />
          <PhotoPlane url={photo.dataUrl} args={[1.35, 1.35]} position={[0.79, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
          <PhotoPlane url={photo.dataUrl} args={[1.35, 1.35]} position={[-0.79, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />
        </Suspense>
        <mesh>
          <boxGeometry args={[1.6, 1.6, 1.6]} />
          <meshStandardMaterial color="#D6AD72" wireframe transparent opacity={0.22} />
        </mesh>
      </group>
    </Float>
  );
}

function GlassGlobeObject({ photo, selected, onSelect }) {
  const ref = useRef();
  useEffect(() => {
    if (!ref.current) return;
    gsap.to(ref.current.position, { z: selected ? 2.2 : 0, duration: 0.8, ease: 'power3.out' });
  }, [selected]);
  return (
    <Float speed={1.3} floatIntensity={0.4}>
      <group ref={ref} position={[1.2, 0.2, 0]} onClick={(e) => { e.stopPropagation(); onSelect(photo); }}>
        <mesh castShadow>
          <sphereGeometry args={[1.12, 40, 40]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transmission={0.92}
            thickness={0.4}
            roughness={0.05}
            ior={1.5}
            transparent
            opacity={0.85}
          />
        </mesh>
        <Suspense fallback={null}>
          <PhotoPlane url={photo.dataUrl} args={[1.25, 1.55]} position={[0, 0, 0]} />
        </Suspense>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.14, 0.035, 12, 64]} />
          <meshStandardMaterial color="#D6AD72" metalness={0.8} roughness={0.22} />
        </mesh>
        <mesh position={[0, -1.35, 0]}>
          <cylinderGeometry args={[0.32, 0.42, 0.18, 24]} />
          <meshStandardMaterial color="#D6AD72" metalness={0.75} roughness={0.28} />
        </mesh>
      </group>
    </Float>
  );
}

function MemoryBoxObject({ photo, selected, onSelect }) {
  const ref = useRef();
  useEffect(() => {
    if (!ref.current) return;
    gsap.to(ref.current.position, { z: selected ? 2.2 : 0, duration: 0.8, ease: 'power3.out' });
  }, [selected]);
  return (
    <Float speed={1.1} floatIntensity={0.3}>
      <group ref={ref} position={[3.4, -0.1, 0]} onClick={(e) => { e.stopPropagation(); onSelect(photo); }}>
        <RoundedBox args={[1.8, 1.15, 1.4]} radius={0.06} smoothness={3} castShadow>
          <meshStandardMaterial color="#641C32" roughness={0.58} metalness={0.12} />
        </RoundedBox>
        <RoundedBox args={[1.86, 0.16, 1.46]} radius={0.04} smoothness={2} position={[0, 0.6, 0]} castShadow>
          <meshStandardMaterial color="#D6AD72" roughness={0.28} metalness={0.72} />
        </RoundedBox>
        <mesh position={[0, 0, 0.72]}>
          <boxGeometry args={[0.42, 0.42, 0.05]} />
          <meshStandardMaterial color="#D6AD72" metalness={0.8} roughness={0.2} />
        </mesh>
        <Suspense fallback={null}>
          <PhotoPlane url={photo.dataUrl} args={[1.1, 1.35]} position={[0, 1.28, 0]} rotation={[-0.12, 0, 0.06]} />
        </Suspense>
      </group>
    </Float>
  );
}

function ObjectsScene({ photos, dpr, mobile, onSelectPhoto, selectedId, reducedMotion }) {
  const { camera } = useThree();
  const items = useMemo(() => photos.slice(0, 4), [photos]);

  useFrame(() => {
    camera.lookAt(0, 0, 0);
  });

  if (items.length < 4) return null;

  return (
    <>
      <color attach="background" args={['#350B18']} />
      <fog attach="fog" args={['#350B18', 10, 22]} />
      <GlassFrameObject photo={items[0]} selected={selectedId === items[0].id} onSelect={onSelectPhoto} />
      <PhotoCubeObject photo={items[1]} selected={selectedId === items[1].id} onSelect={onSelectPhoto} />
      <GlassGlobeObject photo={items[2]} selected={selectedId === items[2].id} onSelect={onSelectPhoto} />
      <MemoryBoxObject photo={items[3]} selected={selectedId === items[3].id} onSelect={onSelectPhoto} />
      <ContactShadows position={[0, -2, 0]} opacity={0.38} scale={14} blur={2.4} far={4} color="#350B18" />
    </>
  );
}

export default function MemoryObjectsScene(props) {
  return (
    <CinematicCanvas
      dpr={props.dpr}
      shadows
      camera={{ position: [0, 0.6, props.mobile ? 11.5 : 9.2], fov: 44 }}
      className="h-full w-full"
    >
      <ObjectsScene {...props} />
    </CinematicCanvas>
  );
}
