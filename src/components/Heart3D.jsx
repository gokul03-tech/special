import React, { Component, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function SculptedHeartMesh({ isCelebrating = false }) {
  const meshRef = useRef(null);

  const geometry = useMemo(() => {
    const x = 0;
    const y = 0;
    const shape = new THREE.Shape();
    shape.moveTo(x + 0.5, y + 0.5);
    shape.bezierCurveTo(x + 0.5, y + 0.5, x + 0.4, y, x, y);
    shape.bezierCurveTo(x - 0.6, y, x - 0.6, y + 0.7, x - 0.6, y + 0.7);
    shape.bezierCurveTo(x - 0.6, y + 1.1, x - 0.3, y + 1.54, x + 0.5, y + 1.9);
    shape.bezierCurveTo(x + 1.2, y + 1.54, x + 1.6, y + 1.1, x + 1.6, y + 0.7);
    shape.bezierCurveTo(x + 1.6, y + 0.7, x + 1.6, y, x + 1.0, y);
    shape.bezierCurveTo(x + 0.7, y, x + 0.5, y + 0.5, x + 0.5, y + 0.5);

    const extrudeSettings = {
      depth: 0.46,
      bevelEnabled: true,
      bevelSegments: 10,
      steps: 2,
      bevelSize: 0.18,
      bevelThickness: 0.18,
    };

    const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geo.center();
    geo.rotateZ(Math.PI);
    return geo;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = Math.sin(t * (isCelebrating ? 1.5 : 0.65)) * 0.45 + state.pointer.x * 0.45;
    meshRef.current.rotation.x = Math.cos(t * 0.5) * 0.12 - state.pointer.y * 0.25;
    // Realistic lub-dub heartbeat rhythm
    const beat = Math.pow(Math.max(0, Math.sin(t * (isCelebrating ? 4.2 : 2.4))), 4) * 0.09;
    const baseScale = isCelebrating ? 1.26 : 1.18;
    meshRef.current.scale.setScalar((1 + beat) * baseScale);
  });

  return (
    <Float speed={isCelebrating ? 3.2 : 2} rotationIntensity={0.25} floatIntensity={0.55}>
      <mesh ref={meshRef} geometry={geometry} castShadow>
        <meshPhysicalMaterial
          color="#9E354B"
          emissive="#641C32"
          emissiveIntensity={0.35}
          roughness={0.1}
          metalness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.05}
          reflectivity={1}
        />
        <group rotation={[0, 0, -0.55]} position={[0, 0, 0.35]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.045, 0.045, 3.2, 16]} />
            <meshStandardMaterial color="#D6AD72" metalness={0.92} roughness={0.16} />
          </mesh>
          <mesh position={[1.62, 0, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[0.18, 0.42, 4]} />
            <meshStandardMaterial color="#D6AD72" metalness={0.92} roughness={0.16} />
          </mesh>
          <mesh position={[-1.62, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.18, 0.04, 8, 24]} />
            <meshStandardMaterial color="#D6AD72" metalness={0.92} roughness={0.16} />
          </mesh>
        </group>
      </mesh>
    </Float>
  );
}

function FallbackHeart() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="animate-float-slow rounded-full bg-gradient-to-br from-blush via-rose/40 to-lavender p-10 shadow-glow border border-white/70">
        <svg className="h-28 w-28 text-rose drop-shadow-md" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>
    </div>
  );
}

export default function Heart3D({ className = 'h-[320px] sm:h-[380px] w-full' }) {
  return (
    <div className={`relative ${className}`} aria-label="Interactive floating 3D heart">
      <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-blush/70 via-lavender/50 to-rose/40 blur-3xl" />
      <WebGLErrorBoundary fallback={<FallbackHeart />}>
        <Canvas
          camera={{ position: [0, 0, 4.6], fov: 42 }}
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.95} color="#F5EBDD" />
          <directionalLight position={[4, 5, 6]} intensity={2.1} color="#FFF4DF" />
          <pointLight position={[-4, -3, 3]} intensity={1.4} color="#9E354B" />
          <pointLight position={[2, -2, -2]} intensity={0.9} color="#D6AD72" />
          <SculptedHeartMesh />
          <Sparkles
            count={42}
            scale={4.5}
            size={2.6}
            speed={0.45}
            opacity={0.85}
            color="#D6AD72"
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
