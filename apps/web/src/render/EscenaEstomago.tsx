"use client";

import {
  avisoCanal,
  type EstadoEstomago,
  fuerzaCanal,
  NIVEL,
  type NivelEstomago,
  superficie,
} from "@biofloppy/sim";
import { useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo, useRef } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  type Group,
  IcosahedronGeometry,
  type InstancedMesh,
  MathUtils,
  type Mesh,
  Object3D,
  type PerspectiveCamera,
  ShaderMaterial,
  SphereGeometry,
  Vector2,
  Vector3,
} from "three";
import { AJUSTES, useCalidad } from "./calidad";
import { type LecturaMicrobio, Microbio } from "./Microbio";
import { crearMembrana, crearParticulas, RELOJ, RUIDO, TINTE } from "./materiales";

/** Estado que la escena lee en cada cuadro, sin pasar por React. */
export interface VistaEstomago {
  estado: EstadoEstomago;
  /** Posición interpolada entre dos pasos de la simulación. */
  x: number;
  y: number;
  golpe: number;
  /** Dónde se ve el personaje en pantalla, de -1 a 1. */
  px: number;
  py: number;
}

const COMUN = {
  uTiempo: RELOJ,
  uPos: { value: new Vector2() },
  uNube: { value: 0 },
};

const VERTICE_MUNDO = /* glsl */ `
varying vec2 vMundo;
void main(){ vec4 w = modelMatrix * vec4(position, 1.); vMundo = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }`;

const ZONAS = /* glsl */ `
const float MOCO = ${NIVEL.inicioMoco.toFixed(1)}, EPITELIO = ${NIVEL.inicioEpitelio.toFixed(1)};
float hondura(float y){ return clamp((MOCO - y) / (MOCO - EPITELIO), 0., 1.); }
// Red de mucina: crestas de ruido que forman una malla.
float malla(vec2 p){
  float t = uTiempo * .06;
  p += (vec2(ruido(vec3(p * .3, t)), ruido(vec3(p * .3 + 5.2, t))) - .5) * 2.4;
  float a = abs(ruidoSuave(vec3(p * .36, t)) - .5), b = abs(ruidoSuave(vec3(p * .82 + 9., t * 1.4)) - .5);
  return smoothstep(.055, 0., a) + .6 * smoothstep(.05, 0., b);
}`;

function crearFondo() {
  return new ShaderMaterial({
    depthWrite: false,
    uniforms: COMUN,
    vertexShader: VERTICE_MUNDO,
    fragmentShader: /* glsl */ `
uniform float uTiempo, uNube; uniform vec2 uPos; varying vec2 vMundo;
${RUIDO}
${ZONAS}
void main(){
  vec2 p = vMundo; float t = uTiempo;
  float n = fbm(vec3(p * .085, t * .07)), m = fbm(vec3(p * .2 + 4., t * .1));
  float borde = p.y + (ruido(vec3(p.x * .22, t * .15, 1.)) - .5) * 7.;
  float enMoco = smoothstep(MOCO + 5., MOCO - 4., borde);
  float h = hondura(p.y);
  vec3 luz = mix(vec3(.05, .016, .004), vec3(.42, .17, .018), pow(n, 1.7) * 1.5);
  luz += vec3(.5, .3, .05) * pow(max(m - .52, 0.), 1.4) * 1.6;
  vec3 moco = mix(vec3(.052, .02, .10), vec3(.018, .055, .085), h);
  moco += mix(vec3(.16, .06, .26), vec3(.03, .17, .20), h) * pow(n, 2.) * 1.3;
  moco += malla(p * .8) * mix(vec3(.10, .055, .17), vec3(.02, .07, .08), h) * .6;
  vec3 epi = mix(moco, vec3(.21, .035, .10) * (.6 + n), smoothstep(EPITELIO + 16., EPITELIO - 14., p.y));
  vec3 c = mix(luz, epi, enMoco);
  c += vec3(.55, .36, .12) * exp(-abs(borde - MOCO) * .55) * .35;
  float pared = smoothstep(13.6, 17., abs(p.x) + (ruido(vec3(p * .24, 3.)) - .5) * 3.4);
  c = mix(c, vec3(.13, .02, .045) * (.5 + n), pared * (1. - enMoco * .45));
  c += vec3(.75, .2, .22) * pared * (1. - pared) * (1. - enMoco * .7) * .55;
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,
  });
}

/** Capa de moco delante del personaje: el gel se abre donde sube el pH. */
function crearGel() {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: COMUN,
    vertexShader: VERTICE_MUNDO,
    fragmentShader: /* glsl */ `
uniform float uTiempo, uNube; uniform vec2 uPos; varying vec2 vMundo;
${RUIDO}
${ZONAS}
void main(){
  vec2 p = vMundo;
  float h = hondura(p.y), ph = mix(1.8, 6.8, h);
  float gel = smoothstep(5.2, 3., ph) * smoothstep(MOCO + 1., MOCO - 6., p.y);
  float d = length(p - uPos) + (ruido(vec3(p * .7, uTiempo * .5)) - .5) * 2.2;
  float r = 1. + uNube * 7.5;
  gel *= mix(1., smoothstep(r * .55, r, d), smoothstep(0., .25, uNube));
  if (gel < .01) discard;
  float red = malla(p);
  vec3 c = mix(vec3(.42, .26, .72), vec3(.80, .66, 1.), min(red, 1.));
  gl_FragColor = vec4(c, gel * (.13 + red * .34));
  #include <colorspace_fragment>
}`,
  });
}

function crearNube() {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: COMUN,
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `
uniform float uTiempo, uNube; varying vec2 vUv;
${RUIDO}
void main(){
  float a = atan(vUv.y, vUv.x), d = length(vUv);
  float n = fbm(vec3(cos(a) * 1.8, sin(a) * 1.8, d * 2. - uTiempo * .8));
  float r = .2 + uNube * .62 + (n - .5) * .16;
  float anillo = smoothstep(.09, 0., abs(d - r)) * .8;
  float dentro = smoothstep(r, r * .2, d) * .24;
  // Moléculas de amoníaco: un punto por celda que aparece y se apaga.
  vec2 q = vUv * 7. + vec2(0., -uTiempo * .5), celda = floor(q);
  float azar = azar3(vec3(celda, 3.)), fase = azar * 6.28 + uTiempo * 2.2;
  vec2 sitio = vec2(.3 + .4 * azar, .5 + .2 * sin(fase));
  float burbujas = smoothstep(.13, .02, length(fract(q) - sitio)) * step(.55, azar) * (.5 + .5 * sin(fase)) * step(d, r * .92) * 1.3;
  float f = (anillo + dentro + burbujas) * smoothstep(0., .12, uNube);
  gl_FragColor = vec4(vec3(.09, .80, .56) * f, f);
  #include <colorspace_fragment>
}`,
  });
}

function crearChorro() {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uTiempo: RELOJ, uFuerza: { value: 0 }, uAviso: { value: 0 }, uAlto: { value: 30 } },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */ `
uniform float uTiempo, uFuerza, uAviso, uAlto; varying vec2 vUv;
${RUIDO}
void main(){
  float y = vUv.y * uAlto;
  float onda = (ruido(vec3(y * .3 - uTiempo * 1.2, 2., 0.)) - .5) * .28;
  float x = abs(vUv.x * 2. - 1. + onda);
  float extremos = smoothstep(0., .06, vUv.y) * smoothstep(1., .9, vUv.y);
  float estrias = fbm(vec3(vUv.x * 9., y * .5 - uTiempo * 9., 0.));
  float chorro = smoothstep(.62, .05, x) * (.35 + estrias) * uFuerza;
  float nucleo = smoothstep(.2, 0., x) * uFuerza * .8;
  float guia = smoothstep(.06, 0., abs(x - .5)) * (.05 + uAviso * .55 * (.6 + .4 * sin(uTiempo * 18.)));
  float puntos = step(.5, fract(y * .5 - uTiempo * 2.)) * guia;
  vec3 c = vec3(1., .55, .06) * (chorro + puntos) + vec3(1., .85, .45) * nucleo;
  float a = (chorro + nucleo + puntos) * extremos;
  gl_FragColor = vec4(c * extremos, a);
  #include <colorspace_fragment>
}`,
  });
}

const auxiliar = new Object3D();
const punto = new Vector3();

/** Células epiteliales: domos con su núcleo, siguiendo las fositas. */
function Epitelio() {
  const membrana = useRef<InstancedMesh>(null);
  const nucleos = useRef<InstancedMesh>(null);
  const { celulas, piel, nucleo, esfera } = useMemo(() => {
    const lista: { x: number; y: number; z: number; e: number }[] = [];
    for (let z = -9; z <= 1.6; z += 1.75) {
      for (let x = -24; x <= 24; x += 1.55) {
        const v = Math.sin(x * 12.9 + z * 78.2) * 0.5;
        lista.push({ x: x + v * 0.4, y: superficie(x) - 1.75 + v * 0.35, z, e: 1 + v * 0.18 });
      }
    }
    return {
      celulas: lista,
      piel: crearMembrana({
        interior: "#7a1240",
        borde: "#ff9dbb",
        opacidad: 0.72,
        potencia: 2.6,
        grano: 1.4,
        escribeProfundidad: true,
      }),
      nucleo: crearMembrana({
        interior: "#3b0a52",
        borde: "#c084fc",
        opacidad: 0.95,
        potencia: 1.6,
        grano: 3,
      }),
      esfera: new SphereGeometry(1, 20, 16),
    };
  }, []);
  useEffect(() => {
    celulas.forEach((c, i) => {
      auxiliar.rotation.set(0, 0, 0);
      auxiliar.position.set(c.x, c.y, c.z);
      auxiliar.scale.set(0.98 * c.e, 2 * c.e, 0.98);
      auxiliar.updateMatrix();
      membrana.current?.setMatrixAt(i, auxiliar.matrix);
      auxiliar.position.y -= 0.35;
      auxiliar.position.z += 0.35;
      auxiliar.scale.set(0.42, 0.6, 0.42);
      auxiliar.updateMatrix();
      nucleos.current?.setMatrixAt(i, auxiliar.matrix);
    });
    if (membrana.current) membrana.current.instanceMatrix.needsUpdate = true;
    if (nucleos.current) nucleos.current.instanceMatrix.needsUpdate = true;
  }, [celulas]);
  return (
    <>
      <instancedMesh ref={membrana} args={[esfera, piel, celulas.length]} frustumCulled={false} />
      <instancedMesh
        ref={nucleos}
        args={[esfera, nucleo, celulas.length]}
        frustumCulled={false}
        renderOrder={1}
      />
    </>
  );
}

/** Urea dibujada como molécula: carbono, oxígeno y dos grupos amino. */
const ATOMOS = [
  { x: 0, y: 0, r: 0.34, color: "#8d86a3" },
  { x: 0, y: 0.55, r: 0.33, color: TINTE.safranina },
  { x: -0.5, y: -0.32, r: 0.36, color: TINTE.metileno },
  { x: 0.5, y: -0.32, r: 0.36, color: TINTE.metileno },
] as const;

function Ureas({ nivel, vista }: { nivel: NivelEstomago; vista: RefObject<VistaEstomago> }) {
  const malla = useRef<InstancedMesh>(null);
  const halo = useRef<InstancedMesh>(null);
  const { esfera, brillo } = useMemo(
    () => ({
      esfera: new SphereGeometry(1, 16, 12),
      brillo: crearMembrana({
        interior: "#0b4a78",
        borde: TINTE.metileno,
        opacidad: 0.1,
        potencia: 2.4,
        aditiva: true,
      }),
    }),
    [],
  );
  useEffect(() => {
    const m = malla.current;
    if (!m) return;
    nivel.ureas.forEach((_, i) => {
      ATOMOS.forEach((a, k) => {
        m.setColorAt(i * 4 + k, new Color(a.color));
      });
    });
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [nivel]);
  useFrame(() => {
    const m = malla.current;
    const h = halo.current;
    const v = vista.current;
    if (!m || !h || !v) return;
    const t = RELOJ.value;
    nivel.ureas.forEach((u, i) => {
      const libre = !v.estado.ureasTomadas.has(u.id) && Math.abs(u.y - v.y) < 30;
      const giro = t * 0.6 + i;
      const y = u.y + Math.sin(t * 1.1 + i * 2) * 0.35;
      ATOMOS.forEach((a, k) => {
        auxiliar.position.set(
          u.x + (a.x * Math.cos(giro) - a.y * Math.sin(giro)) * 1.05,
          y + (a.x * Math.sin(giro) + a.y * Math.cos(giro)) * 1.05,
          0,
        );
        auxiliar.scale.setScalar(libre ? a.r : 0);
        auxiliar.updateMatrix();
        m.setMatrixAt(i * 4 + k, auxiliar.matrix);
      });
      auxiliar.position.set(u.x, y, -0.2);
      auxiliar.scale.setScalar(libre ? 1.35 + Math.sin(t * 2.4 + i) * 0.08 : 0);
      auxiliar.updateMatrix();
      h.setMatrixAt(i, auxiliar.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
    h.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <instancedMesh
        ref={malla}
        args={[esfera, undefined, nivel.ureas.length * 4]}
        frustumCulled={false}
      >
        <meshBasicMaterial />
      </instancedMesh>
      <instancedMesh ref={halo} args={[esfera, brillo, nivel.ureas.length]} frustumCulled={false} />
    </>
  );
}

function Alimento({ nivel }: { nivel: NivelEstomago }) {
  const { geometria, material } = useMemo(() => {
    const g = new IcosahedronGeometry(1, 5);
    const p = g.getAttribute("position");
    const v = new Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const k =
        1 +
        Math.sin(v.x * 4 + 1) * 0.07 +
        Math.sin(v.y * 5 + v.z * 3) * 0.07 +
        Math.cos(v.z * 6) * 0.04;
      p.setXYZ(i, v.x * k, v.y * k, v.z * k);
    }
    g.computeVertexNormals();
    return {
      geometria: g,
      material: crearMembrana({
        interior: "#8a4a12",
        borde: "#ffc46b",
        opacidad: 0.92,
        potencia: 2.8,
        grano: 1.6,
        escribeProfundidad: true,
      }),
    };
  }, []);
  const grupo = useRef<Group>(null);
  useFrame(() => {
    grupo.current?.children.forEach((m, i) => {
      m.rotation.set(RELOJ.value * 0.08 + i, RELOJ.value * 0.06 + i * 2, 0);
    });
  });
  return (
    <group ref={grupo}>
      {nivel.alimento.map((a) => (
        <mesh
          key={a.id}
          geometry={geometria}
          material={material}
          position={[a.x, a.y, 0]}
          scale={a.r}
        />
      ))}
    </group>
  );
}

function Canales({ nivel, vista }: { nivel: NivelEstomago; vista: RefObject<VistaEstomago> }) {
  const grupo = useRef<Group>(null);
  const materiales = useMemo(
    () =>
      nivel.canales.map((c) => {
        const m = crearChorro();
        if (m.uniforms.uAlto) m.uniforms.uAlto.value = c.arriba - c.abajo;
        return m;
      }),
    [nivel],
  );
  useFrame(() => {
    const v = vista.current;
    if (!v) return;
    nivel.canales.forEach((c, i) => {
      const u = materiales[i]?.uniforms;
      if (u?.uFuerza && u.uAviso) {
        u.uFuerza.value = fuerzaCanal(c, v.estado.tic);
        u.uAviso.value = avisoCanal(c, v.estado.tic);
      }
    });
  });
  return (
    <group ref={grupo}>
      {nivel.canales.map((c, i) => (
        <mesh
          key={c.id}
          material={materiales[i]}
          position={[c.x, (c.arriba + c.abajo) / 2, 0.6]}
          scale={[c.mitad * 4, c.arriba - c.abajo, 1]}
          renderOrder={7}
        >
          <planeGeometry />
        </mesh>
      ))}
    </group>
  );
}

// Colores de la notación SNFG para azúcares.
const AZUCAR = { glcnac: "#0090bc", gal: "#ffd400", fuc: "#ed1c24" } as const;

/** Lewis b lleva dos fucosas (triángulos). El otro receptor es la misma cadena sin ellas. */
function Receptor({
  x,
  y,
  lewisB,
  id,
  vista,
}: {
  x: number;
  y: number;
  lewisB: boolean;
  id: number;
  vista: RefObject<VistaEstomago>;
}) {
  const anillo = useRef<Mesh>(null);
  const grupo = useRef<Group>(null);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uProgreso: { value: 0 }, uActivo: { value: 0 } },
        vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
        fragmentShader: /* glsl */ `
uniform float uProgreso, uActivo; varying vec2 vUv;
void main(){
  float d = length(vUv), a = (atan(vUv.x, vUv.y) + 3.14159) / 6.28318;
  float aro = smoothstep(.05, .02, abs(d - .9));
  float lleno = step(a, uProgreso);
  float f = aro * mix(.16 + uActivo * .5, 1., lleno);
  gl_FragColor = vec4(mix(vec3(.7, .6, .9), vec3(.1, .85, .58), max(lleno, 0.)), f);
  #include <colorspace_fragment>
}`,
      }),
    [],
  );
  useFrame((_, dt) => {
    const v = vista.current;
    const u = material.uniforms;
    if (!v || !u.uProgreso || !u.uActivo || !grupo.current) return;
    const e = v.estado;
    const cerca = e.receptorCerca === id;
    u.uProgreso.value = e.anclados.includes(id) ? 1 : cerca ? e.progresoAnclaje : 0;
    u.uActivo.value = MathUtils.damp(u.uActivo.value, cerca ? 1 : 0, 8, dt);
    grupo.current.rotation.z = Math.sin(RELOJ.value * 0.9 + id * 2) * 0.07;
  });
  return (
    <group position={[x, y - 0.6, 1.4]}>
      <group ref={grupo}>
        <mesh position={[0, 0.35, 0]}>
          <boxGeometry args={[0.1, 1.2, 0.02]} />
          <meshBasicMaterial color="#e9ddff" />
        </mesh>
        <mesh position={[0, 1.55, 0]}>
          <boxGeometry args={[0.1, 0.9, 0.02]} />
          <meshBasicMaterial color="#e9ddff" />
        </mesh>
        <mesh position={[0, 1.05, 0.03]}>
          <planeGeometry args={[0.62, 0.62]} />
          <meshBasicMaterial color={AZUCAR.glcnac} />
        </mesh>
        <mesh position={[0, 1.98, 0.03]}>
          <circleGeometry args={[0.36, 28]} />
          <meshBasicMaterial color={AZUCAR.gal} />
        </mesh>
        {lewisB &&
          [
            [0.85, 1.05],
            [-0.85, 1.98],
          ].map(([fx = 0, fy = 0]) => (
            <group key={fx} position={[fx, fy, 0.03]}>
              <mesh position={[-fx / 2, 0, -0.02]}>
                <boxGeometry args={[0.5, 0.1, 0.02]} />
                <meshBasicMaterial color="#e9ddff" />
              </mesh>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <circleGeometry args={[0.42, 3]} />
                <meshBasicMaterial color={AZUCAR.fuc} />
              </mesh>
            </group>
          ))}
      </group>
      <mesh ref={anillo} material={material} position={[0, 1.45, 0]} scale={[4.4, 4.4, 1]}>
        <planeGeometry />
      </mesh>
    </group>
  );
}

export function Particulas({
  color,
  deriva,
  centro,
}: {
  color: string;
  deriva: [number, number, number];
  centro: RefObject<{ x: number; y: number }>;
}) {
  const cantidad = AJUSTES[useCalidad((s) => s.calidad)].particulas;
  const [dx, dy, dz] = deriva;
  const { geometria, material } = useMemo(() => {
    const g = new BufferGeometry();
    const p = new Float32Array(cantidad * 3);
    for (let i = 0; i < p.length; i++) p[i] = Math.abs(Math.sin(i * 127.1 + 3.7) * 43758.5453) % 1;
    g.setAttribute("position", new BufferAttribute(p, 3));
    return { geometria: g, material: crearParticulas(color, 0.16, new Vector3(dx, dy, dz)) };
  }, [cantidad, color, dx, dy, dz]);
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

export function EscenaEstomago({
  vista,
  avanzar,
  reducido,
}: {
  vista: RefObject<VistaEstomago>;
  avanzar: (dt: number) => void;
  reducido: boolean;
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
  const centro = useRef({ x: 0, y: -6 });
  const fondo = useRef<Mesh>(null);
  const gel = useRef<Mesh>(null);
  const nube = useRef<Mesh>(null);
  const materiales = useMemo(
    () => ({ fondo: crearFondo(), gel: crearGel(), nube: crearNube() }),
    [],
  );
  const nivel = vista.current.estado.nivel;

  useFrame((_, dt) => {
    avanzar(Math.min(dt, 0.1));
    const v = vista.current;
    const e = v.estado;
    const l = lectura.current;
    l.x = v.x;
    l.y = v.y;
    l.rumbo = e.rumbo;
    l.impulso = e.impulso;
    l.herido = e.phLocal < 4 && e.proteccion === 0 ? 1 : 0;
    l.visible = e.proteccion > 0 && !reducido ? 0.55 + 0.45 * Math.sin(RELOJ.value * 14) ** 2 : 1;
    COMUN.uPos.value.set(v.x, v.y);
    COMUN.uNube.value = e.nube;

    const c = camera as PerspectiveCamera;
    const media = Math.tan(MathUtils.degToRad(c.fov / 2));
    const lejos = Math.max(24 / (2 * media), 19 / (2 * media * (size.width / size.height)));
    const cc = centro.current;
    const k = 1 - Math.exp(-dt * 4.5);
    const mitadVista = lejos * media * (size.width / size.height);
    const libre = Math.max(0, NIVEL.mitadAncho + 2 - mitadVista);
    cc.x += (MathUtils.clamp(v.x, -libre, libre) - cc.x) * k;
    cc.y += (MathUtils.clamp(v.y - 2.5, NIVEL.fondo + 6, -7) - cc.y) * k;
    v.golpe = Math.max(0, v.golpe - dt * 2.5);
    const sacudida = reducido ? 0 : v.golpe * 0.35;
    c.position.set(
      cc.x + Math.sin(RELOJ.value * 61) * sacudida,
      cc.y + Math.cos(RELOJ.value * 53) * sacudida,
      lejos,
    );
    c.updateMatrixWorld();
    punto.set(v.x, v.y, 0).project(c);
    v.px = punto.x;
    v.py = punto.y;
    fondo.current?.position.set(cc.x, cc.y, -13);
    gel.current?.position.set(cc.x, cc.y, 2.2);
    nube.current?.position.set(v.x, v.y, -0.6);
  }, -1);

  return (
    <>
      <mesh ref={fondo} material={materiales.fondo} renderOrder={-10} scale={[130, 90, 1]}>
        <planeGeometry />
      </mesh>
      <Epitelio />
      <Alimento nivel={nivel} />
      <Ureas nivel={nivel} vista={vista} />
      {nivel.receptores.map((r) => (
        <Receptor key={r.id} {...r} vista={vista} />
      ))}
      <mesh ref={nube} material={materiales.nube} scale={[15, 15, 1]} renderOrder={1}>
        <planeGeometry />
      </mesh>
      <Microbio forma="helicobacter" lectura={lectura} />
      <Canales nivel={nivel} vista={vista} />
      <mesh ref={gel} material={materiales.gel} scale={[90, 70, 1]} renderOrder={9}>
        <planeGeometry />
      </mesh>
      <Particulas color="#c9b27a" deriva={[0.1, 0.45, 0]} centro={centro} />
    </>
  );
}
