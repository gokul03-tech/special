import React, { useEffect, useMemo, useRef, useState, Suspense } from 'react';
import { useThree } from '@react-three/fiber';
import { RoundedBox, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import CinematicCanvas from '../CinematicCanvas';
import { useCinematicTexture } from '../PhotoCard3D';

function AlbumPageTexture({ url, position, rotation = [0, 0, 0], width = 2.6, height = 3.3 }) {
  const texture = useCinematicTexture(url);
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial map={texture} roughness={0.55} metalness={0.02} />
      </mesh>
      <mesh position={[0, -height / 2 - 0.14, 0.002]}>
        <planeGeometry args={[width * 0.65, 0.012]} />
        <meshStandardMaterial color="#D6AD72" roughness={0.3} metalness={0.65} />
      </mesh>
    </group>
  );
}

function PhotoSurface({ url, z = 0 }) {
  return (
    <Suspense fallback={<mesh><planeGeometry args={[2.6, 3.3]} /><meshStandardMaterial color="#641C32" /></mesh>}>
      <AlbumPageTexture url={url} position={[0, 0, z]} />
    </Suspense>
  );
}

function ScrapbookScene({ photos, activeIndex, reducedMotion, dpr, mobile }) {
  const { camera } = useThree();
  const turningRef = useRef();
  const displayed = useMemo(() => photos.slice(0, 10), [photos]);
  const safeIndex = Math.min(activeIndex, Math.max(displayed.length - 1, 0));
  const current = displayed[safeIndex];
  const previous = displayed[Math.max(safeIndex - 1, 0)];
  const [flipCount, setFlipCount] = useState(0);

  useEffect(() => {
    camera.position.set(0, mobile ? 4.2 : 3.2, mobile ? 8.6 : 7.2);
    camera.lookAt(0, 0, 0);
  }, [camera, mobile]);

  useEffect(() => {
    const g = turningRef.current;
    if (!g || !current || reducedMotion) return;
    setFlipCount((c) => c + 1);
    g.visible = true;
    g.rotation.y = 0;
    const tween = gsap.to(g.rotation.y, {
      value: -Math.PI,
      duration: 0.95,
      ease: 'power2.inOut',
      onComplete: () => {
        g.visible = false;
      },
    });
    return () => tween.kill();
  }, [safeIndex, reducedMotion, current]);

  if (!current || !previous) return null;

  return (
    <>
      <color attach="background" args={['#350B18']} />
      <fog attach="fog" args={['#350B18', 10, 22]} />
      <group rotation={[-0.28, 0, 0]} position={[0, -0.2, 0]}>
        <RoundedBox args={[6.5, 4.3, 0.16]} radius={0.06} smoothness={3} position={[0, 0, -0.16]} castShadow receiveShadow>
          <meshStandardMaterial color="#641C32" roughness={0.65} metalness={0.15} />
        </RoundedBox>
        <RoundedBox args={[6.25, 4.08, 0.05]} radius={0.04} smoothness={2} position={[0, 0, -0.03]} receiveShadow>
          <meshStandardMaterial color="#F5EBDD" roughness={0.86} metalness={0.02} />
        </RoundedBox>
        <mesh position={[0, 0, 0.01]}>
          <boxGeometry args={[0.07, 4.08, 0.07]} />
          <meshStandardMaterial color="#D6AD72" roughness={0.28} metalness={0.72} />
        </mesh>

        <group position={[-1.55, 0, 0.03]}>
          <PhotoSurface key={`left-${safeIndex}-${flipCount}`} url={previous.dataUrl} />
        </group>
        <group position={[1.55, 0, 0.03]}>
          <PhotoSurface key={`right-${safeIndex}`} url={current.dataUrl} />
        </group>

        <group ref={turningRef} position={[0, 0, 0.06]}>
          <group position={[1.55, 0, 0]}>
            <PhotoSurface key={`turn-front-${safeIndex}`} url={previous.dataUrl} />
            <group rotation={[0, Math.PI, 0]}>
              <PhotoSurface key={`turn-back-${safeIndex}`} url={current.dataUrl} />
            </group>
          </group>
        </group>
      </group>
      <ContactShadows position={[0, -2.6, 0]} opacity={0.4} scale={12} blur={2.5} far={4} color="#350B18" />
    </>
  );
}

export default function Scrapbook3DScene(props) {
  return (
    <CinematicCanvas
      dpr={props.dpr}
      shadows
      camera={{ position: [0, 3.2, 7.2], fov: 42 }}
      className="h-full w-full"
    >
      <ScrapbookScene {...props} />
    </CinematicCanvas>
  );
}
