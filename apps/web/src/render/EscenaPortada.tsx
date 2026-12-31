"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { type Group, MathUtils, Vector3 } from "three";
import { Particulas } from "./EscenaEstomago";
import { Lienzo } from "./Lienzo";
import { type LecturaMicrobio, Microbio } from "./Microbio";
import { crearMembrana, RELOJ } from "./materiales";

const CELULAS = [
  { x: -8, y: 5, z: -7, r: 3.4 },
  { x: 7.5, y: -5.5, z: -5, r: 3 },
  { x: 8.5, y: 6, z: -11, r: 3.8 },
  { x: -7, y: -7, z: -10, r: 3.2 },
  { x: 1, y: 9.5, z: -14, r: 3 },
] as const;

function Escena({ reducido }: { reducido: boolean }) {
  const { pointer, viewport } = useThree();
  const lectura = useRef<LecturaMicrobio>({
    x: -2,
    y: 0,
    rumbo: 0.3,
    impulso: 0.5,
    herido: 0,
    visible: 1,
  });
  const centro = useRef({ x: 0, y: 0 });
  const grupo = useRef<Group>(null);
  const meta = useMemo(() => new Vector3(), []);
  const { membrana, nucleo } = useMemo(
    () => ({
      membrana: crearMembrana({
        interior: "#2a1458",
        borde: "#7a5fd0",
        opacidad: 0.22,
        potencia: 2.4,
        grano: 0.8,
      }),
      nucleo: crearMembrana({
        interior: "#4a1d8f",
        borde: "#a78bfa",
        opacidad: 0.5,
        potencia: 1.7,
        grano: 2,
      }),
    }),
    [],
  );
  useFrame((_, dtReal) => {
    const dt = Math.min(dtReal, 0.05);
    const l = lectura.current;
    const t = RELOJ.value;
    // Sigue al puntero si se mueve; si no, da vueltas por el campo.
    const usa = Math.hypot(pointer.x, pointer.y) > 0.02;
    meta.set(Math.cos(t * 0.42) * 4.2, Math.sin(t * 0.84) * 2.6, 0);
    if (usa) meta.set((pointer.x * viewport.width) / 2.4, (pointer.y * viewport.height) / 2.4, 0);
    const dx = meta.x - l.x;
    const dy = meta.y - l.y;
    const d = Math.hypot(dx, dy);
    const querido = d > 1.4 ? 1 : 0;
    l.impulso = MathUtils.damp(l.impulso, reducido ? 0.1 : querido, 5, dt);
    if (reducido) return;
    let giro = (Math.atan2(dy, dx) - l.rumbo) % (Math.PI * 2);
    if (giro > Math.PI) giro -= Math.PI * 2;
    if (giro < -Math.PI) giro += Math.PI * 2;
    if (querido) l.rumbo += MathUtils.clamp(giro, -2.6 * dt, 2.6 * dt);
    l.x += Math.cos(l.rumbo) * l.impulso * 3.4 * dt;
    l.y += Math.sin(l.rumbo) * l.impulso * 3.4 * dt;
    grupo.current?.children.forEach((g, i) => {
      g.position.y = (CELULAS[i]?.y ?? 0) + Math.sin(t * 0.3 + i * 1.7) * 0.5;
      g.rotation.z = t * 0.03 * (i % 2 ? 1 : -1);
    });
  });
  return (
    <>
      <group ref={grupo}>
        {CELULAS.map((c) => (
          <group key={c.x} position={[c.x, c.y, c.z]} scale={c.r}>
            <mesh material={membrana} renderOrder={0}>
              <sphereGeometry args={[1, 40, 28]} />
            </mesh>
            <mesh material={nucleo} position={[0.2, 0.1, 0.1]} scale={0.38} renderOrder={1}>
              <sphereGeometry args={[1, 28, 20]} />
            </mesh>
          </group>
        ))}
      </group>
      <Microbio forma="floppy" lectura={lectura} escala={1.25} />
      <Particulas color="#8f7fc4" deriva={[0.12, 0.1, 0]} centro={centro} />
    </>
  );
}

export default function EscenaPortada({ reducido }: { reducido: boolean }) {
  return (
    <Lienzo camara={{ position: [0, 0, 20], fov: 40 }} fondo="#0f0820" vineta={0.55}>
      <Escena reducido={reducido} />
    </Lienzo>
  );
}
