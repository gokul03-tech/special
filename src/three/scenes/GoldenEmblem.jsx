import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import CinematicCanvas from '../CinematicCanvas';
import PhotoCard3D from '../PhotoCard3D';

function EmblemRings() {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.18;
      ref.current.rotation.x += delta * 0.06;
    }
  });
  return (
    <group ref={ref}>
      <mesh rotation={[0.55, 0, 0]}>
        <torusGeometry args={[2.2, 0.03, 12, 96]} />
        <meshStandardMaterial color="#D6AD72" metalness={0.9} roughness={0.2} emissive="#D6AD72" emissiveIntensity={0.35} />
      </mesh>
      <mesh rotation={[-0.45, 0.5, 0]}>
        <torusGeometry args={[2.55, 0.02, 12, 96]} />
        <meshStandardMaterial color="#F5EBDD" metalness={0.7} roughness={0.25} emissive="#D6AD72" emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
}

function EmblemContent({ photos, mobile }) {
  const visible = (photos || []).slice(0, 3);
  return (
    <>
      <color attach="background" args={['#350B18']} />
      <fog attach="fog" args={['#350B18', 8, 16]} />
      <EmblemRings />
      {visible.map((photo, i) => (
        <Float key={photo.id || i} speed={1.1 + i * 0.25} rotationIntensity={0.15} floatIntensity={0.3}>
          <group
            position={[(i - 1) * (mobile ? 1.75 : 2.35), i === 1 ? 0.35 : -0.15, i === 1 ? 0.4 : -0.4]}
            rotation={[0, (1 - i) * 0.25, (1 - i) * 0.08]}
            scale={i === 1 ? (mobile ? 0.78 : 0.95) : (mobile ? 0.62 : 0.76)}
          >
            <PhotoCard3D url={photo.dataUrl} width={1.15} height={1.45} />
          </group>
        </Float>
      ))}
    </>
  );
}

export default function GoldenEmblemScene(props) {
  return (
    <CinematicCanvas
      dpr={props.dpr}
      camera={{ position: [0, 0.3, props.mobile ? 8.2 : 6.6], fov: 44 }}
      className="h-full w-full"
    >
      <EmblemContent {...props} />
    </CinematicCanvas>
  );
}
