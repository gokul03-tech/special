import React, { Suspense, useMemo } from 'react';
import * as THREE from 'three';
import { useTexture, RoundedBox } from '@react-three/drei';

export function useCinematicTexture(url) {
  const texture = useTexture(url);
  useMemo(() => {
    if (!texture) return;
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);
  return texture;
}

function PolaroidMesh({ url, width = 1.5, height = 1.95, onClick, hovered }) {
  const texture = useCinematicTexture(url);
  const frameW = width;
  const frameH = height + 0.38;
  const photoH = height;

  return (
    <group onClick={onClick} onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = 'auto'; }}>
      <RoundedBox args={[frameW, frameH, 0.055]} radius={0.035} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial color="#F5EBDD" roughness={0.78} metalness={0.02} />
      </RoundedBox>
      <mesh position={[0, 0.17, 0.031]}>
        <planeGeometry args={[frameW - 0.14, photoH]} />
        <meshStandardMaterial map={texture} roughness={0.52} metalness={0.03} />
      </mesh>
      <mesh position={[0, 0.17, 0.033]}>
        <planeGeometry args={[frameW - 0.14, photoH]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={hovered ? 0.1 : 0.04}
          roughness={0.08}
          metalness={0}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, -frameH / 2 + 0.14, 0.031]}>
        <planeGeometry args={[frameW - 0.36, 0.012]} />
        <meshStandardMaterial color="#D6AD72" roughness={0.3} metalness={0.65} />
      </mesh>
      <RoundedBox args={[frameW + 0.02, frameH + 0.02, 0.02]} radius={0.04} smoothness={2} position={[0, 0, -0.012]}>
        <meshStandardMaterial color="#D6AD72" roughness={0.32} metalness={0.7} />
      </RoundedBox>
    </group>
  );
}

export default function PhotoCard3D({ url, fallbackColor = '#641C32', ...props }) {
  return (
    <Suspense
      fallback={
        <mesh>
          <boxGeometry args={[1.5, 2.3, 0.06]} />
          <meshStandardMaterial color={fallbackColor} roughness={0.6} />
        </mesh>
      }
    >
      <PolaroidMesh url={url} {...props} />
    </Suspense>
  );
}
