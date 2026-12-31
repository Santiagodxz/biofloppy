import { type ReactNode, useId } from "react";

/** Piezas que comparten los dibujos de las tarjetas y los del curso. Lienzo de 200 × 130. */
export interface Pincel {
  /** Relleno con volumen de un tinte. */
  t: (tinte: Tinte) => string;
  /** Segundo estado: la tarjeta volteada o la idea resuelta. */
  r: boolean;
  /** Con nombres escritos. En las tarjetas no caben. */
  n: boolean;
  /** Identificador único para recortes y degradados propios. */
  u: (nombre: string) => string;
}

export const TINTES = {
  rosa: ["#ffd0e0", "#ff5f93", "#8c1242"],
  violeta: ["#e4d8ff", "#8b5cf6", "#3b1487"],
  lugol: ["#ffe3ae", "#f5a02c", "#7d4300"],
  verde: ["#c4ffe8", "#34d3a6", "#0a5c47"],
  azul: ["#cfeaff", "#4aa8ee", "#0d4675"],
  gris: ["#efeaf7", "#a79bc0", "#4a3f63"],
  rojo: ["#ffc9c9", "#ed2f36", "#7c0b12"],
  amarillo: ["#fff6c2", "#ffd400", "#8f6f00"],
} as const;
export type Tinte = keyof typeof TINTES;

/**
 * Seno y coseno con decimales fijos: el servidor y el navegador no siempre
 * dan la misma última cifra, y el dibujo tiene que salir igual en los dos.
 */
const fijo = (v: number) => Math.round(v * 1e6) / 1e6;
export const seno = (a: number) => fijo(Math.sin(a));
export const coseno = (a: number) => fijo(Math.cos(a));

export const disperso = (i: number, k: number) => {
  const v = seno(i * 127.1 + k * 311.7) * 43758.5453;
  return fijo(v - Math.floor(v));
};
export const serie = (n: number) => Array.from({ length: n }, (_, i) => i);

export function Bacteria({
  x,
  y,
  giro = 0,
  e = 1,
  tinte = "rosa",
  quieta = false,
}: {
  x: number;
  y: number;
  giro?: number;
  e?: number;
  tinte?: "rosa" | "violeta";
  quieta?: boolean;
}) {
  const [claro, medio, hondo] = TINTES[tinte];
  const cuerpo = "M-19 3C-12-9-5-7 0 0s12 9 19-3";
  const cola = quieta
    ? ["M-19 3c-9 1-18 0-27 2", "M-19 4c-8 4-17 5-25 9"]
    : ["M-19 3c-6 6-9-5-15 1s-9-4-15 2", "M-19 4c-5 9-9-1-14 6s-9-2-13 5"];
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${giro}) scale(${e})`}
      strokeLinecap="round"
      fill="none"
    >
      {cola.map((d) => (
        <path key={d} d={d} stroke={claro} strokeWidth="1.3" opacity=".75" />
      ))}
      <path d={cuerpo} stroke={hondo} strokeWidth="14" />
      <path d={cuerpo} stroke={medio} strokeWidth="11" />
      <path d="M-17 0C-11-10-5-9 1-3s11 8 16-1" stroke={claro} strokeWidth="2.4" opacity=".7" />
      <g transform="translate(17 -4)">
        <circle cx="-4" cy="-3" r="3.1" fill="#fff" />
        <circle cx="3" cy="1" r="3.1" fill="#fff" />
        <circle cx="-3.2" cy="-3.4" r="1.4" fill="#0b0714" />
        <circle cx="3.8" cy=".6" r="1.4" fill="#0b0714" />
      </g>
    </g>
  );
}

/** Urea: carbono, oxígeno y dos grupos amino. */
export function Urea({ x, y, e = 1, t }: { x: number; y: number; e?: number; t: Pincel["t"] }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <circle cy="-6" r="4" fill={t("rojo")} />
      <circle cx="-5.5" cy="3.5" r="4.4" fill={t("azul")} />
      <circle cx="5.5" cy="3.5" r="4.4" fill={t("azul")} />
      <circle r="4" fill={t("gris")} />
    </g>
  );
}

export function Celulas({ y = 104, t }: { y?: number; t: Pincel["t"] }) {
  return (
    <g>
      {serie(9).map((i) => (
        <g key={i}>
          <rect
            x={-8 + i * 24}
            y={y + (i % 2) * 2}
            width="22.5"
            height="50"
            rx="9"
            fill="#a3245a"
            stroke="#ff9dbb"
            strokeWidth="1.2"
          />
          <ellipse cx={3 + i * 24} cy={y + 17} rx="6" ry="4.6" fill={t("violeta")} />
        </g>
      ))}
    </g>
  );
}

export function Casete({
  x,
  y,
  e = 1,
  color,
  children,
}: {
  x: number;
  y: number;
  e?: number;
  color: string;
  children?: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <rect x="-32" y="-24" width="64" height="48" rx="7" fill="#f6f1ff" />
      <rect x="-32" y="-24" width="64" height="12" rx="6" fill="#d9cdef" />
      <circle cy="5" r="14" fill={color} stroke="#1c1230" strokeOpacity=".25" strokeWidth="2.5" />
      <ellipse cx="-4" cy="0" rx="5" ry="3" fill="#fff" opacity=".45" />
      {children}
    </g>
  );
}

export function Frasco({
  x,
  y,
  color,
  e = 1,
}: {
  x: number;
  y: number;
  color: string;
  e?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`} style={{ transition: "transform .7s" }}>
      <rect
        x="-6"
        y="-32"
        width="12"
        height="11"
        rx="2.5"
        fill="#2a1d45"
        stroke="#b9a6e6"
        strokeWidth="1"
      />
      <path
        d="M-7-21h14c6 4 7 8 7 14v23c0 4-2 6-6 6H-8c-4 0-6-2-6-6V-7c0-6 1-10 7-14Z"
        fill="#efe8ff"
        fillOpacity=".16"
        stroke="#d9cdf5"
        strokeWidth="1.3"
      />
      <path d="M-12-6h24v21c0 3-1 5-4 5H-8c-3 0-4-2-4-5Z" fill={color} />
      <path d="M-9-3v18" stroke="#fff" strokeWidth="2" opacity=".5" strokeLinecap="round" />
    </g>
  );
}

export type Figura = (p: Pincel) => ReactNode;

/** Para que pasar de un estado a otro sea un movimiento y no un salto. */
export const PASO = { transition: "all .8s cubic-bezier(.2,.8,.2,1)" } as const;

/** Un nombre sobre el dibujo, con una línea hasta lo que señala. */
export function Nombre({
  si,
  x,
  y,
  a,
  color = "#fff",
  lado = "middle",
  fuerte = false,
  children,
}: {
  si: boolean;
  x: number;
  y: number;
  /** Punto que señala. */
  a?: readonly [number, number];
  color?: string;
  lado?: "start" | "middle" | "end";
  fuerte?: boolean;
  children: ReactNode;
}) {
  if (!si) return null;
  // La línea sale del costado si lo señalado está a la misma altura.
  const ancho = String(children).length * (fuerte ? 4.4 : 3.8);
  const centro = lado === "start" ? x + ancho / 2 : lado === "end" ? x - ancho / 2 : x;
  const alLado = a && Math.abs(a[1] - y + 3) < 12 && Math.abs(a[0] - centro) > ancho / 2;
  const desde = !a
    ? ""
    : alLado
      ? `${centro + Math.sign(a[0] - centro) * (ancho / 2 + 2)} ${y - 2.6}`
      : `${centro} ${a[1] < y ? y - 7 : y + 2.4}`;
  return (
    <g>
      {a && (
        <>
          <path d={`M${desde}L${a[0]} ${a[1]}`} stroke={color} strokeWidth=".7" opacity=".85" />
          <circle cx={a[0]} cy={a[1]} r="1.5" fill={color} />
        </>
      )}
      <text
        x={x}
        y={y}
        textAnchor={lado}
        fontSize={fuerte ? 8.4 : 7.4}
        fontWeight={fuerte ? 700 : 600}
        fill={color}
        stroke="#0b0714"
        strokeWidth="2.4"
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        {children}
      </text>
    </g>
  );
}

export function Coco({ x, y, r = 7, f }: { x: number; y: number; r?: number; f: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={f} />
      <ellipse
        cx={x - r * 0.3}
        cy={y - r * 0.38}
        rx={r * 0.32}
        ry={r * 0.2}
        fill="#fff"
        opacity=".55"
      />
    </g>
  );
}

/** Una varilla. Mide `l` de largo y `g` de grueso. */
export function Bacilo({
  x,
  y,
  giro = 0,
  l = 30,
  g = 13,
  f,
}: {
  x: number;
  y: number;
  giro?: number;
  l?: number;
  g?: number;
  f: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`}>
      <rect x={-l / 2} y={-g / 2} width={l} height={g} rx={g / 2} fill={f} />
      <path
        d={`M${-l / 2 + g * 0.45} ${-g * 0.24}h${l - g * 0.95}`}
        stroke="#fff"
        strokeWidth={g * 0.13}
        strokeLinecap="round"
        opacity=".5"
      />
    </g>
  );
}

export function Virus({
  x,
  y,
  r = 10,
  f,
  punta = "#ff9dbb",
}: {
  x: number;
  y: number;
  r?: number;
  f: string;
  punta?: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {serie(12).map((i) => (
        <g key={i} transform={`rotate(${i * 30})`}>
          <path d={`M0 ${-r + 1}V${-r * 1.36}`} stroke={punta} strokeWidth={r * 0.12} />
          <circle cy={-r * 1.4} r={r * 0.15} fill={punta} />
        </g>
      ))}
      <circle r={r} fill={f} />
      <ellipse cx={-r * 0.3} cy={-r * 0.4} rx={r * 0.3} ry={r * 0.18} fill="#fff" opacity=".5" />
    </g>
  );
}

/** Glóbulo rojo visto de frente: más fino en el centro. */
export function Globulo({ x, y, r = 11, f }: { x: number; y: number; r?: number; f: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={f} />
      <circle cx={x} cy={y} r={r * 0.5} fill="#7c0b12" opacity=".5" />
      <path
        d={`M${x - r * 0.68} ${y - r * 0.32}a${r * 0.76} ${r * 0.76} 0 0 1 ${r * 0.62} ${-r * 0.42}`}
        stroke="#fff"
        strokeWidth={r * 0.13}
        strokeLinecap="round"
        fill="none"
        opacity=".55"
      />
    </g>
  );
}

/** Anticuerpo en forma de Y. La base queda en el punto dado y los brazos apuntan hacia arriba. */
export function Anticuerpo({
  x,
  y,
  giro = 0,
  e = 1,
  color = "#7cc8f7",
}: {
  x: number;
  y: number;
  giro?: number;
  e?: number;
  color?: string;
}) {
  return (
    <path
      d="M0 0V-7M0-7l-5-6M0-7l5-6"
      transform={`translate(${x} ${y}) rotate(${giro}) scale(${e})`}
      stroke={color}
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  );
}

/** Caja de Petri vista desde arriba. */
export function Caja({
  x,
  y,
  r,
  agar = "#e9d9b0",
  children,
}: {
  x: number;
  y: number;
  r: number;
  agar?: string;
  children?: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#dfe9f5" opacity=".28" />
      <circle r={r} fill="none" stroke="#e8f1fb" strokeWidth="1.6" opacity=".85" />
      <circle r={r * 0.92} fill={agar} />
      {children}
      <path
        d={`M${-r * 0.72} ${-r * 0.45}a${r * 0.85} ${r * 0.85} 0 0 1 ${r * 0.6} ${-r * 0.36}`}
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        opacity=".6"
      />
    </g>
  );
}

/** Tubo de ensayo. El contenido se dibuja en su interior, de `y` hacia abajo. */
export function Tubo({
  x,
  y,
  w = 20,
  h = 80,
  u,
  children,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  u: Pincel["u"];
  children?: ReactNode;
}) {
  const id = u(`tubo-${x}-${y}`);
  const forma = `M${x - w / 2} ${y}v${h - w / 2}a${w / 2} ${w / 2} 0 0 0 ${w} 0V${y}`;
  return (
    <g>
      <clipPath id={id}>
        <path d={`${forma}Z`} />
      </clipPath>
      <path d={`${forma}Z`} fill="#fff" opacity=".07" />
      <g clipPath={`url(#${id})`}>{children}</g>
      <path d={forma} fill="none" stroke="#e8f1fb" strokeWidth="1.5" opacity=".9" />
      <path
        d={`M${x - w / 2 - 2.5} ${y}h${w + 5}`}
        stroke="#e8f1fb"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d={`M${x - w / 2 + 3.4} ${y + 6}v${h * 0.6}`}
        stroke="#fff"
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity=".45"
      />
    </g>
  );
}

export function Flecha({
  d,
  color = "#d9cdf5",
  punta,
  giro,
}: {
  d: string;
  color?: string;
  /** Dónde termina y hacia dónde apunta, en grados desde la derecha. */
  punta: readonly [number, number];
  giro: number;
}) {
  return (
    <g fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
      <path d="M-5-4L0 0L-5 4" transform={`translate(${punta[0]} ${punta[1]}) rotate(${giro})`} />
    </g>
  );
}

/** Rellenos con volumen para un dibujo: `defs` va dentro del SVG que los usa. */
export function useTintes(): Pick<Pincel, "t" | "u"> & { defs: ReactNode } {
  const base = useId().replaceAll(":", "");
  return {
    t: (x) => `url(#${base}${x})`,
    u: (x) => `${base}-${x}`,
    defs: (
      <defs>
        {Object.entries(TINTES).map(([nombre, [claro, medio, hondo]]) => (
          <radialGradient key={nombre} id={`${base}${nombre}`} cx=".34" cy=".28" r=".85">
            <stop stopColor={claro} />
            <stop offset=".45" stopColor={medio} />
            <stop offset="1" stopColor={hondo} />
          </radialGradient>
        ))}
      </defs>
    ),
  };
}
