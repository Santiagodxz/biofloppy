"use client";

import {
  avisoCanal,
  type EstadoEstomago,
  fuerzaCanal,
  metaEstomago,
  NIVEL,
  type NivelEstomago,
  superficie,
} from "@biofloppy/sim";
import { useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo, useRef } from "react";
import {
  type BufferGeometry,
  type Group,
  IcosahedronGeometry,
  type InstancedMesh,
  MathUtils,
  type Mesh,
  MeshBasicMaterial,
  Object3D,
  type PerspectiveCamera,
  ShaderMaterial,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  Vector3,
} from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { type LecturaMicrobio, Microbio } from "./Microbio";
import { crearMembrana, RELOJ, TINTE } from "./materiales";
import { geometriaUrea } from "./moleculas";
import { Particulas } from "./Particulas";
import {
  COMUN,
  crearChorro,
  crearCorte,
  crearGel,
  crearMedio,
  crearNube,
  crearPared,
  crearSolido,
  geometriaPared,
} from "./tejido";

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

const auxiliar = new Object3D();
const punto = new Vector3();

/** El epitelio: hileras de células que se pierden al fondo y, delante, el corte histológico. */
function Epitelio({ vista }: { vista: RefObject<VistaEstomago> }) {
  const grupo = useRef<Group>(null);
  const celulasRef = useRef<InstancedMesh>(null);
  const { celulas, piel, corte, esfera } = useMemo(() => {
    const lista: { x: number; y: number; z: number; e: number }[] = [];
    for (let z = -14; z <= -3; z += 1.5) {
      for (let x = -26; x <= 26; x += 1.3) {
        const v = Math.sin(x * 12.9 + z * 78.2) * 0.5;
        lista.push({ x: x + v * 0.4, y: superficie(x) - 1.3 + v * 0.3, z, e: 1 + v * 0.16 });
      }
    }
    return {
      celulas: lista,
      piel: crearSolido({ color: "#c94b78", sombra: "#4a0c30", brillo: 0.5 }),
      corte: crearCorte(),
      esfera: new SphereGeometry(1, 16, 11),
    };
  }, []);
  useEffect(() => {
    const m = celulasRef.current;
    if (!m) return;
    celulas.forEach((c, i) => {
      auxiliar.rotation.set(0, 0, 0);
      auxiliar.position.set(c.x, c.y, c.z);
      auxiliar.scale.set(0.86 * c.e, 1.6 * c.e, 0.92);
      auxiliar.updateMatrix();
      m.setMatrixAt(i, auxiliar.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  }, [celulas]);
  useFrame(() => {
    // Lejos del fondo no se ve: no hace falta dibujarlo.
    if (grupo.current) grupo.current.visible = vista.current.y < NIVEL.inicioEpitelio + 22;
  });
  return (
    <group ref={grupo}>
      <instancedMesh ref={celulasRef} args={[esfera, piel, celulas.length]} frustumCulled={false} />
      <mesh
        material={corte}
        position={[0, NIVEL.fondo - 6, 0.35]}
        scale={[60, 24, 1]}
        renderOrder={2}
      >
        <planeGeometry />
      </mesh>
    </group>
  );
}

function Ureas({ nivel, vista }: { nivel: NivelEstomago; vista: RefObject<VistaEstomago> }) {
  const malla = useRef<InstancedMesh>(null);
  const halo = useRef<InstancedMesh>(null);
  const { molecula, solido, esfera, brillo } = useMemo(
    () => ({
      molecula: geometriaUrea(),
      solido: crearSolido({ colorPorVertice: true, sombra: "#3b2a78", brillo: 1.3 }),
      esfera: new SphereGeometry(1, 28, 20),
      brillo: crearMembrana({
        interior: "#0b4a78",
        borde: TINTE.metileno,
        opacidad: 0.05,
        potencia: 3.2,
        brillo: 0.8,
        aditiva: true,
      }),
    }),
    [],
  );
  useFrame(() => {
    const m = malla.current;
    const h = halo.current;
    const v = vista.current;
    if (!m || !h || !v) return;
    const t = RELOJ.value;
    nivel.ureas.forEach((u, i) => {
      const libre = !v.estado.ureasTomadas.has(u.id) && Math.abs(u.y - v.y) < 30;
      auxiliar.position.set(u.x, u.y + Math.sin(t * 1.1 + i * 2) * 0.35, 0);
      auxiliar.rotation.set(
        Math.sin(t * 0.5 + i) * 0.5,
        Math.sin(t * 0.7 + i * 1.3) * 0.7,
        t * 0.4 + i,
      );
      auxiliar.scale.setScalar(libre ? 0.9 : 0);
      auxiliar.updateMatrix();
      m.setMatrixAt(i, auxiliar.matrix);
      auxiliar.scale.setScalar(libre ? 1.45 + Math.sin(t * 2.4 + i) * 0.06 : 0);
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
        args={[molecula, solido, nivel.ureas.length]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={halo}
        args={[esfera, brillo, nivel.ureas.length]}
        frustumCulled={false}
        renderOrder={3}
      />
    </>
  );
}

/** Restos de alimento: masa vegetal irregular, con sus paredes celulares. */
function geometriaAlimento(semilla: number): BufferGeometry {
  const liso = new IcosahedronGeometry(1, 14);
  liso.deleteAttribute("uv");
  liso.deleteAttribute("normal");
  const g = mergeVertices(liso);
  const p = g.getAttribute("position");
  const v = new Vector3();
  const o = semilla * 2.3;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k =
      0.97 +
      Math.sin(v.x * 2.6 + o) * 0.09 +
      Math.sin(v.y * 3.4 + v.z * 2 + o) * 0.09 +
      Math.cos(v.z * 4.6 + v.x * 2 + o) * 0.05 +
      Math.sin(v.x * 9 + v.y * 8 + o) * 0.02;
    p.setXYZ(i, v.x * k, v.y * k, v.z * k);
  }
  g.computeVertexNormals();
  return g;
}
const TONOS_ALIMENTO = ["#a8782e", "#77803a", "#a85c2c"] as const;

function Alimento({ nivel }: { nivel: NivelEstomago }) {
  const piezas = useMemo(
    () =>
      TONOS_ALIMENTO.map((color, i) => ({
        geometria: geometriaAlimento(i),
        material: crearSolido({ color, sombra: "#3a1a08", vegetal: true, brillo: 0.55 }),
      })),
    [],
  );
  const grupo = useRef<Group>(null);
  useFrame(() => {
    grupo.current?.children.forEach((m, i) => {
      m.rotation.set(RELOJ.value * 0.06 + i, RELOJ.value * 0.05 + i * 2, 0);
    });
  });
  return (
    <group ref={grupo}>
      {nivel.alimento.map((a, i) => {
        const pieza = piezas[i % piezas.length];
        return (
          <mesh
            key={a.id}
            geometry={pieza?.geometria}
            material={pieza?.material}
            position={[a.x, a.y, 0]}
            scale={a.r}
          />
        );
      })}
    </group>
  );
}

function Canales({ nivel, vista }: { nivel: NivelEstomago; vista: RefObject<VistaEstomago> }) {
  const materiales = useMemo(
    () => nivel.canales.map((c) => crearChorro(c.arriba - c.abajo)),
    [nivel],
  );
  const mallas = useRef<Group>(null);
  useFrame(() => {
    const v = vista.current;
    if (!v) return;
    nivel.canales.forEach((c, i) => {
      const u = materiales[i]?.uniforms;
      const m = mallas.current?.children[i];
      if (m) m.visible = v.y < c.arriba + 24 && v.y > c.abajo - 24;
      if (u?.uFuerza && u.uAviso) {
        u.uFuerza.value = fuerzaCanal(c, v.estado.tic);
        u.uAviso.value = avisoCanal(c, v.estado.tic);
      }
    });
  });
  return (
    <group ref={mallas}>
      {nivel.canales.map((c, i) => (
        <mesh
          key={c.id}
          material={materiales[i]}
          position={[c.x, (c.arriba + c.abajo) / 2, 0.6]}
          scale={[c.mitad * 5, c.arriba - c.abajo, 1]}
          renderOrder={7}
        >
          <planeGeometry />
        </mesh>
      ))}
    </group>
  );
}

// Colores de la notación SNFG para azúcares. Los comparten todos los receptores.
const crearAzucares = () => ({
  enlace: crearSolido({ color: "#d9ccf5", sombra: "#4b3a80", brillo: 0.6 }),
  glcnac: crearSolido({ color: "#0090bc", sombra: "#04384f", brillo: 1.2 }),
  gal: crearSolido({ color: "#ffd400", sombra: "#8a5a00", brillo: 1.2 }),
  fuc: crearSolido({ color: "#ed1c24", sombra: "#5e0508", brillo: 1.2 }),
});

/** Lewis b lleva dos fucosas (triángulos). El otro receptor es la misma cadena sin ellas. */
function Receptor({
  x,
  y,
  lewisB,
  id,
  vista,
  azucares,
}: {
  x: number;
  y: number;
  lewisB: boolean;
  id: number;
  vista: RefObject<VistaEstomago>;
  azucares: ReturnType<typeof crearAzucares>;
}) {
  const grupo = useRef<Group>(null);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        depthTest: false,
        uniforms: { uProgreso: { value: 0 }, uActivo: { value: 0 }, uTiempo: RELOJ },
        vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
        fragmentShader: /* glsl */ `
uniform float uProgreso, uActivo, uTiempo; varying vec2 vUv;
void main(){
  float d = length(vUv), a = (atan(vUv.x, vUv.y) + 3.14159) / 6.28318;
  float aro = smoothstep(.034, .012, abs(d - .86));
  float lleno = step(a, uProgreso);
  float halo = smoothstep(.6, .86, d) * smoothstep(1., .86, d) * .22 * max(uActivo, lleno);
  float f = aro * mix(uActivo * .5, 1., lleno) + halo;
  gl_FragColor = vec4(mix(vec3(.72, .62, .95), vec3(.08, .85, .56), max(lleno, 0.)), f);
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
    grupo.current.rotation.set(
      0,
      Math.sin(RELOJ.value * 0.7 + id) * 0.35,
      Math.sin(RELOJ.value * 0.9 + id * 2) * 0.07,
    );
  });
  return (
    <group position={[x, y - 0.1, -1.2]}>
      <group ref={grupo}>
        <mesh position={[0, 0.9, 0]} material={azucares.enlace}>
          <cylinderGeometry args={[0.075, 0.1, 2.2, 10]} />
        </mesh>
        <mesh position={[0, 1.05, 0]} material={azucares.glcnac}>
          <boxGeometry args={[0.66, 0.66, 0.5]} />
        </mesh>
        <mesh position={[0, 2.05, 0]} material={azucares.gal}>
          <sphereGeometry args={[0.42, 28, 20]} />
        </mesh>
        {lewisB &&
          [
            [0.95, 1.05],
            [-0.98, 2.05],
          ].map(([fx = 0, fy = 0]) => (
            <group key={fx} position={[fx, fy, 0]}>
              <mesh
                position={[-fx / 2, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
                material={azucares.enlace}
              >
                <cylinderGeometry args={[0.07, 0.07, 0.8, 10]} />
              </mesh>
              <mesh rotation={[-Math.PI / 2, 0, 0]} material={azucares.fuc}>
                <cylinderGeometry args={[0.5, 0.5, 0.42, 3]} />
              </mesh>
            </group>
          ))}
      </group>
      <mesh material={material} position={[0, 1.45, 0]} scale={[4.8, 4.8, 1]} renderOrder={6}>
        <planeGeometry />
      </mesh>
    </group>
  );
}

/** Flecha junto a la bacteria que apunta a donde conviene ir. */
function Guia({ vista }: { vista: RefObject<VistaEstomago> }) {
  const grupo = useRef<Group>(null);
  const suave = useRef({ angulo: -Math.PI / 2, alfa: 0 });
  const { forma, material } = useMemo(() => {
    const f = new Shape();
    f.moveTo(0.42, 0);
    f.lineTo(-0.3, 0.46);
    f.lineTo(-0.12, 0);
    f.lineTo(-0.3, -0.46);
    f.closePath();
    return {
      forma: new ShapeGeometry(f),
      material: new MeshBasicMaterial({
        color: TINTE.lugol,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      }),
    };
  }, []);
  useFrame((_, dt) => {
    const g = grupo.current;
    const v = vista.current;
    if (!g || !v) return;
    const s = suave.current;
    const meta = v.estado.terminado ? null : metaEstomago(v.estado);
    if (meta) {
      const giro = Math.atan2(meta.y - v.y, meta.x - v.x) - s.angulo;
      s.angulo += Math.atan2(Math.sin(giro), Math.cos(giro)) * (1 - Math.exp(-dt * 5));
    }
    s.alfa = MathUtils.damp(s.alfa, meta ? 0.85 : 0, 6, dt);
    const r = 3.1 + Math.sin(RELOJ.value * 4) * 0.14;
    g.position.set(v.x + Math.cos(s.angulo) * r, v.y + Math.sin(s.angulo) * r, 2.6);
    g.rotation.z = s.angulo;
    material.opacity = s.alfa;
  });
  return (
    <group ref={grupo}>
      <mesh geometry={forma} material={material} renderOrder={12} />
    </group>
  );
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
  const pared = useRef<Mesh>(null);
  const medio = useRef<Mesh>(null);
  const gel = useRef<Mesh>(null);
  const nube = useRef<Mesh>(null);
  const materiales = useMemo(
    () => ({
      pared: crearPared(),
      forma: geometriaPared(),
      medio: crearMedio(),
      gel: crearGel(),
      nube: crearNube(),
      azucares: crearAzucares(),
    }),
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
    l.ureasa = e.nube;
    l.visible = e.proteccion > 0 && !reducido ? 0.55 + 0.45 * Math.sin(RELOJ.value * 14) ** 2 : 1;
    COMUN.uPos.value.set(v.x, v.y);
    COMUN.uNube.value = e.nube;

    const c = camera as PerspectiveCamera;
    const media = Math.tan(MathUtils.degToRad(c.fov / 2));
    const lejos = Math.max(21.5 / (2 * media), 18 / (2 * media * (size.width / size.height)));
    const cc = centro.current;
    const k = 1 - Math.exp(-dt * 4.5);
    const mitadVista = lejos * media * (size.width / size.height);
    const libre = Math.max(0, NIVEL.mitadAncho + 2 - mitadVista);
    cc.x += (MathUtils.clamp(v.x, -libre, libre) - cc.x) * k;
    // La bacteria queda por encima del centro: se ve antes lo que hay debajo.
    const mitadAlto = lejos * media;
    const abajo = NIVEL.fondo - 5 + mitadAlto;
    cc.y +=
      (MathUtils.clamp(v.y - mitadAlto * 0.24, abajo, Math.max(abajo, 3.5 - mitadAlto)) - cc.y) * k;
    v.golpe = Math.max(0, v.golpe - dt * 2.5);
    const sacudida = reducido ? 0 : v.golpe * 0.35;
    c.position.set(
      cc.x + Math.sin(RELOJ.value * 61) * sacudida,
      cc.y + Math.cos(RELOJ.value * 53) * sacudida,
      lejos,
    );
    // Al crearse mira al origen; aquí debe mirar siempre de frente.
    c.rotation.set(0, 0, 0);
    c.updateMatrixWorld();
    punto.set(v.x, v.y, 0).project(c);
    v.px = punto.x;
    v.py = punto.y;
    COMUN.uCam.value.set(cc.x, cc.y);
    medio.current?.position.set(cc.x, cc.y, -5.5);
    gel.current?.position.set(cc.x, cc.y, 2.2);
    if (nube.current) {
      nube.current.position.set(v.x, v.y, -0.6);
      nube.current.visible = e.nube > 0.01;
    }
  }, -1);

  return (
    <>
      {/* La forma sigue a la cámara dentro del propio shader. */}
      <mesh
        ref={pared}
        geometry={materiales.forma}
        material={materiales.pared}
        frustumCulled={false}
        renderOrder={-10}
      />
      <mesh ref={medio} material={materiales.medio} scale={[70, 58, 1]} renderOrder={-5}>
        <planeGeometry />
      </mesh>
      <Epitelio vista={vista} />
      <Alimento nivel={nivel} />
      <Ureas nivel={nivel} vista={vista} />
      {nivel.receptores.map((r) => (
        <Receptor key={r.id} {...r} vista={vista} azucares={materiales.azucares} />
      ))}
      <mesh ref={nube} material={materiales.nube} scale={[15, 15, 1]} renderOrder={1}>
        <planeGeometry />
      </mesh>
      <Microbio forma="helicobacter" lectura={lectura} />
      <Canales nivel={nivel} vista={vista} />
      <mesh ref={gel} material={materiales.gel} scale={[52, 48, 1]} renderOrder={9}>
        <planeGeometry />
      </mesh>
      <Particulas color="#ffdca0" deriva={[0.1, 0.45, 0]} centro={centro} proporcion={0.6} />
      <Particulas
        color="#ffe9c8"
        deriva={[0.05, 1.5, 0]}
        centro={centro}
        proporcion={0.05}
        tamano={0.75}
        burbuja
      />
      <Guia vista={vista} />
    </>
  );
}
