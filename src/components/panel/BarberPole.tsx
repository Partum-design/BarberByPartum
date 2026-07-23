"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

// Textura generada en canvas: franjas diagonales rojo/blanco/azul, el trío
// clásico del poste de barbería — el giro sobre el eje vertical crea la
// ilusión de que las franjas suben, el efecto que hace reconocible a una barbería.
function useStripeTexture() {
  return useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#f6f0e4";
    ctx.fillRect(0, 0, size, size);

    const bandas = ["#8f3320", "#f6f0e4", "#1f3a6b", "#f6f0e4"];
    const ancho = size / 4;
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.rotate(Math.PI / 4);
    ctx.translate(-size, -size);
    for (let i = 0; i < 24; i++) {
      ctx.fillStyle = bandas[i % bandas.length];
      ctx.fillRect(i * ancho, 0, ancho, size * 3);
    }
    ctx.restore();

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1, 2.4);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
}

function Pole() {
  const group = useRef<THREE.Group>(null);
  const texture = useStripeTexture();

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.5;
  });

  return (
    <group ref={group} rotation={[0, 0, 0.1]}>
      <mesh>
        <cylinderGeometry args={[0.58, 0.58, 2.5, 48, 1, true]} />
        {texture ? (
          <meshStandardMaterial map={texture} roughness={0.4} metalness={0.15} side={THREE.DoubleSide} />
        ) : (
          <meshStandardMaterial color="#cba135" roughness={0.4} metalness={0.15} />
        )}
      </mesh>
      <mesh position={[0, 1.38, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#cba135" roughness={0.2} metalness={0.75} />
      </mesh>
      <mesh position={[0, -1.38, 0]}>
        <cylinderGeometry args={[0.46, 0.6, 0.28, 32]} />
        <meshStandardMaterial color="#4a2e1d" roughness={0.75} metalness={0.1} />
      </mesh>
    </group>
  );
}

// Decoración 3D del panel: un poste de barbería simple girando, sin
// OrbitControls (no captura el gesto del usuario ni hace scroll-jacking).
export function BarberPole() {
  const [webglAvailable, setWebglAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    setWebglAvailable(Boolean(context));
  }, []);

  if (webglAvailable !== true) {
    return <div className="barber-pole-fallback pointer-events-none" aria-hidden="true" />;
  }

  return (
    <div className="barber-pole-scene pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 36 }}
        gl={{ alpha: true, antialias: true, powerPreference: "default", failIfMajorPerformanceCaveat: false }}
      >
        <ambientLight intensity={0.7} />
        <pointLight color="#cba135" position={[2.2, 2, 3]} intensity={1.4} />
        <pointLight color="#8f3320" position={[-2, -1.4, 2]} intensity={0.9} />
        <pointLight color="#5b7fc4" position={[0, 0.5, -2.5]} intensity={0.8} />
        <Float speed={1.15} rotationIntensity={0.12} floatIntensity={0.55}>
          <Pole />
        </Float>
      </Canvas>
    </div>
  );
}
