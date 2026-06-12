"use client";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows, AdaptiveDpr } from "@react-three/drei";
import { Suspense, useMemo } from "react";
import { HeadphonesModel } from "./HeadphonesModel";
import { ParticleField } from "./ParticleField";

interface Hero3DSceneProps {
  color?: string;
  accentColor?: string;
}

function Scene({ color, accentColor }: Hero3DSceneProps) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} castShadow />
      <directionalLight position={[-3, 2, -3]} intensity={0.8} />
      <directionalLight position={[0, -2, 4]} intensity={0.3} />
      <spotLight position={[2, 3, 4]} angle={0.3} penumbra={0.8} intensity={0.5} color="#8b5cf6" />
      <spotLight position={[-2, -1, 3]} angle={0.4} penumbra={0.8} intensity={0.3} color="#f472b6" />

      <Suspense fallback={null}>
        <HeadphonesModel color={color || "#0a0a0f"} accentColor={accentColor || "#8b5cf6"} />
        <ParticleField count={150} />
        <ContactShadows
          position={[0, -0.5, 0]}
          opacity={0.4}
          scale={3}
          blur={2.5}
          far={1}
          color="#000"
        />
        <Environment preset="night" />
      </Suspense>
      <AdaptiveDpr pixelated />
    </>
  );
}

export function Hero3D({ color, accentColor }: Hero3DSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 1.8], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, toneMapping: 3, toneMappingExposure: 1.2 }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <Scene color={color} accentColor={accentColor} />
    </Canvas>
  );
}
