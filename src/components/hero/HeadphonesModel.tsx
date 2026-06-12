"use client";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Environment, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { Group, Mesh, MeshStandardMaterial } from "three";

interface HeadphonesModelProps {
  color?: string;
  accentColor?: string;
  rotation?: [number, number, number];
}

export function HeadphonesModel({ color = "#0a0a0f", accentColor = "#8b5cf6", rotation }: HeadphonesModelProps) {
  const group = useRef<Group>(null);
  const leftCan = useRef<Mesh>(null);
  const rightCan = useRef<Mesh>(null);
  const headbandRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    if (!rotation) {
      group.current.rotation.y += delta * 0.15;
    }
  });

  const matteBlack = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#1a1a1a",
    metalness: 0.3,
    roughness: 0.8,
  }), []);

  const glossyBlack = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#0a0a0a",
    metalness: 0.6,
    roughness: 0.2,
  }), []);

  const accentMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: accentColor,
    metalness: 0.4,
    roughness: 0.3,
  }), [accentColor]);

  const cushionMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#1a1a1a",
    metalness: 0.05,
    roughness: 0.95,
  }), []);

  const goldMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#b8860b",
    metalness: 0.8,
    roughness: 0.2,
  }), []);

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.8}>
      <group ref={group} position={[0, -0.2, 0]}>
        {/* Headband outer arc */}
        <mesh position={[0, 0.35, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.22, 0.025, 16, 32, Math.PI]} />
          <primitive object={glossyBlack} />
        </mesh>

        {/* Headband inner cushion */}
        <mesh position={[0, 0.3, 0.02]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.19, 0.015, 16, 32, Math.PI]} />
          <primitive object={cushionMat} />
        </mesh>

        {/* Headband extension left */}
        <mesh position={[-0.18, 0.15, 0]} rotation={[0, 0, -0.15]}>
          <boxGeometry args={[0.02, 0.2, 0.025]} />
          <primitive object={glossyBlack} />
        </mesh>

        {/* Headband extension right */}
        <mesh position={[0.18, 0.15, 0]} rotation={[0, 0, 0.15]}>
          <boxGeometry args={[0.02, 0.2, 0.025]} />
          <primitive object={glossyBlack} />
        </mesh>

        {/* Left ear cup outer */}
        <group position={[-0.2, -0.05, 0]}>
          <mesh ref={leftCan} rotation={[0, 0.1, 0.1]}>
            <cylinderGeometry args={[0.08, 0.09, 0.06, 32]} />
            <primitive object={glossyBlack} />
          </mesh>
          {/* Left ear cup accent ring */}
          <mesh position={[0, 0, 0.035]} rotation={[0, 0.1, 0.1]}>
            <torusGeometry args={[0.075, 0.008, 16, 32]} />
            <primitive object={accentMat} />
          </mesh>
          {/* Left ear cup cushion */}
          <mesh position={[0.005, 0, -0.025]} rotation={[0, 0.1, 0.1]}>
            <cylinderGeometry args={[0.085, 0.09, 0.03, 32]} />
            <primitive object={cushionMat} />
          </mesh>
          {/* Left driver grill */}
          <mesh position={[0, 0, 0.04]} rotation={[0, 0.1, 0.1]}>
            <circleGeometry args={[0.05, 24]} />
            <meshStandardMaterial color="#111" metalness={0.2} roughness={0.9} />
          </mesh>
          {/* Gold logo dot */}
          <mesh position={[0.04, 0.04, 0.042]} rotation={[0, 0.1, 0.1]}>
            <sphereGeometry args={[0.008, 8, 8]} />
            <primitive object={goldMat} />
          </mesh>
        </group>

        {/* Right ear cup outer */}
        <group position={[0.2, -0.05, 0]}>
          <mesh ref={rightCan} rotation={[0, -0.1, -0.1]}>
            <cylinderGeometry args={[0.08, 0.09, 0.06, 32]} />
            <primitive object={glossyBlack} />
          </mesh>
          {/* Right ear cup accent ring */}
          <mesh position={[0, 0, 0.035]} rotation={[0, -0.1, -0.1]}>
            <torusGeometry args={[0.075, 0.008, 16, 32]} />
            <primitive object={accentMat} />
          </mesh>
          {/* Right ear cup cushion */}
          <mesh position={[-0.005, 0, -0.025]} rotation={[0, -0.1, -0.1]}>
            <cylinderGeometry args={[0.085, 0.09, 0.03, 32]} />
            <primitive object={cushionMat} />
          </mesh>
          {/* Right driver grill */}
          <mesh position={[0, 0, 0.04]} rotation={[0, -0.1, -0.1]}>
            <circleGeometry args={[0.05, 24]} />
            <meshStandardMaterial color="#111" metalness={0.2} roughness={0.9} />
          </mesh>
          {/* Gold logo dot */}
          <mesh position={[0.04, 0.04, 0.042]} rotation={[0, -0.1, -0.1]}>
            <sphereGeometry args={[0.008, 8, 8]} />
            <primitive object={goldMat} />
          </mesh>
        </group>

        {/* Hinge left */}
        <mesh position={[-0.185, 0.08, 0]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.025, 12]} />
          <primitive object={glossyBlack} />
        </mesh>

        {/* Hinge right */}
        <mesh position={[0.185, 0.08, 0]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.025, 12]} />
          <primitive object={glossyBlack} />
        </mesh>

        {/* Connection arc left */}
        <mesh position={[-0.12, 0.16, 0]} rotation={[0, 0, -0.3]}>
          <boxGeometry args={[0.06, 0.015, 0.02]} />
          <primitive object={glossyBlack} />
        </mesh>

        {/* Connection arc right */}
        <mesh position={[0.12, 0.16, 0]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.06, 0.015, 0.02]} />
          <primitive object={glossyBlack} />
        </mesh>

        {/* Subtle glow spheres around ear cups */}
        <mesh position={[-0.2, -0.05, 0.07]}>
          <sphereGeometry args={[0.005, 8, 8]} />
          <meshBasicMaterial color={accentColor} transparent opacity={0.6} />
        </mesh>
        <mesh position={[0.2, -0.05, 0.07]}>
          <sphereGeometry args={[0.005, 8, 8]} />
          <meshBasicMaterial color={accentColor} transparent opacity={0.6} />
        </mesh>
      </group>
    </Float>
  );
}
