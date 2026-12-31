"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { type Group, MathUtils, Vector3 } from "three";
import { Lienzo } from "./Lienzo";
import { type LecturaMicrobio, Microbio } from "./Microbio";
import { crearMembrana, RELOJ } from "./materiales";
import { Particulas } from "./Particulas";
import { crearSolido } from "./tejido";

/** Células humanas a escala: unas cinco veces más largas que la bacteria, así que solo asoman. */
const CELULAS = [
  { x: -11.4, y: 8.4, z: -8, r: 7.6, giro: -0.7 },
  { x: 13.4, y: 3.6, z: -11, r: 7.4, giro: 3.3 },
  { x: -5.6, y: -15.6, z: -10, r: 8, giro: 1.7 },
] as const;

/** Mitocondrias repartidas por el citoplasma. */
const ORGANULOS = [
  { a: 0.6, d: 0.72, z: 0, e: 1 },
  { a: 1.7, d: 0.62, z: 0.2, e: 1.2 },
  { a: 2.6, d: 0.58, z: -0.1, e: 0.9 },
  { a: 3.5, d: 0.66, z: 0.15, e: 1.25 },
  { a: 4.3, d: 0.5, z: 0.3, e: 1 },
  { a: 5.2, d: 0.68, z: 0, e: 1.1 },
  { a: 5.9, d: 0.74, z: -0.1, e: 0.85 },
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
  const { membrana, nucleo, nucleolo, organulo } = useMemo(
    () => ({
      membrana: crearMembrana({
        interior: "#35196e",
        borde: "#9a7cf0",
        opacidad: 0.34,
        potencia: 2.6,
        grano: 2.2,
        reflejo: 0.32,
      }),
      nucleo: crearSolido({
        color: "#6a35c4",
        sombra: "#1c0a48",
        brillo: 0.5,
        ambiente: "#7b57d8",
      }),
      nucleolo: crearSolido({ color: "#b48cff", sombra: "#3b1a86", ambiente: "#8f6ae8" }),
      organulo: crearSolido({
        color: "#d25a9a",
        sombra: "#4a1050",
        brillo: 0.6,
        ambiente: "#a04ac0",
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
      g.rotation.z = (CELULAS[i]?.giro ?? 0) + Math.sin(t * 0.12 + i) * 0.12;
    });
  });
  return (
    <>
      <group ref={grupo}>
        {CELULAS.map((c) => (
          <group key={c.x} position={[c.x, c.y, c.z]} scale={c.r}>
            <mesh material={nucleo} position={[0.18, 0.1, -0.1]} scale={[0.4, 0.36, 0.36]}>
              <sphereGeometry args={[1, 32, 24]} />
            </mesh>
            <mesh material={nucleolo} position={[0.26, 0.18, 0.2]} scale={0.1}>
              <sphereGeometry args={[1, 20, 14]} />
            </mesh>
            {ORGANULOS.map((o) => (
              <mesh
                key={o.a}
                material={organulo}
                position={[Math.cos(o.a) * o.d, Math.sin(o.a) * o.d, o.z]}
                rotation={[0, 0, o.a * 2.3]}
                scale={o.e}
              >
                <capsuleGeometry args={[0.045, 0.12, 6, 14]} />
              </mesh>
            ))}
            <mesh material={membrana} renderOrder={1}>
              <sphereGeometry args={[1, 48, 32]} />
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
