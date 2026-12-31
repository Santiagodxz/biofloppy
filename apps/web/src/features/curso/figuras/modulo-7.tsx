import {
  Bacilo,
  Caja,
  Coco,
  coseno,
  disperso,
  Flecha,
  Frasco,
  Nombre,
  PASO,
  seno,
  serie,
} from "@/features/tarjetas/trazos";
import type { Figuras } from "./tipo";

/** Una lámina de vidrio con el frotis en el centro. */
function Lamina({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-27" y="-9" width="54" height="18" rx="2" fill="#cfeaff" opacity=".75" />
      <rect x="-27" y="-9" width="11" height="18" rx="2" fill="#fff" opacity=".85" />
      <ellipse cx="6" rx="12" ry="6" fill={color} opacity=".85" />
    </g>
  );
}

const PASOS = [
  { c: "#6d28d9", pos: "#6d28d9", neg: "#6d28d9", nombre: "Violeta" },
  { c: "#b45309", pos: "#4c1d95", neg: "#4c1d95", nombre: "Lugol" },
  { c: "#cfe3ee", pos: "#4c1d95", neg: "#e9e2da", nombre: "Alcohol" },
  { c: "#e11d6b", pos: "#4c1d95", neg: "#e0447f", nombre: "Safranina" },
] as const;

const COLONIAS = [
  [-14, 24, 2.8],
  [1, 30, 2.6],
  [15, 26, 3],
  [-25, 11, 2.4],
  [27, 15, 2.7],
  [-4, 12, 2.4],
] as const;

/** Césped de bacterias con tres discos. Los halos aparecen después. */
function Discos({ r, x = 100, e = 1 }: { r: boolean; x?: number; e?: number }) {
  return (
    <g transform={`translate(${x} 62) scale(${e})`}>
      <Caja x={0} y={0} r={56} agar="#c9b98a">
        {(
          [
            [-24, -16, 19, "A"],
            [24, -14, 11, "B"],
            [0, 26, 0, "C"],
          ] as const
        ).map(([a, b, halo, letra]) => (
          <g key={letra}>
            <circle cx={a} cy={b} r={r ? halo : 0} fill="#4a3420" style={PASO} />
            <circle cx={a} cy={b} r="6.5" fill="#fff" />
            <text x={a} y={b + 3} textAnchor="middle" fontSize="8" fontWeight="700" fill="#1c1230">
              {letra}
            </text>
          </g>
        ))}
      </Caja>
    </g>
  );
}

const Picos = ({ x, y, f }: { x: number; y: number; f: string }) => (
  <g>
    {[12, 28, 8, 38, 18, 10, 31, 7, 22, 13, 5].map((h, i) => (
      <path
        // biome-ignore lint/suspicious/noArrayIndexKey: lista fija
        key={i}
        d={`M${x + i * 7.4} ${y}v${-h}`}
        stroke={f}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    ))}
  </g>
);

const Doble = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-14-3h28" stroke="#7cc8f7" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M-14 3h28" stroke="#ff9dbb" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M-10-3v6M-5-3v6M0-3v6M5-3v6M10-3v6" stroke="#ffe066" strokeWidth="1.2" />
  </g>
);

/** Descubrir un microbio. */
export const MODULO_7 = {
  frotis: ({ n }) => (
    <>
      <Lamina x={36} y={52} color="#e8d9b0" />
      <path d="M62 24L44 48" stroke="#dbe4f0" strokeWidth="3" strokeLinecap="round" />
      <circle cx="42" cy="51" r="3.6" fill="none" stroke="#dbe4f0" strokeWidth="1.8" />
      <Lamina x={100} y={52} color="#d8c8a0" />
      <path
        d="M88 34q5-5 0-10M100 34q5-5 0-10M112 34q5-5 0-10"
        stroke="#8fd0ff"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
      <Lamina x={164} y={46} color="#d8c8a0" />
      <path d="M164 84c-10-7-9-15 0-29 9 14 10 22 0 29Z" fill="#4aa8ee" />
      <path d="M164 82c-5-4-4-9 0-16 4 7 5 12 0 16Z" fill="#d6f1ff" />
      <Nombre si={n} x={36} y={104}>
        1 Extender
      </Nombre>
      <Nombre si={n} x={100} y={104}>
        2 Secar
      </Nombre>
      <Nombre si={n} x={164} y={104}>
        3 Fijar
      </Nombre>
    </>
  ),
  "gram-cuatro": ({ t, r, n, u }) =>
    r ? (
      <>
        {[52, 148].map((x, k) => (
          <g key={x}>
            <circle cx={x} cy="56" r="44" fill="#f8f5ef" stroke="#e8f1fb" strokeWidth="3" />
            {serie(9).map((i) => {
              const a = i * 2.4;
              const q = 6 + Math.sqrt(i) * 10.5;
              const [cx, cy] = [x + coseno(a) * q, 56 + seno(a) * q];
              return k ? (
                <Bacilo key={i} x={cx} y={cy} giro={i * 53} l={17} g={6.6} f={t("rosa")} />
              ) : (
                <g key={i}>
                  <Coco x={cx - 3} y={cy} r={4.8} f={t("violeta")} />
                  <Coco x={cx + 4} y={cy + 3} r={4.8} f={t("violeta")} />
                </g>
              );
            })}
          </g>
        ))}
        <Nombre si={n} x={52} y={118} fuerte>
          Grampositivas
        </Nombre>
        <Nombre si={n} x={148} y={118} fuerte>
          Gramnegativas
        </Nombre>
      </>
    ) : (
      PASOS.map((p, i) => (
        <g key={p.nombre}>
          <Frasco x={26 + i * 49} y={36} color={p.c} e={0.72} />
          <clipPath id={u(`g${i}`)}>
            <circle cx={26 + i * 49} cy="84" r="20" />
          </clipPath>
          <circle cx={26 + i * 49} cy="84" r="20" fill="#f8f5ef" />
          <g clipPath={`url(#${u(`g${i}`)})`}>
            {[
              [-8, -6],
              [-2, -9],
              [-6, 0],
            ].map(([x = 0, y = 0]) => (
              <circle key={x} cx={26 + i * 49 + x} cy={84 + y} r="3.8" fill={p.pos} />
            ))}
            <rect
              x={28 + i * 49}
              y="85"
              width="13"
              height="5.4"
              rx="2.7"
              fill={p.neg}
              stroke="#c9bfb4"
              strokeWidth=".6"
            />
            <rect
              x={14 + i * 49}
              y="92"
              width="13"
              height="5.4"
              rx="2.7"
              fill={p.neg}
              stroke="#c9bfb4"
              strokeWidth=".6"
            />
          </g>
          <Nombre si={n} x={26 + i * 49} y={118}>
            {p.nombre}
          </Nombre>
        </g>
      ))
    ),
  petri: ({ r, n }) => (
    <>
      <g transform="translate(100 60)">
        <Caja x={0} y={0} r={54} agar="#ead9a8">
          <path
            d="M-38-20l22-14M-36-14l28-18M-32-8l28-18"
            stroke="#b0452b"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M-4-34l20 26M4-36l20 26M12-36l18 24"
            stroke="#b0452b"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeDasharray="4 2"
          />
          <path
            d="M32-10L8 8M36-2L12 14"
            stroke="#b0452b"
            strokeWidth="1.8"
            strokeDasharray="2 4"
            strokeLinecap="round"
          />
          {COLONIAS.map(([x, y, q]) => (
            <g key={x}>
              <circle cx={x} cy={y} r={r ? q * 1.5 : 0} fill="#b0452b" style={PASO} />
              <circle cx={x - 1} cy={y - 1.2} r={r ? 1 : 0} fill="#fff" opacity=".7" />
            </g>
          ))}
        </Caja>
      </g>
      <Nombre si={n && !r} x={30} y={118} a={[70, 84]}>
        Agar
      </Nombre>
      <Nombre si={n && !r} x={172} y={18} a={[124, 30]}>
        Estrías
      </Nombre>
      <Nombre si={n && r} x={166} y={122} a={[115, 86]} fuerte>
        Una colonia
      </Nombre>
    </>
  ),
  medios: ({ n }) => (
    <>
      <Caja x={36} y={52} r={29} agar="#b3202b">
        {COLONIAS.map(([x, y, q]) => (
          <circle key={x} cx={x * 0.9} cy={y - 16} r={q} fill="#f3ead2" />
        ))}
      </Caja>
      <Caja x={100} y={52} r={29} agar="#d8b7d4">
        <path d="M0-26V26" stroke="#8d6a8a" strokeDasharray="3 3" />
        {serie(6).map((i) => (
          <circle key={i} cx={6 + disperso(i, 1) * 14} cy={-17 + i * 6.6} r="2.6" fill="#7a2f6b" />
        ))}
      </Caja>
      <Caja x={164} y={52} r={29} agar="#e8c9a0">
        {serie(10).map((i) => (
          <circle
            key={i}
            cx={(i % 2 ? 6 : -20) + disperso(i, 1) * 13}
            cy={-16 + (i >> 1) * 7.6}
            r="3"
            fill={i % 2 ? "#0f8f6b" : "#e0447f"}
          />
        ))}
      </Caja>
      <Nombre si={n} x={36} y={98}>
        Enriquecido
      </Nombre>
      <Nombre si={n} x={100} y={98}>
        Selectivo
      </Nombre>
      <Nombre si={n} x={164} y={98}>
        Diferencial
      </Nombre>
      <Nombre si={n} x={36} y={110} color="#d9cdf5">
        alimenta más
      </Nombre>
      <Nombre si={n} x={100} y={110} color="#d9cdf5">
        frena a unas
      </Nombre>
      <Nombre si={n} x={164} y={110} color="#d9cdf5">
        cambia de color
      </Nombre>
    </>
  ),
  catalasa: ({ t, r, n }) => (
    <>
      <rect x="22" y="88" width="156" height="12" rx="3" fill="#cfeaff" opacity=".75" />
      {[62, 140].map((x, k) => (
        <g key={x}>
          <path d={`M${x - 26} 88c4-18 48-18 52 0Z`} fill="#8fd0ff" opacity=".65" />
          <ellipse cx={x} cy="86" rx="15" ry="5" fill={t("lugol")} />
          {k === 0 &&
            serie(r ? 22 : 9).map((i) => (
              <circle
                key={i}
                cx={x - 20 + disperso(i, 1) * 40}
                cy={82 - disperso(i, 2) * (r ? 40 : 14)}
                r={1.6 + disperso(i, 3) * 2.6}
                fill="#eaf7ff"
                fillOpacity=".35"
                stroke="#fff"
                strokeWidth="1"
              />
            ))}
        </g>
      ))}
      <path
        d="M100 8v26l-6 8v6h12v-6l-6-8"
        fill="#8fd0ff"
        opacity=".8"
        stroke="#e8f1fb"
        strokeWidth="1.6"
      />
      <Nombre si={n} x={62} y={118} fuerte>
        Positiva
      </Nombre>
      <Nombre si={n} x={140} y={118} fuerte>
        Negativa
      </Nombre>
      <Nombre si={n} x={146} y={24}>
        Agua oxigenada
      </Nombre>
    </>
  ),
  maldi: ({ t, n }) => (
    <>
      <rect x="10" y="78" width="60" height="9" rx="2" fill="#a9b4c6" />
      <Coco x={40} y={75} r={6} f={t("lugol")} />
      <path d="M12 14L38 70" stroke="#ff4d5e" strokeWidth="3" strokeLinecap="round" />
      <path d="M12 14L38 70" stroke="#ff4d5e" strokeWidth="9" opacity=".25" strokeLinecap="round" />
      {serie(8).map((i) => (
        <circle
          key={i}
          cx={48 + i * 5}
          cy={64 - i * 3 - disperso(i, 1) * 16}
          r={1.5 + disperso(i, 2) * 2}
          fill="#ffe066"
        />
      ))}
      <rect x="98" y="10" width="94" height="94" rx="4" fill="#0f0a1c" stroke="#5b4a80" />
      <Picos x={106} y={54} f="#5fe3bd" />
      <Picos x={106} y={100} f="#8b6fd0" />
      <path d="M98 57h94" stroke="#5b4a80" />
      <Nombre si={n} x={18} y={106} lado="start">
        Láser y colonia
      </Nombre>
      <Nombre si={n} x={145} y={120}>
        Tu muestra y la base
      </Nombre>
    </>
  ),
  pcr: ({ n }) => (
    <>
      {[
        [[24, 62]],
        [
          [70, 40],
          [70, 84],
        ],
        [
          [118, 26],
          [118, 50],
          [118, 74],
          [118, 98],
        ],
      ]
        .flat()
        .map(([x = 0, y = 0]) => (
          <Doble key={`${x}-${y}`} x={x} y={y} />
        ))}
      {serie(8).map((i) => (
        <Doble key={i} x={168} y={15 + i * 13.4} />
      ))}
      <path
        d="M42 58l10-12M42 66l10 12M88 37l12-8M88 43l12 5M88 81l12-5M88 87l12 8M136 26h12M136 50h12M136 74h12M136 98h12"
        stroke="#8f80ad"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <Nombre si={n} x={24} y={84}>
        1
      </Nombre>
      <Nombre si={n} x={70} y={106}>
        2
      </Nombre>
      <Nombre si={n} x={118} y={118}>
        4
      </Nombre>
      <Nombre si={n} x={40} y={22}>
        En cada ciclo
      </Nombre>
      <Nombre si={n} x={40} y={32}>
        se duplica
      </Nombre>
    </>
  ),
  discos: ({ r, n }) => (
    <>
      <Discos r={r} />
      <Nombre si={n && !r} x={28} y={24} a={[72, 42]}>
        Antibiótico A
      </Nombre>
      <Nombre si={n && !r} x={176} y={116} a={[128, 96]}>
        Bacterias
      </Nombre>
      <Nombre si={n && r} x={24} y={24} a={[64, 38]}>
        Halo
      </Nombre>
      <Nombre si={n && r} x={172} y={118} a={[108, 88]}>
        Sin halo
      </Nombre>
    </>
  ),
  "tabla-halo": ({ n }) => (
    <>
      <Discos r x={52} e={0.82} />
      <path
        d="M17 49h31M17 45v8M48 45v8"
        stroke="#ffe066"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect x="110" y="16" width="84" height="92" rx="5" fill="#f6f1ff" />
      <path d="M110 40h84M110 62h84M110 84h84M138 16v92" stroke="#c9bbe6" strokeWidth="1.4" />
      {["A", "B", "C"].map((l, i) => (
        <text
          key={l}
          x="124"
          y={55 + i * 22}
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill="#1c1230"
        >
          {l}
        </text>
      ))}
      <text x="166" y="32" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#5d5175">
        Resultado
      </text>
      {(
        [
          ["Sensible", "#0b6b52"],
          ["Intermedio", "#8a5200"],
          ["Resistente", "#b8174f"],
        ] as const
      ).map(([s, c], i) => (
        <text
          key={s}
          x="166"
          y={54 + i * 22}
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fill={c}
        >
          {s}
        </text>
      ))}
      <Nombre si={n} x={52} y={122}>
        Se mide en milímetros
      </Nombre>
      <Flecha d="M100 62h4" punta={[107, 62]} giro={0} />
    </>
  ),
} satisfies Figuras;
