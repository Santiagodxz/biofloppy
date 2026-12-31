"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { type ReactNode, useEffect, useState } from "react";
import { AJUSTES, useCalidad } from "./calidad";
import { RELOJ } from "./materiales";

function Reloj() {
  useFrame((_, dt) => {
    RELOJ.value += Math.min(dt, 0.05);
  }, -2);
  return null;
}

function hayWebgl(): boolean {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

interface Props {
  children: ReactNode;
  camara: { position: [number, number, number]; fov: number; near?: number; far?: number };
  brillo?: number;
  fondo?: string;
  vineta?: number;
  activo?: boolean;
  /** Qué mostrar si el navegador no tiene WebGL 2. */
  sinWebgl?: ReactNode;
  className?: string;
}

/** Escena 3D con calidad que se ajusta sola. Es decorativa para lectores de pantalla. */
export function Lienzo({
  children,
  camara,
  brillo = 0.8,
  fondo = "#0b0714",
  vineta = 0.75,
  activo = true,
  sinWebgl = null,
  className,
}: Props) {
  const { calidad, bajar } = useCalidad();
  const ajustes = AJUSTES[calidad];
  const [posible, setPosible] = useState<boolean | null>(null);
  useEffect(() => setPosible(hayWebgl()), []);
  if (posible === null) return null;
  if (!posible) return sinWebgl;
  return (
    <Canvas
      flat
      aria-hidden="true"
      className={className}
      dpr={ajustes.dpr}
      camera={camara}
      frameloop={activo ? "always" : "never"}
      gl={{ antialias: !ajustes.postproceso, powerPreference: "high-performance", stencil: false }}
    >
      <color attach="background" args={[fondo]} />
      <Reloj />
      <PerformanceMonitor flipflops={3} bounds={() => [42, 90]} onDecline={bajar}>
        {children}
      </PerformanceMonitor>
      {ajustes.postproceso && (
        <EffectComposer multisampling={ajustes.muestras}>
          <Bloom
            mipmapBlur
            intensity={brillo}
            luminanceThreshold={0.42}
            luminanceSmoothing={0.35}
          />
          <Vignette offset={0.22} darkness={vineta} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
