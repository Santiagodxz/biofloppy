"use client";

import { REGIONES } from "@biofloppy/content";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { type ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { type ComponentRef, useEffect, useMemo, useRef } from "react";
import {
  Box3,
  MathUtils,
  Mesh,
  type PerspectiveCamera,
  ShaderMaterial,
  Vector2,
  Vector3,
} from "three";
import { crearMembrana, RELOJ } from "./materiales";

const MODELO = `${process.env.NEXT_PUBLIC_RUTA_BASE ?? ""}/modelos/cuerpo.glb`;

const EJE_Y = new Vector3(0, 1, 0);

const COLORES: Record<string, [interior: string, borde: string]> = {
  pulmon: ["#1c5e8a", "#7cc8f7"],
  corazon: ["#8f1239", "#ff8fb0"],
  higado: ["#8a3d12", "#f0a268"],
  bazo: ["#6b1d5c", "#e08ad0"],
  pancreas: ["#8a6a12", "#f2d27a"],
  rinones: ["#8f2433", "#ff9a94"],
  vejiga: ["#8a7412", "#f7e08a"],
  delgado: ["#8f3a52", "#ffb3c0"],
  grueso: ["#6d3a6e", "#dba6e0"],
  medula: ["#3b4db8", "#aab8ff"],
  esofago: ["#7a3a12", "#f5b04c"],
  estomago: ["#b05a08", "#ffd08a"],
};

/** Fondo de la consulta: luz detrás del cuerpo y una retícula de medida que se pierde hacia los bordes. */
function Fondo() {
  const { size } = useThree();
  const material = useMemo(
    () =>
      new ShaderMaterial({
        depthTest: false,
        depthWrite: false,
        uniforms: { uTiempo: RELOJ, uMedida: { value: new Vector2(1, 1) } },
        vertexShader:
          "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy * 2., 0., 1.); }",
        fragmentShader: /* glsl */ `
uniform float uTiempo; uniform vec2 uMedida; varying vec2 vUv;
void main(){
  vec2 p = (vUv - .5) * uMedida / uMedida.y;
  float d = length(p * vec2(1.15, .9)), dentro = smoothstep(.56, .12, d);
  vec3 c = mix(vec3(.0033, .0021, .0070), vec3(.052, .020, .125), dentro * dentro);
  vec2 q = p * 14., k = abs(fract(q - .5) - .5) / fwidth(q);
  vec2 q5 = p * 2.8, k5 = abs(fract(q5 - .5) - .5) / fwidth(q5);
  float fina = 1. - min(min(k.x, k.y), 1.), gruesa = 1. - min(min(k5.x, k5.y), 1.);
  float barrido = exp(-pow((p.y - .62 + fract(uTiempo * .07) * 1.24) * 9., 2.));
  c += vec3(.10, .06, .24) * (fina * .22 + gruesa * .34) * dentro * (1. + barrido * 2.2);
  c += vec3(.05, .025, .12) * barrido * dentro * .5;
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,
      }),
    [],
  );
  (material.uniforms.uMedida?.value as Vector2 | undefined)?.set(size.width, size.height);
  return (
    <mesh material={material} frustumCulled={false} renderOrder={-20} raycast={() => null}>
      <planeGeometry />
    </mesh>
  );
}

export function EscenaMapa({
  region,
  alElegir,
  zoom,
  alZoom,
  reducido,
}: {
  region: string;
  alElegir: (id: string) => void;
  /** Al activarse, la cámara entra en la región. */
  zoom: boolean;
  /** Avance del zoom, de 0 a 1. */
  alZoom: (p: number) => void;
  reducido: boolean;
}) {
  // Sin Draco; el modelo usa Meshopt, cuyo decodificador va incluido.
  const { nodes } = useGLTF(MODELO, false, true);
  const { camera, size } = useThree();
  const controles = useRef<ComponentRef<typeof OrbitControls>>(null);
  const viaje = useRef({
    activo: false,
    tocado: false,
    t: 0,
    desde: new Vector3(),
    mira: new Vector3(),
  });

  const { organos, piel, centros } = useMemo(() => {
    const caja = new Box3();
    const mallas = Object.values(nodes).filter((n): n is Mesh => n instanceof Mesh);
    const centrosPorOrgano = new Map<string, Vector3>();
    for (const m of mallas) {
      m.updateWorldMatrix(true, false);
      centrosPorOrgano.set(m.name, caja.setFromObject(m).getCenter(new Vector3()));
    }
    const porRegion = new Map<string, Vector3>();
    for (const r of REGIONES) {
      const c = r.organos.flatMap((o) => centrosPorOrgano.get(o) ?? []);
      if (r.id === "piel") porRegion.set(r.id, new Vector3(0, 0.05, 0));
      else if (r.id === "ganglio") porRegion.set(r.id, new Vector3(0.07, 0.68, 0.02));
      else if (c.length)
        porRegion.set(r.id, c.reduce((a, b) => a.add(b), new Vector3()).divideScalar(c.length));
    }
    return {
      centros: porRegion,
      organos: mallas
        .filter((m) => m.name !== "piel")
        .map((malla) => {
          const [interior, borde] = COLORES[malla.name] ?? ["#444444", "#bbbbbb"];
          return {
            malla,
            region: REGIONES.find((r) => r.organos.includes(malla.name))?.id ?? null,
            material: crearMembrana({
              interior,
              borde,
              opacidad: 0.6,
              potencia: 1.9,
              grano: 3,
              escribeProfundidad: true,
              dobleCara: malla.name === "esofago" || malla.name === "estomago",
              reflejo: 0.5,
            }),
          };
        }),
      piel: {
        malla: mallas.find((m) => m.name === "piel"),
        material: crearMembrana({
          interior: "#1b1038",
          borde: "#8d7bd6",
          opacidad: 0.02,
          potencia: 2.7,
          brillo: 0.62,
          grano: 2,
          aditiva: true,
        }),
      },
    };
  }, [nodes]);

  useEffect(
    () => () => {
      for (const o of organos) o.material.dispose();
      piel.material.dispose();
    },
    [organos, piel],
  );

  // biome-ignore lint/correctness/useExhaustiveDependencies: se recentra al cambiar de región
  useEffect(() => {
    viaje.current.activo = true;
  }, [region]);

  useEffect(() => {
    if (!zoom) return;
    viaje.current.t = 0;
    viaje.current.desde.copy(camera.position);
    if (controles.current) viaje.current.mira.copy(controles.current.target);
  }, [zoom, camera]);

  useFrame((_, dt) => {
    const c = camera as PerspectiveCamera;
    const v = viaje.current;
    const meta = centros.get(region) ?? new Vector3(0, 0.2, 0);
    const ctl = controles.current;

    if (zoom) {
      v.t = Math.min(1, v.t + dt / (reducido ? 0.5 : 3));
      const s = v.t * v.t * (3 - 2 * v.t);
      if (!reducido) {
        c.position.lerpVectors(v.desde, meta, s * 0.985);
        c.lookAt(v.mira.clone().lerp(meta, Math.min(1, s * 2)));
      }
      alZoom(v.t);
    } else if (ctl) {
      ctl.target.x = MathUtils.damp(ctl.target.x, meta.x * 0.55, 3, dt);
      ctl.target.y = MathUtils.damp(ctl.target.y, MathUtils.clamp(meta.y, 0.12, 0.5) - 0.06, 3, dt);
      ctl.target.z = MathUtils.damp(ctl.target.z, 0, 3, dt);
      if (v.activo) {
        const d = region === "piel" ? 3 : 1.75;
        const vertical = size.width / size.height < 0.8 ? 1.15 : 1;
        const actual = c.position.distanceTo(ctl.target);
        const nueva = MathUtils.damp(actual, d * vertical, 2.6, dt);
        c.position.sub(ctl.target).setLength(nueva).add(ctl.target);
        if (Math.abs(nueva - d * vertical) < 0.01) v.activo = false;
      }
      if (!v.tocado && !reducido) {
        // Vaivén frente al usuario: da volumen sin perder de vista el órgano.
        const angulo = Math.cos(RELOJ.value * 0.45) * 0.24 * Math.min(dt, 0.05);
        c.position.sub(ctl.target).applyAxisAngle(EJE_Y, angulo).add(ctl.target);
      }
      ctl.update();
    }

    const latido = 0.5 + 0.5 * Math.sin(RELOJ.value * 2.6);
    const salida = zoom ? 1 - MathUtils.smoothstep(v.t, 0.45, 0.8) : 1;
    for (const o of organos) {
      const u = (o.material as ShaderMaterial).uniforms;
      const elegido = o.region === region;
      const visible = (elegido ? 1.5 : 0.42) * (elegido || !zoom ? 1 : salida);
      if (u.uVisible) u.uVisible.value = MathUtils.damp(u.uVisible.value, visible, 6, dt);
      if (u.uBrillo)
        u.uBrillo.value = MathUtils.damp(
          u.uBrillo.value,
          elegido ? 1.15 + (reducido ? 0 : latido * 0.35) : 0.6,
          6,
          dt,
        );
    }
    const p = piel.material.uniforms;
    if (p.uVisible)
      p.uVisible.value = MathUtils.damp(
        p.uVisible.value,
        region === "piel" ? 1.5 : salida * 0.9,
        5,
        dt,
      );
  }, -1);

  const tocar = (id: string | null) => (e: ThreeEvent<MouseEvent>) => {
    // Un arrastre para girar no cuenta como elegir.
    if (!id || e.delta > 6) return;
    e.stopPropagation();
    alElegir(id);
  };

  return (
    <>
      <Fondo />
      <OrbitControls
        ref={controles}
        enabled={!zoom}
        enablePan={false}
        minDistance={0.8}
        maxDistance={3.6}
        minPolarAngle={Math.PI * 0.28}
        maxPolarAngle={Math.PI * 0.66}
        onStart={() => {
          viaje.current.tocado = true;
          viaje.current.activo = false;
        }}
      />
      {organos.map((o) => (
        // biome-ignore lint/a11y/noStaticElementInteractions: malla 3D; la lista del mapa es la vía accesible
        <mesh
          key={o.malla.name}
          geometry={o.malla.geometry}
          material={o.material}
          position={o.malla.position}
          quaternion={o.malla.quaternion}
          scale={o.malla.scale}
          renderOrder={o.region === region ? 1 : 2}
          onClick={tocar(o.region)}
          onPointerOver={() => {
            if (o.region) document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "";
          }}
        />
      ))}
      {piel.malla && (
        <mesh
          geometry={piel.malla.geometry}
          material={piel.material}
          position={piel.malla.position}
          quaternion={piel.malla.quaternion}
          scale={piel.malla.scale}
          renderOrder={5}
          raycast={() => null}
        />
      )}
    </>
  );
}

useGLTF.preload(MODELO, false, true);
