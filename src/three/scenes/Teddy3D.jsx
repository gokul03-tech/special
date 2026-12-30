import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import CinematicCanvas from '../CinematicCanvas';

function TeddyMesh({ isJumping, isWaving, reducedMotion }) {
  const rootRef = useRef();
  const rightArmRef = useRef();
  const headRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (rootRef.current && !reducedMotion) {
      if (isJumping) {
        rootRef.current.position.y = Math.abs(Math.sin(t * 7)) * 0.55;
        rootRef.current.rotation.y = Math.sin(t * 4) * 0.18;
      } else {
        rootRef.current.position.y = Math.sin(t * 1.8) * 0.08;
        rootRef.current.rotation.y = Math.sin(t * 0.7) * 0.12;
      }
    }
    if (rightArmRef.current && !reducedMotion) {
      rightArmRef.current.rotation.z = isWaving
        ? -0.45 + Math.sin(t * 4.5) * 0.42
        : -0.25 + Math.sin(t * 2) * 0.12;
    }
    if (headRef.current && !reducedMotion) {
      headRef.current.rotation.z = Math.sin(t * 1.3) * 0.06;
    }
  });

  const furColor = '#C69458';
  const creamColor = '#F5EBDD';
  const bowRed = '#9E354B';
  const goldColor = '#D6AD72';

  return (
    <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={0.08} floatIntensity={0.25}>
      <group ref={rootRef} position={[0, -0.35, 0]} scale={1.08}>
        {/* Torso */}
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.78, 32, 32]} />
          <meshStandardMaterial color={furColor} roughness={0.88} metalness={0.02} />
        </mesh>
        {/* Cream Tummy */}
        <mesh position={[0, -0.02, 0.46]} scale={[0.78, 0.88, 0.55]}>
          <sphereGeometry args={[0.62, 28, 28]} />
          <meshStandardMaterial color={creamColor} roughness={0.92} />
        </mesh>

        {/* Feet */}
        {[-0.44, 0.44].map((x, idx) => (
          <group key={idx} position={[x, -0.72, 0.32]} rotation={[0.25, x > 0 ? -0.2 : 0.2, 0]}>
            <mesh castShadow>
              <sphereGeometry args={[0.28, 24, 24]} />
              <meshStandardMaterial color={furColor} roughness={0.88} />
            </mesh>
            <mesh position={[0, -0.02, 0.2]} scale={[0.7, 0.7, 0.45]}>
              <sphereGeometry args={[0.22, 20, 20]} />
              <meshStandardMaterial color={creamColor} roughness={0.9} />
            </mesh>
          </group>
        ))}

        {/* Left Arm holding Heart */}
        <group position={[-0.74, 0.16, 0.25]} rotation={[0.3, 0, 0.55]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.2, 0.45, 12, 20]} />
            <meshStandardMaterial color={furColor} roughness={0.88} />
          </mesh>
        </group>

        {/* Right Waving Arm */}
        <group ref={rightArmRef} position={[0.76, 0.32, 0.18]} rotation={[0.15, 0, -0.45]}>
          <mesh position={[0.12, 0.22, 0]} castShadow>
            <capsuleGeometry args={[0.2, 0.48, 12, 20]} />
            <meshStandardMaterial color={furColor} roughness={0.88} />
          </mesh>
          <mesh position={[0.18, 0.48, 0.06]}>
            <sphereGeometry args={[0.14, 20, 20]} />
            <meshStandardMaterial color={creamColor} roughness={0.9} />
          </mesh>
        </group>

        {/* Velvet Red Bow */}
        <group position={[0, 0.62, 0.66]}>
          <mesh position={[-0.22, 0, 0]} rotation={[0, 0, 0.32]} scale={[1.2, 0.72, 0.45]}>
            <sphereGeometry args={[0.18, 20, 20]} />
            <meshStandardMaterial color={bowRed} roughness={0.45} metalness={0.12} />
          </mesh>
          <mesh position={[0.22, 0, 0]} rotation={[0, 0, -0.32]} scale={[1.2, 0.72, 0.45]}>
            <sphereGeometry args={[0.18, 20, 20]} />
            <meshStandardMaterial color={bowRed} roughness={0.45} metalness={0.12} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial color={goldColor} metalness={0.8} roughness={0.22} />
          </mesh>
        </group>

        {/* Ruby Heart held in front */}
        <group position={[-0.28, 0.02, 0.88]} rotation={[0, 0.18, 0.12]}>
          <mesh scale={[1, 1, 0.55]}>
            <sphereGeometry args={[0.24, 24, 24]} />
            <meshPhysicalMaterial
              color={bowRed}
              emissive="#641C32"
              emissiveIntensity={0.25}
              roughness={0.18}
              clearcoat={0.9}
            />
          </mesh>
        </group>

        {/* Head */}
        <group ref={headRef} position={[0, 1.18, 0.05]}>
          <mesh castShadow>
            <sphereGeometry args={[0.68, 32, 32]} />
            <meshStandardMaterial color={furColor} roughness={0.88} />
          </mesh>

          {/* Ears */}
          {[-0.52, 0.52].map((x, idx) => (
            <group key={idx} position={[x, 0.54, -0.05]}>
              <mesh castShadow>
                <sphereGeometry args={[0.26, 24, 24]} />
                <meshStandardMaterial color={furColor} roughness={0.88} />
              </mesh>
              <mesh position={[0, 0, 0.12]} scale={[0.65, 0.65, 0.45]}>
                <sphereGeometry args={[0.22, 20, 20]} />
                <meshStandardMaterial color={creamColor} roughness={0.9} />
              </mesh>
            </group>
          ))}

          {/* Muzzle */}
          <mesh position={[0, -0.14, 0.56]} scale={[1.1, 0.82, 0.72]}>
            <sphereGeometry args={[0.26, 24, 24]} />
            <meshStandardMaterial color={creamColor} roughness={0.9} />
          </mesh>
          {/* Nose */}
          <mesh position={[0, -0.06, 0.75]} scale={[1.25, 0.9, 0.8]}>
            <sphereGeometry args={[0.08, 18, 18]} />
            <meshStandardMaterial color="#350B18" roughness={0.35} />
          </mesh>

          {/* Eyes */}
          {[-0.24, 0.24].map((x, idx) => (
            <group key={idx} position={[x, 0.08, 0.6]}>
              <mesh>
                <sphereGeometry args={[0.075, 18, 18]} />
                <meshStandardMaterial color="#210711" roughness={0.12} metalness={0.1} />
              </mesh>
              <mesh position={[-0.02, 0.025, 0.06]}>
                <sphereGeometry args={[0.022, 12, 12]} />
                <meshBasicMaterial color="#FFFFFF" />
              </mesh>
            </group>
          ))}

          {/* Rosy Cheeks */}
          {[-0.38, 0.38].map((x, idx) => (
            <mesh key={idx} position={[x, -0.09, 0.52]} scale={[1.2, 0.75, 0.4]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial color="#9E354B" roughness={0.8} transparent opacity={0.55} />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}

export default function Teddy3DScene({ isJumping, isWaving, dpr, reducedMotion }) {
  return (
    <CinematicCanvas
      dpr={dpr}
      camera={{ position: [0, 0.35, 5.2], fov: 42 }}
      className="h-full w-full"
    >
      <color attach="background" args={['#350B18']} />
      <fog attach="fog" args={['#350B18', 7, 16]} />
      <TeddyMesh isJumping={isJumping} isWaving={isWaving} reducedMotion={reducedMotion} />
      <Sparkles count={45} scale={6} size={2.2} speed={0.4} color="#D6AD72" opacity={0.75} />
      <ContactShadows position={[0, -1.35, 0]} opacity={0.45} scale={6} blur={2.4} color="#210711" />
    </CinematicCanvas>
  );
}
