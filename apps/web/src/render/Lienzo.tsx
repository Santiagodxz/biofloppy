"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, EffectGroup, FXAA, Vignette } from "@react-three/postprocessing";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { AJUSTES, useCalidad } from "./calidad";
import { RELOJ } from "./materiales";
import { hornearRuido } from "./texturas";

function Reloj() {
  useFrame((_, dt) => {
    RELOJ.value += Math.min(dt, 0.05);
  }, -2);
  return null;
}

/** Deja lista la textura de ruido de este lienzo antes de montar la escena. */
function Texturas({ children }: { children: ReactNode }) {
  const gl = useThree((s) => s.gl);
  useMemo(() => hornearRuido(gl), [gl]);
  return children;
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
      dpr={Math.min(window.devicePixelRatio, ajustes.densidad) * ajustes.escala}
      camera={camara}
      frameloop={activo ? "always" : "never"}
      gl={{ antialias: !ajustes.postproceso, powerPreference: "high-performance", stencil: false }}
    >
      <color attach="background" args={[fondo]} />
      <Reloj />
      <PerformanceMonitor flipflops={3} bounds={() => [56, 90]} onDecline={bajar}>
        <Texturas>{children}</Texturas>
      </PerformanceMonitor>
      {ajustes.postproceso && (
        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            levels={6}
            intensity={brillo}
            luminanceThreshold={0.42}
            luminanceSmoothing={0.35}
          />
          <Vignette offset={0.22} darkness={vineta} />
          {/* En su propio paso: lee la imagen ya terminada. Junto a los otros, borraría el brillo en los bordes. */}
          <EffectGroup>
            <FXAA samples={5} />
          </EffectGroup>
        </EffectComposer>
      )}
    </Canvas>
  );
}
