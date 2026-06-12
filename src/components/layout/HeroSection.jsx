// src/app/page.js
'use client'; // Required for Next.js 13+ App Router as R3F runs client-side

import heroStyle from "./heroSection.module.css"
import { Canvas, useFrame } from '@react-three/fiber'; // <-- CORRECT IMPORT
import { OrbitControls, Environment, Float, Grid, Sparkles, Html } from '@react-three/drei';
import { useRef } from 'react';
import { EffectComposer } from '@react-three/postprocessing';
import { Fluid } from '@whatisjery/react-fluid-distortion';

// ... (Core, NeonGrid, DigitalDust, and CyberpunkHero components remain exactly as you had them) ...

// Rotating geometric core – the centerpiece
function Core() {
  const meshRef = useRef();

  useFrame((state) => {
    // Optional: add a check to ensure meshRef.current exists
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <torusKnotGeometry args={[1.2, 0.35, 256, 32, 3, 4]} />
        <meshStandardMaterial
          color="#ff00c8ff"
          emissive="#00ffffff"
          emissiveIntensity={1.5}
          roughness={.25}
          metalness={.8}
          wireframe={false}
        />
        {/*<meshStandardMaterial 
          color="#00ffff"
          emissive="#00aaff"
          emissiveIntensity={1.5}
          roughness={0.3}
          metalness={.8}
          wireframe={false}
        />*/}
      </mesh>
    </Float>
  );
}

// Cyberpunk grid ground
function NeonGrid() {
  return (
    <Grid
      args={[20, 20]}
      cellSize={0.5}
      cellThickness={0.5}
      cellColor="#00ffff"
      sectionSize={2}
      sectionThickness={1}
      sectionColor="#ff00ff"
      fadeDistance={15}
      fadeStrength={1}
      followCamera={false}
      position={[0, -2, 0]}
    />
  );
}

// Floating particles / digital dust
function DigitalDust() {
  return (
    <Sparkles
      count={600}
      scale={[10, 10, 10]}
      size={0.1}
      speed={0.4}
      color="#00ffff"
      opacity={0.5}
    />
  );
}

// Main hero component
export default function CyberpunkHero() {
  return (
    <div style={{ height: '100vh', width: '100%', position: 'relative', backgroundColor: '#000' }}>
      {/* Three.js Canvas – 3D Scene */}
      <Canvas
        camera={{ position: [0, 1, 5], fov: 45 }}
        style={{
          background: 'radial-gradient(circle at center, #0a0a2a 0%, #000 100%)',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0
        }}
      >
        {/*<EffectComposer>
          <Fluid />
        </EffectComposer>*/}

        <ambientLight intensity={0.2} />
        <pointLight position={[2, 3, 4]} intensity={0.8} color="#ff00ff" />
        <pointLight position={[-2, 1, 3]} intensity={0.5} color="#00ffff" />

        <NeonGrid />
        <Core />
        <DigitalDust />

        <Html position={[0, 1.5, 0]} center>
          <p className={heroStyle.up_title}>
            Code & Design
          </p>
        </Html>

        {/*<Environment preset="night" />*/}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>

      {/* HTML Overlay – UI elements on top of the canvas */}
      <div className={heroStyle.content}>
        <h1 className={heroStyle.title}>Web Wizard</h1>
        <p className={heroStyle.subtitle}>
          I Build Web Experiences That Don't Just Work — They Wow
        </p>
        <p className={heroStyle.subtitle2}>I'm a web developer who loves solving problems and building digital magic. Let's create something awesome together.</p>
        <button className={heroStyle.btn}
        onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}>
          EXPLORE NOW
        </button>
      </div>
    </div>
  );
}