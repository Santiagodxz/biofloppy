"use client";

import { type EstadoPlaca, PLACA } from "@biofloppy/sim";
import { useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useMemo, useRef } from "react";
import {
  type Group,
  MathUtils,
  type Mesh,
  type PerspectiveCamera,
  ShaderMaterial,
  Vector2,
  Vector3,
} from "three";
import { Particulas } from "./EscenaEstomago";
import { type LecturaMicrobio, Microbio } from "./Microbio";
import { crearHalo, crearMembrana, RELOJ, RUIDO, TINTE } from "./materiales";

export interface VistaPlaca {
  estado: EstadoPlaca;
  x: number;
  y: number;
  px: number;
  py: number;
}

const punto = new Vector3();

/** Agar visto desde arriba, con ondas de nutriente cuando hay una fuente. */
function crearAgar() {
  return new ShaderMaterial({
    depthWrite: false,
    uniforms: {
      uTiempo: RELOJ,
      uFuente: { value: new Vector2() },
      uSenal: { value: 0 },
      uFin: { value: 0 },
    },
    vertexShader: /* glsl */ `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `
uniform float uTiempo, uSenal, uFin; uniform vec2 uFuente; varying vec2 vP;
${RUIDO}
void main(){
  float r = length(vP), R = ${PLACA.radio.toFixed(1)};
  float n = fbm(vec3(vP * .16, uTiempo * .05));
  vec3 agar = mix(vec3(.014, .007, .034), vec3(.055, .024, .115), n);
  agar += vec3(.09, .05, .16) * smoothstep(.72, .5, abs(fract(r * .5) - .5) * 2.) * .05;
  float d = length(vP - uFuente);
  float halo = exp(-d / 5.) * uFin;
  agar += vec3(.05, .6, .42) * halo * (.7 + .3 * sin(d * 1.6 - uTiempo * 3.));
  float fuera = smoothstep(R, R + .35, r);
  vec3 c = mix(agar, vec3(.016, .009, .03), fuera);
  c += vec3(.55, .45, .9) * exp(-abs(r - R - .5) * 3.2) * .7;
  c += vec3(.35, .28, .6) * exp(-abs(r - R - 1.7) * 5.) * .35;
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,
  });
}

export function EscenaPlaca({
  vista,
  avanzar,
}: {
  vista: RefObject<VistaPlaca>;
  avanzar: (dt: number) => void;
}) {
  const { camera, size } = useThree();
  const lectura = useRef<LecturaMicrobio>({
    x: 0,
    y: 0,
    rumbo: 0,
    impulso: 0,
    herido: 0,
    visible: 1,
  });
  const centro = useRef({ x: 0, y: 0 });
  const comida = useRef<Group>(null);
  const sentido = useRef<Mesh>(null);
  const m = useMemo(
    () => ({
      agar: crearAgar(),
      azucar: crearMembrana({
        interior: "#0b6b52",
        borde: TINTE.malaquita,
        opacidad: 0.7,
        potencia: 1.8,
        grano: 3,
      }),
      halo: crearHalo(TINTE.malaquita, 0.5),
      sentido: crearHalo(TINTE.malaquita, 0),
    }),
    [],
  );
  useFrame((_, dt) => {
    avanzar(Math.min(dt, 0.1));
    const v = vista.current;
    const e = v.estado;
    Object.assign(lectura.current, { x: v.x, y: v.y, rumbo: e.rumbo, impulso: e.impulso });
    const c = camera as PerspectiveCamera;
    const media = Math.tan(MathUtils.degToRad(c.fov / 2));
    const aspecto = size.width / size.height;
    const lejos = Math.max(25 / (2 * media), 24 / (2 * media * aspecto));
    const k = 1 - Math.exp(-dt * 4);
    centro.current.x += (v.x * 0.8 - centro.current.x) * k;
    centro.current.y += (v.y * 0.8 - centro.current.y) * k;
    c.position.set(centro.current.x, centro.current.y, lejos);
    c.updateMatrixWorld();
    punto.set(v.x, v.y, 0).project(c);
    v.px = punto.x;
    v.py = punto.y;
    const u = m.agar.uniforms;
    (u.uFuente?.value as Vector2 | undefined)?.set(e.fuente.x, e.fuente.y);
    if (u.uFin) u.uFin.value = MathUtils.damp(u.uFin.value, e.leccion === "fin" ? 1 : 0, 3, dt);
    comida.current?.children.forEach((g, i) => {
      const n = e.nutrientes.find((x) => x.id === i);
      g.visible = e.leccion === "nadar" && !!n;
      if (n) g.position.set(n.x, n.y + Math.sin(RELOJ.value * 1.6 + i) * 0.2, 0);
    });
    if (sentido.current && m.sentido.uniforms.uFuerza) {
      sentido.current.position.set(v.x, v.y, -0.8);
      const senal = e.leccion === "gradiente" ? MathUtils.clamp(e.tendencia * 2.4, 0, 0.8) : 0;
      m.sentido.uniforms.uFuerza.value = MathUtils.damp(
        m.sentido.uniforms.uFuerza.value,
        senal,
        8,
        dt,
      );
    }
  }, -1);
  return (
    <>
      <mesh material={m.agar} position={[0, 0, -2]} renderOrder={-10}>
        <planeGeometry args={[140, 110]} />
      </mesh>
      <group ref={comida}>
        {[0, 1, 2].map((i) => (
          <group key={i}>
            <mesh material={m.halo} scale={[6, 6, 1]} position={[0, 0, -0.5]}>
              <planeGeometry />
            </mesh>
            {/* Glucosa: un anillo de seis miembros. */}
            <mesh material={m.azucar} rotation={[0.5, 0.2, 0]}>
              <torusGeometry args={[0.62, 0.24, 14, 6]} />
            </mesh>
          </group>
        ))}
      </group>
      <mesh ref={sentido} material={m.sentido} scale={[17, 17, 1]} renderOrder={0}>
        <planeGeometry />
      </mesh>
      <Microbio forma="floppy" lectura={lectura} />
      <Particulas color="#8f7fc4" deriva={[0.1, 0.06, 0]} centro={centro} />
    </>
  );
}
