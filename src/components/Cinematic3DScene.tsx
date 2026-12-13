"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

interface Cinematic3DSceneProps {
  enable3D?: boolean;
  enableParticles?: boolean;
  reducedMotion?: boolean;
  accentColor?: string;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.fallback ? this.props.children : null;
  }
}

function CinemaLensAssembly({
  reducedMotion,
  accentColor,
}: {
  reducedMotion: boolean;
  accentColor: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const focusRingRef = useRef<THREE.Mesh>(null);
  const irisGroupRef = useRef<THREE.Group>(null);
  const hoveredRef = useRef(false);

  const irisBlades = useMemo(() => Array.from({ length: 9 }, (_, i) => i), []);
  const tickMarks = useMemo(() => Array.from({ length: 24 }, (_, i) => i), []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetRotX = reducedMotion
      ? 0.22
      : 0.22 + state.pointer.y * 0.25 + Math.sin(t * 0.4) * 0.06;
    const targetRotY = reducedMotion
      ? -0.32
      : -0.32 + state.pointer.x * 0.35 + Math.cos(t * 0.32) * 0.14;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 3.5)
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      Math.min(1, delta * 3.5)
    );

    if (!reducedMotion && focusRingRef.current) {
      focusRingRef.current.rotation.z += delta * (hoveredRef.current ? 0.55 : 0.18);
    }
    if (!reducedMotion && irisGroupRef.current) {
      irisGroupRef.current.rotation.z =
        Math.sin(t * 0.8) * 0.18 + (hoveredRef.current ? 0.35 : 0);
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, 0.05, 0]}
      scale={1.08}
      onPointerOver={() => {
        hoveredRef.current = true;
      }}
      onPointerOut={() => {
        hoveredRef.current = false;
      }}
    >
      {/* Matte Obsidian Outer Barrel */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.58, 1.46, 1.35, 64, 1, true]} />
        <meshStandardMaterial
          color="#131313"
          metalness={0.86}
          roughness={0.28}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Rear Body Mount */}
      <mesh position={[0, 0, -0.78]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.45, 1.38, 0.32, 64]} />
        <meshStandardMaterial color="#0b0b0b" metalness={0.9} roughness={0.22} />
      </mesh>

      {/* Champagne Gold Primary Bezel Ring */}
      <mesh position={[0, 0, 0.66]}>
        <torusGeometry args={[1.56, 0.055, 24, 96]} />
        <meshStandardMaterial color={accentColor} metalness={0.95} roughness={0.16} />
      </mesh>

      {/* Rotating Gold Focus Ring */}
      <mesh ref={focusRingRef} position={[0, 0, 0.28]}>
        <torusGeometry args={[1.6, 0.04, 20, 96]} />
        <meshStandardMaterial color="#E8D6A3" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* Aperture Scale Tick Markers */}
      <group position={[0, 0, 0.48]}>
        {tickMarks.map((idx) => {
          const angle = (idx / tickMarks.length) * Math.PI * 2;
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 1.59, Math.sin(angle) * 1.59, 0]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[0.07, 0.015, 0.03]} />
              <meshStandardMaterial
                color={idx % 3 === 0 ? "#E8D6A3" : accentColor}
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
          );
        })}
      </group>

      {/* Inner Stepped Baffle */}
      <mesh position={[0, 0, 0.35]}>
        <torusGeometry args={[1.34, 0.09, 24, 72]} />
        <meshStandardMaterial color="#181818" metalness={0.85} roughness={0.35} />
      </mesh>

      {/* Animated 9-Blade Cinema Iris Diaphragm */}
      <group ref={irisGroupRef} position={[0, 0, 0.14]}>
        {irisBlades.map((idx) => {
          const angle = (idx / irisBlades.length) * Math.PI * 2;
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 0.72, Math.sin(angle) * 0.72, 0]}
              rotation={[0, 0, angle + 0.55]}
            >
              <boxGeometry args={[0.72, 0.36, 0.018]} />
              <meshStandardMaterial
                color="#1c1b18"
                metalness={0.78}
                roughness={0.32}
              />
            </mesh>
          );
        })}
      </group>

      {/* Deep Coated Glass Optical Element */}
      <mesh position={[0, 0, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.24, 1.24, 0.08, 64]} />
        <meshPhysicalMaterial
          color="#1e170a"
          metalness={0.18}
          roughness={0.06}
          transmission={0.55}
          thickness={0.6}
          ior={1.55}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Inner Golden Specular Core Ring */}
      <mesh position={[0, 0, 0.31]}>
        <ringGeometry args={[0.56, 0.6, 64]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.55} />
      </mesh>

      {/* Orbiting Accent Cinema Halo */}
      <mesh rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[2.22, 0.012, 16, 128]} />
        <meshStandardMaterial
          color={accentColor}
          metalness={0.95}
          roughness={0.15}
          transparent
          opacity={0.55}
        />
      </mesh>
    </group>
  );
}

function GoldenParticles({
  count = 180,
  reducedMotion,
  accentColor,
}: {
  count?: number;
  reducedMotion: boolean;
  accentColor: string;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic golden spiral / cinema dust distribution
      const angle = i * 2.39996;
      const radius = 2.2 + ((i * 7) % 100) * 0.055;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = (((i * 19) % 100) / 100 - 0.5) * 6.5;
      arr[i * 3 + 2] = Math.sin(angle) * radius - 1.5;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y += delta * 0.035;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.08,
      delta * 1.5
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={accentColor}
        size={0.045}
        transparent
        opacity={0.72}
        sizeAttenuation
      />
    </points>
  );
}

export function Cinematic3DScene({
  enable3D = true,
  enableParticles = true,
  reducedMotion = false,
  accentColor = "#C9A44C",
}: Cinematic3DSceneProps) {
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    if (!enable3D) return;
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (gl) setWebglReady(true);
    } catch {
      setWebglReady(false);
    }
  }, [enable3D]);

  if (!enable3D || !webglReady) {
    return (
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25">
        <div className="h-[440px] w-[440px] rounded-full border border-[#C9A44C]/30 bg-[radial-gradient(circle,rgba(201,164,76,0.18)_0%,transparent_70%)]" />
      </div>
    );
  }

  return (
    <WebGLErrorBoundary fallback={null}>
      <div
        className="pointer-events-auto absolute inset-0 z-[1] opacity-85"
        aria-hidden="true"
      >
        <Canvas
          camera={{ position: [0, 0, 5.4], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[4, 5, 5]} intensity={2.4} color="#FFF3D1" />
          <directionalLight position={[-5, -3, 3]} intensity={1.1} color={accentColor} />
          <pointLight position={[0, 0, 3.2]} intensity={1.8} color="#E8D6A3" />

          <CinemaLensAssembly
            reducedMotion={reducedMotion}
            accentColor={accentColor}
          />
          {enableParticles && (
            <GoldenParticles
              reducedMotion={reducedMotion}
              accentColor={accentColor}
            />
          )}
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
