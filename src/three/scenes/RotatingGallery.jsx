import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import CinematicCanvas from '../CinematicCanvas';
import PhotoCard3D from '../PhotoCard3D';

const RADIUS = 4.1;

function CarouselItem({ photo, angle, isActive, onSelect }) {
  const ref = useRef();
  const base = useMemo(
    () => ({
      x: Math.sin(angle) * RADIUS,
      y: Math.sin(angle * 2) * 0.22,
      z: Math.cos(angle) * RADIUS - RADIUS + 1.1,
    }),
    [angle]
  );

  useEffect(() => {
    if (!ref.current) return;
    const targetZ = base.z + (isActive ? 1.05 : 0);
    const scale = isActive ? 1.28 : 0.92;
    gsap.to(ref.current.position, { z: targetZ, duration: 0.85, ease: 'power3.out' });
    gsap.to(ref.current.scale, { x: scale, y: scale, z: scale, duration: 0.85, ease: 'power3.out' });
  }, [isActive, base.z]);

  return (
    <group
      ref={ref}
      position={[base.x, base.y, base.z]}
      rotation={[0, angle, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <PhotoCard3D url={photo.dataUrl} width={1.38} height={1.74} hovered={isActive} />
    </group>
  );
}

function CarouselScene({ photos, activeIndex, onSelectIndex, reducedMotion, dpr, mobile }) {
  const { camera } = useThree();
  const groupRef = useRef();
  const displayed = useMemo(() => photos.slice(0, mobile ? 8 : 12), [photos, mobile]);
  const count = displayed.length;
  const step = (Math.PI * 2) / Math.max(count, 1);
  const targetRotation = -activeIndex * step;

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;
    const idleDrift = reducedMotion ? 0 : Math.sin(clock.getElapsedTime() * 0.25) * 0.03;
    const target = targetRotation + idleDrift;
    let diff = target - groupRef.current.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    groupRef.current.rotation.y += diff * Math.min(1, delta * 3.2);
    camera.position.z += ((mobile ? 9.6 : 8.2) - camera.position.z) * 0.04;
    camera.lookAt(0, 0, 0);
  });

  if (!count) return null;

  return (
    <>
      <color attach="background" args={['#350B18']} />
      <fog attach="fog" args={['#350B18', 8, 20]} />
      <group ref={groupRef} rotation={[0, targetRotation, 0]}>
        {displayed.map((photo, i) => (
          <CarouselItem
            key={photo.id || i}
            photo={photo}
            angle={i * step}
            isActive={i === activeIndex}
            onSelect={() => onSelectIndex?.(i)}
          />
        ))}
      </group>
    </>
  );
}

export default function RotatingGalleryScene(props) {
  return (
    <CinematicCanvas
      dpr={props.dpr}
      camera={{ position: [0, 0.3, 8.2], fov: 44 }}
      className="h-full w-full"
    >
      <CarouselScene {...props} />
    </CinematicCanvas>
  );
}
