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
import { type LecturaMicrobio, Microbio } from "./Microbio";
import { crearHalo, RELOJ, TINTE } from "./materiales";
import { geometriaGlucosa } from "./moleculas";
import { Particulas } from "./Particulas";
import { crearSolido } from "./tejido";
import { TEXTURA_PENDIENTE, TEXTURA_RUIDO } from "./texturas";

export interface VistaPlaca {
  estado: EstadoPlaca;
  x: number;
  y: number;
  px: number;
  py: number;
}

const punto = new Vector3();

/** Agar visto desde arriba, dentro de su placa de vidrio. Una fuente de nutriente emite ondas. */
function crearAgar() {
  return new ShaderMaterial({
    depthWrite: false,
    uniforms: {
      uTiempo: RELOJ,
      uRuido: TEXTURA_RUIDO,
      uPendiente: TEXTURA_PENDIENTE,
      uFuente: { value: new Vector2() },
      uFin: { value: 0 },
    },
    vertexShader: /* glsl */ `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `
uniform sampler2D uRuido, uPendiente; uniform float uTiempo, uFin; uniform vec2 uFuente; varying vec2 vP;
void main(){
  float r = length(vP), R = ${PLACA.radio.toFixed(1)}, t = uTiempo;
  vec2 dir = vP / max(r, .001);
  vec4 a = texture2D(uRuido, vP * .017 + t * .0012), b = texture2D(uRuido, vP * .043 - t * .0008);
  vec2 g = texture2D(uPendiente, vP * .030).rg - .5;
  // Luz de lámpara desde arriba a la izquierda y grano fino del gel.
  float luz = clamp(1. - length(vP - vec2(-9., 10.)) / 42., 0., 1.);
  vec3 agar = mix(vec3(.026, .011, .062), vec3(.125, .050, .225), luz * luz) * (.62 + a.r * .55 + b.r * .25);
  agar += vec3(.42, .30, .72) * clamp(dot(g, vec2(-.6, .8)) * 1.6, 0., 1.) * (.05 + luz * .13);
  // Redes de luz que atraviesan la película de agua.
  float red = texture2D(uRuido, vP * .026 + t * vec2(.005, .003)).a * texture2D(uRuido, vP * .035 - t * vec2(.004, .006)).a;
  agar += vec3(.45, .30, .95) * pow(red * 2.1, 3.) * .16 * (.3 + luz);
  float d = length(vP - uFuente);
  agar += vec3(.05, .6, .42) * exp(-d / 5.) * uFin * (.7 + .3 * sin(d * 1.6 - t * 3.));
  // El menisco sube junto a la pared y se oscurece antes del borde.
  agar *= 1. - .55 * smoothstep(R - 3.2, R - .3, r);
  agar += vec3(.32, .22, .62) * exp(-abs(r - R + 1.5) * 2.4) * .22;
  float brillo = .30 + .70 * pow(max(dot(dir, normalize(vec2(-.6, .8))), 0.), 3.) + .35 * pow(max(dot(dir, normalize(vec2(.7, -.7))), 0.), 6.);
  float fuera = smoothstep(R, R + .3, r);
  vec3 mesa = vec3(.016, .009, .03) + vec3(.05, .025, .10) * exp(-(r - R) * .16) * (.5 + a.r * .5);
  vec3 c = mix(agar, mesa, fuera);
  // Pared de vidrio: dos filos y el grueso entre ellos.
  float grueso = smoothstep(R, R + .25, r) * smoothstep(R + 2.1, R + 1.7, r);
  c = mix(c, vec3(.10, .07, .19) * (.6 + a.g * .6), grueso * .7);
  c += vec3(.72, .62, 1.) * (exp(-abs(r - R - .1) * 6.) * .9 + exp(-abs(r - R - 1.85) * 7.) * .55) * brillo;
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
      glucosa: geometriaGlucosa(),
      azucar: crearSolido({
        colorPorVertice: true,
        sombra: "#1d3a4a",
        brillo: 1.2,
        ambiente: TINTE.malaquita,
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
      if (!n) return;
      g.position.set(n.x, n.y + Math.sin(RELOJ.value * 1.6 + i) * 0.2, 0);
      const t = RELOJ.value;
      g.children[1]?.rotation.set(
        Math.sin(t * 0.7 + i) * 0.5,
        Math.sin(t * 0.5 + i * 2) * 0.6,
        t * 0.3 + i,
      );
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
            <mesh geometry={m.glucosa} material={m.azucar} scale={0.82} />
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
