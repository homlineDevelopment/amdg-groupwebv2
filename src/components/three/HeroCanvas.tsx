"use client";
/**
 * React Three Fiber hero scene: floating glass and wireframe nodes in brand
 * colours. The group eases toward the pointer (mouse parallax) and travels
 * deeper into the scene as the page scrolls. `lite` uses fewer nodes and a lower
 * pixel ratio for phones. Loaded client-only via HeroBackground.
 */
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

interface NodeSpec {
  position: [number, number, number];
  scale: number;
  kind: 0 | 1 | 2 | 3;
  color: string;
  wire: boolean;
  speed: number;
}

/** Deterministic pseudo-random so the layout is stable between renders. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeNodes(count: number): NodeSpec[] {
  const rand = rng(42);
  const colors = ["#800020", "#6a0d1b", "#a3153a", "#f59e0b", "#ffffff"];
  return Array.from({ length: count }, (_, i) => ({
    position: [(rand() - 0.5) * 11, (rand() - 0.5) * 6.5, -rand() * 7 - 0.5] as [number, number, number],
    scale: 0.25 + rand() * 0.75,
    kind: (i % 4) as 0 | 1 | 2 | 3,
    color: colors[Math.floor(rand() * colors.length)],
    wire: i % 3 === 0,
    speed: 0.6 + rand() * 1.2,
  }));
}

function Geometry({ kind }: { kind: NodeSpec["kind"] }) {
  switch (kind) {
    case 0:
      return <icosahedronGeometry args={[1, 0]} />;
    case 1:
      return <octahedronGeometry args={[1, 0]} />;
    case 2:
      return <torusGeometry args={[0.8, 0.28, 12, 28]} />;
    default:
      return <dodecahedronGeometry args={[1, 0]} />;
  }
}

function Node({ spec }: { spec: NodeSpec }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += dt * 0.25 * spec.speed;
    mesh.current.rotation.y += dt * 0.35 * spec.speed;
  });
  return (
    <Float speed={spec.speed} rotationIntensity={0.4} floatIntensity={1.2} position={spec.position}>
      <mesh ref={mesh} scale={spec.scale}>
        <Geometry kind={spec.kind} />
        {spec.wire ? (
          <meshBasicMaterial color={spec.color} wireframe transparent opacity={0.55} />
        ) : (
          <meshPhysicalMaterial
            color={spec.color}
            metalness={0.55}
            roughness={0.18}
            clearcoat={1}
            transparent
            opacity={0.62}
          />
        )}
      </mesh>
    </Float>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const damp = 1 - Math.exp(-dt * 3);
    // Mouse parallax: rotate and drift toward the pointer.
    g.rotation.y += (state.pointer.x * 0.35 - g.rotation.y) * damp;
    g.rotation.x += (-state.pointer.y * 0.2 - g.rotation.x) * damp;
    // Scroll depth: push the whole cluster toward the camera and lift it.
    const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 2);
    g.position.z += (scroll * 2.4 - g.position.z) * damp;
    g.position.y += (scroll * 0.8 - g.position.y) * damp;
  });
  return <group ref={group}>{children}</group>;
}

export default function HeroCanvas({ lite, active }: { lite: boolean; active: boolean }) {
  const nodes = useMemo(() => makeNodes(lite ? 9 : 18), [lite]);
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 55 }}
      gl={{ antialias: !lite, alpha: true, powerPreference: lite ? "low-power" : "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} color="#fff1d6" />
      <pointLight position={[-5, -2, 2]} intensity={25} color="#a3153a" />
      <pointLight position={[5, 3, -2]} intensity={14} color="#f59e0b" />
      <Rig>
        {nodes.map((n, i) => (
          <Node key={i} spec={n} />
        ))}
      </Rig>
    </Canvas>
  );
}
