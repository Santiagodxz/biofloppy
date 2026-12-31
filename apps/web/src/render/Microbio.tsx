"use client";

import { useFrame } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo, useRef } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  CapsuleGeometry,
  CatmullRomCurve3,
  type Group,
  MathUtils,
  TubeGeometry,
  type Vector2,
  Vector3,
} from "three";
import { crearCuerpo, crearFlagelos, crearHalo, crearOjo, desvio, RELOJ } from "./materiales";

/** Lo que el personaje necesita saber en cada cuadro. */
export interface LecturaMicrobio {
  x: number;
  y: number;
  rumbo: number;
  impulso: number;
  herido: number;
  visible: number;
  /** Ureasa encendida, de 0 a 1. */
  ureasa?: number;
}

export type Forma = "floppy" | "helicobacter";

const FORMAS = {
  // Bacilo recto con flagelos alrededor de todo el cuerpo.
  floppy: {
    largo: 2.3,
    radio: 0.52,
    helice: 0,
    vueltas: 1,
    interior: "#6d28d9",
    borde: "#c4b5fd",
    flagelo: "#c4b5fd",
    iris: "#4c1d95",
    largoFlagelo: 3.6,
    amplitud: 0.2,
    bases: [
      [-1.3, 0, 0, -1, 0, 0],
      [-0.8, 0.45, 0, -0.3, 1, 0],
      [-0.8, -0.45, 0, -0.3, -1, 0],
      [0.1, 0.5, -0.1, -0.2, 1, -0.2],
      [0.1, -0.5, -0.1, -0.2, -1, -0.2],
    ],
  },
  // Espiral corta con flagelos en un solo polo. Color de gramnegativa.
  helicobacter: {
    largo: 3,
    radio: 0.4,
    helice: 0.24,
    vueltas: 1.25,
    interior: "#c21e5c",
    borde: "#ffa3c2",
    flagelo: "#ffc2d6",
    iris: "#7a0f3d",
    largoFlagelo: 2.9,
    amplitud: 0.14,
    bases: [
      [-1.75, 0, 0, -1, 0, 0],
      [-1.7, 0.14, 0.05, -1, 0.7, 0],
      [-1.7, -0.14, 0.05, -1, -0.7, 0],
      [-1.68, 0.05, -0.14, -1, 0.3, -0.5],
    ],
  },
} as const;

function geometriaFlagelos(bases: readonly (readonly number[])[]): BufferGeometry {
  const tramos = 44;
  const lados = 5;
  const base: number[] = [];
  const dir: number[] = [];
  const datos: number[] = [];
  const indices: number[] = [];
  bases.forEach((b, f) => {
    const inicio = datos.length / 3;
    for (let i = 0; i <= tramos; i++) {
      for (let j = 0; j < lados; j++) {
        base.push(b[0] ?? 0, b[1] ?? 0, b[2] ?? 0);
        dir.push(b[3] ?? 0, b[4] ?? 0, b[5] ?? 0);
        datos.push(i / tramos, (j / lados) * Math.PI * 2, f * 1.7);
        if (i < tramos) {
          const q = inicio + i * lados + j;
          const s = inicio + i * lados + ((j + 1) % lados);
          indices.push(q, s, q + lados, s, s + lados, q + lados);
        }
      }
    }
  });
  const g = new BufferGeometry();
  // Three exige `position`; el shader calcula la real.
  g.setAttribute("position", new BufferAttribute(new Float32Array(base), 3));
  g.setAttribute("aBase", new BufferAttribute(new Float32Array(base), 3));
  g.setAttribute("aDir", new BufferAttribute(new Float32Array(dir), 3));
  g.setAttribute("aDatos", new BufferAttribute(new Float32Array(datos), 3));
  g.setIndex(indices);
  return g;
}

/** El cromosoma: un ovillo sin membrana que lo rodee. */
function geometriaNucleoide(largo: number, radio: number): BufferGeometry {
  const puntos = Array.from({ length: 40 }, (_, i) => {
    const t = i / 40;
    const a = t * Math.PI * 2;
    return new Vector3(
      Math.cos(a) * largo * 0.3 + Math.sin(a * 7) * 0.12,
      Math.sin(a * 5) * radio * 0.42,
      Math.cos(a * 6 + 1) * radio * 0.42,
    );
  });
  return new TubeGeometry(new CatmullRomCurve3(puntos, true), 180, 0.035, 5, true);
}

export function Microbio({
  forma,
  lectura,
  escala = 1,
}: {
  forma: Forma;
  lectura: RefObject<LecturaMicrobio>;
  escala?: number;
}) {
  const f = FORMAS[forma];
  const grupo = useRef<Group>(null);
  const ojos = useRef<Group>(null);
  const lento = useRef({ rumbo: 0, iniciado: false, fase: 0, parpadeo: 2 });

  const piezas = useMemo(() => {
    const capsula = new CapsuleGeometry(f.radio, f.largo - f.radio, 14, 28, 36);
    capsula.rotateZ(-Math.PI / 2);
    return {
      capsula,
      nucleoide: geometriaNucleoide(f.largo, f.radio),
      flagelos: geometriaFlagelos(f.bases),
      materiales: crearCuerpo(f),
      materialFlagelos: crearFlagelos(f.flagelo),
      halo: crearHalo(f.interior, 0.42),
      ojo: crearOjo(f.iris),
    };
  }, [f]);

  useEffect(
    () => () => {
      piezas.capsula.dispose();
      piezas.nucleoide.dispose();
      piezas.flagelos.dispose();
      piezas.materiales.cuerpo.dispose();
      piezas.materiales.nucleoide.dispose();
      piezas.materiales.envoltura.dispose();
      piezas.ojo.dispose();
      piezas.materialFlagelos.dispose();
      piezas.halo.dispose();
    },
    [piezas],
  );

  useFrame((_, dtReal) => {
    const g = grupo.current;
    const l = lectura.current;
    if (!g || !l) return;
    const dt = Math.min(dtReal, 0.05);
    const m = lento.current;
    if (!m.iniciado) {
      m.rumbo = l.rumbo;
      m.iniciado = true;
    }
    // La cola llega tarde a los giros: de ahí el nombre de Floppy.
    let delta = (l.rumbo - m.rumbo) % (Math.PI * 2);
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;
    m.rumbo += delta * (1 - Math.exp(-dt * 5));
    const pendiente = MathUtils.clamp(delta, -1.2, 1.2);

    g.position.set(l.x, l.y, 0);
    g.rotation.z = l.rumbo;
    const u = piezas.materiales.uniforms;
    u.uGiro.value -= dt * (1.2 + l.impulso * 9);
    u.uOnda.value = MathUtils.damp(u.uOnda.value, 0.02 + l.impulso * 0.05, 6, dt);
    u.uCurva.value = MathUtils.damp(u.uCurva.value, -pendiente * 0.22, 8, dt);
    u.uHerido.value = MathUtils.damp(u.uHerido.value, l.herido, 9, dt);
    u.uVisible.value = l.visible;
    u.uUreasa.value = MathUtils.damp(u.uUreasa.value, l.ureasa ?? 0, 6, dt);

    m.fase += dt * (2.2 + l.impulso * 26);
    const v = piezas.materialFlagelos.uniforms;
    if (v.uFase) v.uFase.value = m.fase;
    if (v.uRetraso) v.uRetraso.value = MathUtils.damp(v.uRetraso.value, -pendiente * 0.55, 7, dt);
    if (v.uAmplitud)
      v.uAmplitud.value = MathUtils.damp(
        v.uAmplitud.value,
        f.amplitud * (0.55 + l.impulso * 0.7),
        5,
        dt,
      );
    if (v.uVisible) v.uVisible.value = l.visible;

    if (ojos.current) {
      const x = f.largo * 0.34;
      const [dy, dz] = desvio(u, x);
      ojos.current.position.set(x, dy, dz + f.radio * 0.74);
      m.parpadeo -= dt;
      if (m.parpadeo < -0.13) m.parpadeo = 2.4 + ((RELOJ.value * 7.3) % 2.5);
      ojos.current.scale.x = m.parpadeo < 0 ? 0.12 : 1;
      // Mira hacia donde va a girar.
      const mirada = piezas.ojo.uniforms.uMirada?.value as Vector2 | undefined;
      mirada?.set(l.impulso * 0.16, MathUtils.clamp(delta * 0.5, -0.45, 0.45));
      ojos.current.visible = l.visible > 0.5;
    }
  });

  const separacion = f.radio * 0.52;
  return (
    <group ref={grupo} scale={escala}>
      <mesh material={piezas.halo} position={[-0.2, 0, -1]} scale={[8.5, 6, 1]} renderOrder={1}>
        <planeGeometry />
      </mesh>
      <mesh
        geometry={piezas.flagelos}
        material={piezas.materialFlagelos}
        frustumCulled={false}
        renderOrder={2}
      />
      <mesh
        geometry={piezas.capsula}
        material={piezas.materiales.cuerpo}
        frustumCulled={false}
        renderOrder={3}
      />
      <mesh
        geometry={piezas.nucleoide}
        material={piezas.materiales.nucleoide}
        frustumCulled={false}
        renderOrder={4}
      />
      <mesh
        geometry={piezas.capsula}
        material={piezas.materiales.envoltura}
        frustumCulled={false}
        renderOrder={5}
      />
      <group ref={ojos}>
        {[separacion, -separacion].map((y) => (
          <mesh key={y} position={[0, y, 0]} material={piezas.ojo} renderOrder={6}>
            <sphereGeometry args={[f.radio * 0.5, 28, 20]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
