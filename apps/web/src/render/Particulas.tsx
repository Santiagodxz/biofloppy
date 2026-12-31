"use client";

import { useFrame } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo } from "react";
import { BufferAttribute, BufferGeometry, type Vector2, Vector3 } from "three";
import { AJUSTES, useCalidad } from "./calidad";
import { crearParticulas } from "./materiales";

/** Motas en suspensión. Las que están lejos del plano de foco se ven grandes y suaves. */
export function Particulas({
  color,
  deriva,
  centro,
  proporcion = 1,
  tamano = 0.16,
  burbuja = false,
}: {
  /** Parte de las partículas que permite la calidad actual. */
  proporcion?: number;
  tamano?: number;
  /** Dibuja burbujas con reflejo en lugar de motas. */
  burbuja?: boolean;
  color: string;
  deriva: [number, number, number];
  centro: RefObject<{ x: number; y: number }>;
}) {
  const cantidad = Math.ceil(AJUSTES[useCalidad((s) => s.calidad)].particulas * proporcion);
  const [dx, dy, dz] = deriva;
  const { geometria, material } = useMemo(() => {
    const g = new BufferGeometry();
    const p = new Float32Array(cantidad * 3);
    for (let i = 0; i < p.length; i++) p[i] = Math.abs(Math.sin(i * 127.1 + 3.7) * 43758.5453) % 1;
    g.setAttribute("position", new BufferAttribute(p, 3));
    return {
      geometria: g,
      material: crearParticulas(color, tamano, new Vector3(dx, dy, dz), burbuja),
    };
  }, [cantidad, color, tamano, burbuja, dx, dy, dz]);
  useEffect(
    () => () => {
      geometria.dispose();
      material.dispose();
    },
    [geometria, material],
  );
  useFrame(() => {
    const c = centro.current;
    if (c) (material.uniforms.uCentro?.value as Vector2 | undefined)?.set(c.x, c.y);
  });
  return <points geometry={geometria} material={material} frustumCulled={false} renderOrder={8} />;
}
