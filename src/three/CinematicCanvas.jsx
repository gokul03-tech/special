import React, { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {}

  render() {
    if (this.state.failed) return this.props.fallback || null;
    return this.props.children;
  }
}

export function CinematicLighting({ warm = false }) {
  return (
    <>
      <ambientLight intensity={warm ? 0.9 : 0.55} color={warm ? '#F5EBDD' : '#9E354B'} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={warm ? 1.6 : 1.9}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <spotLight
        position={[-6, 4, -4]}
        angle={0.7}
        penumbra={0.9}
        intensity={2.2}
        color="#D6AD72"
      />
      <pointLight position={[0, -3, 5]} intensity={0.5} color="#641C32" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2} color="#FFFFFF" position={[0, 5, 4]} scale={[10, 4, 1]} />
        <Lightformer form="circle" intensity={1.6} color="#D6AD72" position={[-6, 2, -4]} scale={5} />
        <Lightformer form="rect" intensity={1.2} color="#641C32" position={[6, -2, 2]} scale={[8, 6, 1]} />
      </Environment>
    </>
  );
}

export default function CinematicCanvas({
  children,
  dpr = [1, 1.75],
  camera = { position: [0, 0, 8], fov: 42 },
  fallback = null,
  shadows = false,
  className = '',
}) {
  return (
    <CanvasErrorBoundary fallback={fallback}>
      <Canvas
        className={className}
        dpr={dpr}
        shadows={shadows}
        camera={camera}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
      >
        <Suspense fallback={null}>
          <CinematicLighting />
          {children}
        </Suspense>
      </Canvas>
    </CanvasErrorBoundary>
  );
}
