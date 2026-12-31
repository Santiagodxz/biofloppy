// Construye apps/web/public/modelos/cuerpo.glb a partir de los órganos del
// Human Reference Atlas (CC BY 4.0). El estómago y el esófago no están en el
// atlas: se modelan aquí, apoyados en las posiciones de sus órganos vecinos.
//
// Uso: node construir-cuerpo.mjs <carpeta con los .glb originales>
// Originales: https://github.com/hubmapconsortium/ccf-releases (v1.2/models)

import { mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Document, NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { meshopt } from "@gltf-transform/functions";
import { MeshoptEncoder, MeshoptSimplifier } from "meshoptimizer";

const ORIGEN = process.argv[2];
if (!ORIGEN) {
  console.error("Falta la carpeta con los modelos originales.");
  process.exit(1);
}
const DESTINO = join(
  dirname(fileURLToPath(import.meta.url)),
  "../../apps/web/public/modelos/cuerpo.glb",
);

/** Cada órgano: archivos de origen y triángulos que se conservan. */
const ORGANOS = {
  piel: { archivos: ["VH_M_Skin"], triangulos: 24000 },
  pulmon: { archivos: ["VH_M_Lung"], triangulos: 14000 },
  corazon: { archivos: ["VH_M_Heart"], triangulos: 8000 },
  higado: { archivos: ["VH_M_Liver"], triangulos: 6000 },
  bazo: { archivos: ["VH_M_Spleen"], triangulos: 2500 },
  pancreas: { archivos: ["VH_M_Pancreas"], triangulos: 2500 },
  rinones: { archivos: ["VH_M_Kidney_L", "VH_M_Kidney_R"], triangulos: 6000 },
  vejiga: { archivos: ["VH_M_Urinary_Bladder"], triangulos: 2000 },
  delgado: { archivos: ["VH_M_Small_Intestine"], triangulos: 11000 },
  grueso: { archivos: ["SBU_M_Intestine_Large"], triangulos: 9000 },
  medula: { archivos: ["VH_M_Spinal_Cord"], triangulos: 3500 },
};

/** Eje del tubo digestivo alto: [x, y, z, radio] en metros. */
const ESOFAGO = [
  [-0.003, 0.7, -0.012, 0.0075],
  [-0.002, 0.62, -0.028, 0.0075],
  [0.004, 0.54, -0.034, 0.0075],
  [0.012, 0.47, -0.026, 0.0078],
  [0.024, 0.43, -0.008, 0.009],
  [0.034, 0.415, 0.0, 0.01],
];
const ESTOMAGO = [
  [0.058, 0.449, -0.016, 0.004],
  [0.06, 0.442, -0.014, 0.02],
  [0.063, 0.428, -0.008, 0.0315],
  [0.066, 0.408, 0.004, 0.035],
  [0.068, 0.385, 0.02, 0.0335],
  [0.064, 0.362, 0.038, 0.0295],
  [0.05, 0.342, 0.056, 0.0245],
  [0.032, 0.335, 0.068, 0.0195],
  [0.018, 0.341, 0.073, 0.0145],
  [0.008, 0.35, 0.072, 0.0095],
  [0.002, 0.354, 0.068, 0.0085],
];

function catmull(p, t) {
  const n = p.length - 1;
  const i = Math.min(Math.floor(t * n), n - 1);
  const f = t * n - i;
  const [a, b, c, d] = [p[Math.max(i - 1, 0)], p[i], p[i + 1], p[Math.min(i + 2, n)]];
  return b.map(
    (_, k) =>
      0.5 *
      (2 * b[k] +
        (c[k] - a[k]) * f +
        (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f +
        (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3),
  );
}
const resta = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cruz = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const unidad = (a) => {
  const l = Math.hypot(...a) || 1;
  return a.map((x) => x / l);
};

/** Tubo de radio variable con transporte paralelo, sin torsión. */
function tubo(eje, tramos, lados) {
  const pos = [];
  const idx = [];
  let normal = [1, 0, 0];
  for (let i = 0; i <= tramos; i++) {
    const t = i / tramos;
    const c = catmull(eje, t);
    const tan = unidad(
      resta(catmull(eje, Math.min(t + 0.005, 1)), catmull(eje, Math.max(t - 0.005, 0))),
    );
    const bin = unidad(cruz(tan, normal));
    normal = unidad(cruz(bin, tan));
    for (let j = 0; j < lados; j++) {
      const a = (j / lados) * Math.PI * 2;
      const r = Math.max(c[3], 0.002);
      pos.push(
        ...[0, 1, 2].map((k) => c[k] + r * (Math.cos(a) * normal[k] + Math.sin(a) * bin[k])),
      );
      if (i < tramos) {
        const q = i * lados + j;
        const s = i * lados + ((j + 1) % lados);
        idx.push(q, s, q + lados, s, s + lados, q + lados);
      }
    }
  }
  for (const [anillo, invertir] of [
    [0, false],
    [tramos, true],
  ]) {
    const centro = pos.length / 3;
    pos.push(...catmull(eje, anillo / tramos).slice(0, 3));
    for (let j = 0; j < lados; j++) {
      const q = anillo * lados + j;
      const s = anillo * lados + ((j + 1) % lados);
      idx.push(...(invertir ? [centro, q, s] : [centro, s, q]));
    }
  }
  return { pos, idx };
}

/** Une todas las piezas de un órgano y suelda los vértices repetidos. */
async function cargar(io, archivos) {
  const mapa = new Map();
  const pos = [];
  const idx = [];
  const v = [0, 0, 0];
  for (const archivo of archivos) {
    const doc = await io.read(join(ORIGEN, `${archivo}.glb`));
    for (const nodo of doc.getRoot().listNodes()) {
      const malla = nodo.getMesh();
      if (!malla) continue;
      const m = nodo.getWorldMatrix();
      for (const prim of malla.listPrimitives()) {
        const p = prim.getAttribute("POSITION");
        const ix = prim.getIndices();
        const local = new Uint32Array(p.getCount());
        for (let i = 0; i < p.getCount(); i++) {
          p.getElement(i, v);
          const w = [0, 1, 2].map(
            (k) => m[k] * v[0] + m[4 + k] * v[1] + m[8 + k] * v[2] + m[12 + k],
          );
          const clave = w.map((x) => Math.round(x * 2e4)).join();
          let j = mapa.get(clave);
          if (j === undefined) {
            j = pos.length / 3;
            mapa.set(clave, j);
            pos.push(...w);
          }
          local[i] = j;
        }
        const total = ix ? ix.getCount() : p.getCount();
        for (let i = 0; i < total; i += 3) {
          const [a, b, c] = [0, 1, 2].map((q) => local[ix ? ix.getScalar(i + q) : i + q]);
          if (a !== b && b !== c && a !== c) idx.push(a, b, c);
        }
      }
    }
  }
  return { pos, idx };
}

/** Suaviza la malla. `peso` decide cuánto se mueve cada vértice (0 a 1). */
function suavizar({ pos, idx }, pasos, peso) {
  const vecinos = Array.from({ length: pos.length / 3 }, () => new Set());
  for (let i = 0; i < idx.length; i += 3) {
    const [a, b, c] = [idx[i], idx[i + 1], idx[i + 2]];
    vecinos[a].add(b).add(c);
    vecinos[b].add(a).add(c);
    vecinos[c].add(a).add(b);
  }
  const pesos = vecinos.map((_, i) => peso(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]));
  let actual = pos;
  for (let n = 0; n < pasos; n++) {
    const sig = actual.slice();
    vecinos.forEach((vs, i) => {
      if (!vs.size || !pesos[i]) return;
      for (let k = 0; k < 3; k++) {
        let s = 0;
        for (const j of vs) s += actual[j * 3 + k];
        sig[i * 3 + k] += (s / vs.size - actual[i * 3 + k]) * pesos[i];
      }
    });
    actual = sig;
  }
  return { pos: actual, idx };
}

function reducir({ pos, idx }, triangulos) {
  const P = new Float32Array(pos);
  let [I] = MeshoptSimplifier.simplify(new Uint32Array(idx), P, 3, triangulos * 3, 0.02, []);
  const nuevo = new Map();
  const salida = [];
  I = I.map((v) => {
    let j = nuevo.get(v);
    if (j === undefined) {
      j = salida.length / 3;
      nuevo.set(v, j);
      salida.push(P[v * 3], P[v * 3 + 1], P[v * 3 + 2]);
    }
    return j;
  });
  return { pos: salida, idx: [...I] };
}

function normales({ pos, idx }) {
  const N = new Float32Array(pos.length);
  for (let i = 0; i < idx.length; i += 3) {
    const [a, b, c] = [idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3];
    const n = cruz(
      [0, 1, 2].map((k) => pos[b + k] - pos[a + k]),
      [0, 1, 2].map((k) => pos[c + k] - pos[a + k]),
    );
    for (const q of [a, b, c]) for (let k = 0; k < 3; k++) N[q + k] += n[k];
  }
  for (let i = 0; i < N.length; i += 3) {
    const u = unidad([N[i], N[i + 1], N[i + 2]]);
    N.set(u, i);
  }
  return N;
}

await Promise.all([MeshoptSimplifier.ready, MeshoptEncoder.ready]);
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ "meshopt.encoder": MeshoptEncoder });

const doc = new Document();
doc.getRoot().getAsset().copyright =
  "Órganos: Human Reference Atlas, CC BY 4.0, modificados. Estómago y esófago: BioFloppy.";
const buffer = doc.createBuffer();
const escena = doc.createScene("cuerpo");

const mallas = await Promise.all(
  Object.entries(ORGANOS).map(async ([nombre, { archivos, triangulos }]) => {
    let malla = await cargar(io, archivos);
    if (nombre === "piel") {
      // Maniquí neutro: se alisa el rostro y la pelvis.
      malla = suavizar(malla, 90, (x, y, z) => {
        const pelvis = Math.abs(x) < 0.09 && y > -0.17 && y < 0.05 && z > -0.02 ? 1 : 0;
        const rostro = y > 0.7 && z > 0 ? 0.35 : 0;
        return Math.max(pelvis, rostro);
      });
    }
    return [nombre, reducir(malla, triangulos)];
  }),
);
mallas.push(["esofago", tubo(ESOFAGO, 40, 14)], ["estomago", tubo(ESTOMAGO, 64, 36)]);

for (const [nombre, malla] of mallas) {
  const prim = doc
    .createPrimitive()
    .setAttribute(
      "POSITION",
      doc.createAccessor().setType("VEC3").setArray(new Float32Array(malla.pos)).setBuffer(buffer),
    )
    .setAttribute(
      "NORMAL",
      doc.createAccessor().setType("VEC3").setArray(normales(malla)).setBuffer(buffer),
    )
    .setIndices(
      doc.createAccessor().setType("SCALAR").setArray(new Uint32Array(malla.idx)).setBuffer(buffer),
    );
  escena.addChild(doc.createNode(nombre).setMesh(doc.createMesh(nombre).addPrimitive(prim)));
  console.log(nombre.padEnd(10), malla.idx.length / 3, "triángulos");
}

await doc.transform(meshopt({ encoder: MeshoptEncoder, level: "high" }));
mkdirSync(dirname(DESTINO), { recursive: true });
await io.write(DESTINO, doc);
console.log(`cuerpo.glb: ${(statSync(DESTINO).size / 1024).toFixed(0)} KB`);
