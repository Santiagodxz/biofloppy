import {
  BufferAttribute,
  type BufferGeometry,
  Color,
  CylinderGeometry,
  SphereGeometry,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/** Posición, radio y elemento, con los colores habituales de los modelos moleculares. */
type Atomo = readonly [x: number, y: number, r: number, elemento: keyof typeof ELEMENTOS];
const ELEMENTOS = { C: "#9a92b3", O: "#ff4d6d", N: "#3f9ff0", H: "#f3eefb" } as const;

function pintar(g: BufferGeometry, color: string): BufferGeometry {
  const c = new Color(color);
  const n = g.getAttribute("position").count;
  const colores = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(colores, i * 3);
  return g.setAttribute("color", new BufferAttribute(colores, 3));
}

function modelo(
  atomos: readonly Atomo[],
  enlaces: readonly (readonly [number, number])[] = [],
): BufferGeometry {
  const partes = atomos.map(([x, y, r, e]) =>
    pintar(new SphereGeometry(r, 20, 14).translate(x, y, 0), ELEMENTOS[e]),
  );
  for (const [i, j] of enlaces) {
    const a = atomos[i];
    const b = atomos[j];
    if (!a || !b) continue;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    partes.push(
      pintar(
        new CylinderGeometry(0.1, 0.1, Math.hypot(dx, dy), 10)
          .rotateZ(Math.atan2(dy, dx) - Math.PI / 2)
          .translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0),
        "#c9c0e0",
      ),
    );
  }
  const g = mergeGeometries(partes);
  for (const p of partes) p.dispose();
  return g;
}

/** Urea: carbono, oxígeno y dos grupos amino con sus hidrógenos. */
export const geometriaUrea = () =>
  modelo([
    [0, 0, 0.36, "C"],
    [0, 0.66, 0.36, "O"],
    [-0.6, -0.36, 0.38, "N"],
    [0.6, -0.36, 0.38, "N"],
    [-1.02, -0.08, 0.2, "H"],
    [-0.62, -0.88, 0.2, "H"],
    [1.02, -0.08, 0.2, "H"],
    [0.62, -0.88, 0.2, "H"],
  ]);

/** Glucosa en anillo: cinco carbonos y un oxígeno, sus hidroxilos y el sexto carbono. Sin hidrógenos. */
export function geometriaGlucosa(): BufferGeometry {
  const en = (i: number, r: number) =>
    [Math.cos((i * Math.PI) / 3) * r, Math.sin((i * Math.PI) / 3) * r] as const;
  const anillo = [0, 1, 2, 3, 4, 5].map((i): Atomo => [...en(i, 0.74), 0.27, i === 1 ? "O" : "C"]);
  // Del carbono 1 al 4, un hidroxilo cada uno. Del 5 sale el carbono 6 con el suyo.
  const fuera: Atomo[] = [
    [...en(0, 1.36), 0.24, "O"],
    [...en(5, 1.36), 0.24, "O"],
    [...en(4, 1.36), 0.24, "O"],
    [...en(3, 1.36), 0.24, "O"],
    [...en(2, 1.36), 0.25, "C"],
    [...en(2.36, 1.86), 0.24, "O"],
  ];
  return modelo(
    [...anillo, ...fuera],
    [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 0],
      [0, 6],
      [5, 7],
      [4, 8],
      [3, 9],
      [2, 10],
      [10, 11],
    ],
  );
}
