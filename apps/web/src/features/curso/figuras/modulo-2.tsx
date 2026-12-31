import type { ReactNode } from "react";
import {
  Bacilo,
  Coco,
  coseno,
  disperso,
  Flecha,
  Nombre,
  PASO,
  type Pincel,
  seno,
  serie,
} from "@/features/tarjetas/trazos";
import type { Figuras } from "./tipo";

const OVILLO =
  "M78 62c4-14 16-15 19-6s10 9 13-2 14-8 12 4-13 9-17 5-9 1-4 7 12 5 17 0M80 66c6 9 14 2 15-5s-6-12-11-6 3 14 9 12";

/** Bacteria en corte. Los puntos de la actividad "señalar" usan estas coordenadas. */
function Corte({ t }: { t: Pincel["t"] }) {
  return (
    <>
      <path
        d="M44 64C34 52 28 74 20 60S8 66 2 56"
        fill="none"
        stroke="#ffc470"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <rect
        x="38"
        y="20"
        width="132"
        height="88"
        rx="44"
        fill="#7cc8f7"
        opacity=".16"
        stroke="#7cc8f7"
        strokeDasharray="1 3"
      />
      <rect x="44" y="26" width="120" height="76" rx="38" fill="#8b5cf6" />
      <rect x="50" y="32" width="108" height="64" rx="32" fill="#ffd48a" />
      <rect x="52.6" y="34.6" width="102.8" height="58.8" rx="29.4" fill="#4a1836" />
      <rect
        x="52.6"
        y="34.6"
        width="102.8"
        height="58.8"
        rx="29.4"
        fill={t("rosa")}
        opacity=".34"
      />
      {serie(44).map((i) => {
        const a = disperso(i, 3) * 6.28;
        const q = 0.35 + Math.sqrt(disperso(i, 5)) * 0.6;
        return (
          <circle
            key={i}
            cx={104 + coseno(a) * q * 45}
            cy={64 + seno(a) * q * 25}
            r="1.7"
            fill="#5fe3bd"
          />
        );
      })}
      <path
        d={OVILLO}
        fill="none"
        stroke="#4a1836"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={OVILLO}
        fill="none"
        stroke="#ffe066"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="138" cy="80" r="6.5" fill="#4a1836" stroke="#ffe066" strokeWidth="2.6" />
      {[
        [62, 80],
        [68, 76],
        [60, 73],
      ].map(([x, y]) => (
        <circle key={`${x}`} cx={x} cy={y} r="3" fill="#5fe3bd" stroke="#0a5c47" />
      ))}
    </>
  );
}

/** Membrana: dos filas de lípidos. */
function Bicapa({ x, y, ancho, color }: { x: number; y: number; ancho: number; color: string }) {
  return (
    <g>
      {serie(Math.floor(ancho / 5.6)).map((i) => (
        <g key={i} transform={`translate(${x + 2.8 + i * 5.6} ${y})`}>
          <path d="M-1 2v4M1 2v4M-1 8v4M1 8v4" stroke="#ffe3ae" strokeWidth=".8" />
          <circle r="2.4" fill={color} />
          <circle cy="14" r="2.4" fill={color} />
        </g>
      ))}
    </g>
  );
}

function Pared({ x, y, capas }: { x: number; y: number; capas: number }) {
  return (
    <g>
      {serie(capas).map((i) => (
        <path
          key={i}
          d={`M${x} ${y + i * 6.4}h84`}
          stroke="#a78bfa"
          strokeWidth="4.2"
          strokeDasharray="9 2.5"
          strokeDashoffset={(i % 2) * 5}
        />
      ))}
      {serie(capas - 1).map((i) =>
        serie(8).map((k) => (
          <path
            key={`${i}-${k}`}
            d={`M${x + 5 + k * 10.5 + (i % 2) * 5} ${y + 2 + i * 6.4}v2.6`}
            stroke="#e4d8ff"
            strokeWidth="1.2"
          />
        )),
      )}
    </g>
  );
}

const Tenue = ({ si, children }: { si: boolean; children: ReactNode }) => (
  <g style={{ ...PASO, opacity: si ? 0.28 : 1 }}>{children}</g>
);

/** La célula. */
export const MODULO_2 = {
  "pro-eu": ({ t, r, n }) => (
    <>
      <rect x="14" y="46" width="52" height="30" rx="15" fill={t("rosa")} />
      <path
        d="M27 61c4-9 10-4 11 1s8 5 9-2 8-2 5 4-12 5-15 1-10 2-10-4Z"
        fill="none"
        stroke="#ffe066"
        strokeWidth="2"
      />
      <path
        d="M84 66c-4-30 20-54 52-52s56 24 52 54-30 48-58 46-43-22-46-48Z"
        fill={t("azul")}
        opacity=".85"
      />
      <g style={{ ...PASO, transformOrigin: "136px 62px", transform: r ? "scale(1.12)" : "none" }}>
        <circle
          cx="136"
          cy="62"
          r="23"
          fill={t("violeta")}
          stroke={r ? "#fff" : "#d9cdf5"}
          strokeWidth={r ? 3 : 1.6}
        />
        <path
          d="M120 62c5-13 13-6 15 1s11 6 13-3 9-2 5 6-17 8-21 1-12 3-12-5Z"
          fill="none"
          stroke="#ffe066"
          strokeWidth="2.2"
        />
      </g>
      <path
        d="M102 84q5-8 10 0t10 0M158 88q5-8 10 0t10-3M104 40q5-7 10 0"
        stroke="#ffc470"
        strokeWidth="3.4"
        strokeLinecap="round"
        fill="none"
      />
      <Nombre si={n} x={40} y={94} fuerte>
        Procariota
      </Nombre>
      <Nombre si={n} x={136} y={126} fuerte>
        Eucariota
      </Nombre>
      <Nombre si={n && r} x={42} y={26} a={[42, 56]}>
        ADN suelto
      </Nombre>
      <Nombre si={n && r} x={136} y={12} a={[136, 38]}>
        Núcleo
      </Nombre>
    </>
  ),
  blanco: ({ t, n }) => (
    <>
      <rect
        x="14"
        y="34"
        width="76"
        height="44"
        rx="22"
        fill="none"
        stroke="#8b5cf6"
        strokeWidth="6"
        strokeDasharray="30 7"
      />
      <rect x="20" y="40" width="64" height="32" rx="16" fill={t("rosa")} />
      {[
        [30, 20, 60],
        [56, 16, 90],
        [80, 22, 120],
      ].map(([x = 0, y = 0, g = 0]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${g})`}>
          <path
            d="M-7 0h14M3-4l4 4-4 4"
            stroke="#ffd400"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
      <circle cx="150" cy="56" r="32" fill={t("azul")} opacity=".9" />
      <circle cx="150" cy="56" r="12" fill={t("violeta")} />
      <path
        d="M112 26c-7 6-8 12-6 20"
        stroke="#ffd400"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M102 40l4 7 6-5"
        stroke="#ffd400"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <Nombre si={n} x={52} y={100}>
        Bacteria:
      </Nombre>
      <Nombre si={n} x={52} y={111}>
        la pared se rompe
      </Nombre>
      <Nombre si={n} x={150} y={104}>
        Tu célula:
      </Nombre>
      <Nombre si={n} x={150} y={115}>
        no tiene pared
      </Nombre>
    </>
  ),
  "bacteria-corte": ({ t, r, n }) => (
    <>
      <Corte t={t} />
      <Nombre si={n && !r} x={64} y={13} a={[96, 56]}>
        Nucleoide
      </Nombre>
      <Nombre si={n && !r} x={164} y={122} a={[140, 85]}>
        Plásmido
      </Nombre>
      <Nombre si={n && !r} x={46} y={122} a={[62, 81]}>
        Ribosomas
      </Nombre>
      <Nombre si={n && r} x={58} y={13} a={[96, 29]}>
        Pared
      </Nombre>
      <Nombre si={n && r} x={150} y={13} a={[130, 34]}>
        Membrana
      </Nombre>
      <Nombre si={n && r} x={158} y={124} a={[146, 103]}>
        Cápsula
      </Nombre>
    </>
  ),
  "bacteria-corte-muda": ({ t }) => <Corte t={t} />,
  "bacteria-fuera": ({ t, n }) => (
    <>
      {serie(3).map((i) => (
        <path
          key={i}
          d={`M70 ${56 + i * 9}c-12-${12 - i * 5} -16 12-28 ${2 + i * 2}s-16 10-${32 + i * 2} ${i * 5 - 3}`}
          fill="none"
          stroke="#ffc470"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      ))}
      {serie(26).map((i) => {
        const arriba = i % 2 === 0;
        const x = 84 + (i >> 1) * 7;
        return (
          <path
            key={i}
            d={arriba ? `M${x} 44l${(i % 4) - 1}-12` : `M${x} 86l${(i % 4) - 1} 12`}
            stroke="#ffb3cb"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        );
      })}
      <Bacilo x={125} y={65} l={118} g={44} f={t("rosa")} />
      <Nombre si={n} x={34} y={104} a={[30, 74]}>
        Flagelo
      </Nombre>
      <Nombre si={n} x={136} y={118} a={[126, 95]}>
        Fimbrias
      </Nombre>
    </>
  ),
  malla: ({ n }) => (
    <>
      {serie(4).map((f) =>
        serie(11).map((c) => {
          const x = 4 + c * 18 + (f % 2) * 9;
          const y = 22 + f * 24;
          return (
            <g key={`${f}-${c}`}>
              {f < 3 && (
                <path
                  d={`M${x} ${y}l${f % 2 ? -9 : 9} 24`}
                  stroke="#ffc470"
                  strokeWidth="1.8"
                  strokeDasharray="2.5 1.5"
                />
              )}
              <path d={`M${x} ${y}h18`} stroke="#6d47c9" strokeWidth="2" />
              <path
                d={`M${x} ${y - 5}l4.3 2.5v5l-4.3 2.5l-4.3-2.5v-5Z`}
                fill={c % 2 ? "#a78bfa" : "#7cc8f7"}
              />
            </g>
          );
        }),
      )}
      {[28, 112, 168].map((x) => (
        <Flecha key={x} d={`M${x} 124v-13`} punta={[x, 109]} giro={-90} color="#8fd0ff" />
      ))}
      <Nombre si={n} x={70} y={124} color="#bfe3ff">
        Agua que empuja
      </Nombre>
      <Nombre si={n} x={52} y={12} a={[58, 20]}>
        Azúcares
      </Nombre>
      <Nombre si={n} x={148} y={12} a={[143, 34]}>
        Péptidos
      </Nombre>
    </>
  ),
  paredes: ({ r, n }) => (
    <>
      <Tenue si={r}>
        <Pared x={8} y={34} capas={8} />
        {[22, 48, 74].map((x) => (
          <path key={x} d={`M${x} 26v62`} stroke="#5fe3bd" strokeWidth="2" strokeDasharray="4 2" />
        ))}
        <Bicapa x={8} y={93} ancho={86} color="#ff6b9a" />
      </Tenue>
      <Tenue si={!r}>
        {serie(7).map((i) => (
          <path
            key={i}
            d={`M${113 + i * 12} 38c-4-6 4-8 0-14s3-7 1-10`}
            stroke="#f5b04c"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        ))}
        <Bicapa x={108} y={42} ancho={86} color="#f5b04c" />
        <Pared x={108} y={76} capas={1} />
        <Bicapa x={108} y={93} ancho={86} color="#ff6b9a" />
      </Tenue>
      <Nombre si={n} x={50} y={18} fuerte>
        Grampositiva
      </Nombre>
      <Nombre si={n} x={150} y={11} fuerte>
        Gramnegativa
      </Nombre>
      <Nombre si={n && !r} x={150} y={44} a={[76, 30]}>
        Ácidos teicoicos
      </Nombre>
      <Nombre si={n && !r} x={150} y={70} a={[92, 62]}>
        Pared gruesa
      </Nombre>
      <Nombre si={n && !r} x={150} y={106} a={[94, 100]}>
        Membrana
      </Nombre>
      <Nombre si={n && r} x={48} y={34} a={[112, 28]}>
        LPS
      </Nombre>
      <Nombre si={n && r} x={48} y={54} a={[108, 49]}>
        Membrana externa
      </Nombre>
      <Nombre si={n && r} x={48} y={80} a={[108, 76]}>
        Pared delgada
      </Nombre>
      <Nombre si={n && r} x={48} y={106} a={[108, 100]}>
        Membrana interna
      </Nombre>
    </>
  ),
  formas: ({ t, n }) => (
    <>
      <Coco x={36} y={34} r={15} f={t("violeta")} />
      <Bacilo x={104} y={34} l={54} g={22} f={t("rosa")} />
      <path
        d="M150 44c4-22 26-24 34-10"
        fill="none"
        stroke={t("verde")}
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M48 98q9-19 18 0t18 0 18 0 18 0 18 0 14-10"
        fill="none"
        stroke="#7d4300"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M48 97q9-19 18 0t18 0 18 0 18 0 18 0 14-10"
        fill="none"
        stroke="#f5a02c"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <Nombre si={n} x={36} y={62}>
        Coco
      </Nombre>
      <Nombre si={n} x={104} y={62}>
        Bacilo
      </Nombre>
      <Nombre si={n} x={168} y={62}>
        Curva
      </Nombre>
      <Nombre si={n} x={100} y={123}>
        Espiral
      </Nombre>
    </>
  ),
  agrupaciones: ({ t, r, n }) => (
    <>
      <g style={{ ...PASO, opacity: r ? 0.25 : 1 }}>
        <Coco x={24} y={40} r={9} f={t("rosa")} />
        <Coco x={39} y={44} r={9} f={t("rosa")} />
        <Coco x={26} y={72} r={9} f={t("rosa")} />
        <Coco x={40} y={66} r={9} f={t("rosa")} />
      </g>
      {serie(8).map((i) => (
        <Coco key={i} x={70 + i * 8.3} y={52 + seno(i * 0.8) * 9} r={6.6} f={t("azul")} />
      ))}
      {[
        [158, 40],
        [170, 45],
        [150, 50],
        [163, 55],
        [176, 57],
        [153, 63],
        [167, 68],
        [158, 76],
        [180, 69],
        [172, 80],
      ].map(([x = 0, y = 0]) => (
        <Coco key={`${x}-${y}`} x={x} y={y} r={7.4} f={t("violeta")} />
      ))}
      <Nombre si={n && !r} x={32} y={104}>
        Parejas
      </Nombre>
      <Nombre si={n && !r} x={98} y={104}>
        Cadena
      </Nombre>
      <Nombre si={n && !r} x={165} y={104}>
        Racimo
      </Nombre>
      <Nombre si={n && r} x={92} y={104} fuerte>
        Streptococcus
      </Nombre>
      <Nombre si={n && r} x={163} y={104} fuerte>
        Staphylococcus
      </Nombre>
    </>
  ),
  "campo-formas": ({ t, u }) => (
    <>
      <clipPath id={u("campo")}>
        <circle cx="100" cy="65" r="63" />
      </clipPath>
      <circle cx="100" cy="65" r="63" fill="#f8f5ef" />
      <g clipPath={`url(#${u("campo")})`}>
        {serie(30).map((i) => (
          <circle
            key={i}
            cx={38 + disperso(i, 1) * 124}
            cy={3 + disperso(i, 2) * 124}
            r={0.6 + disperso(i, 3)}
            fill="#cdbfb0"
          />
        ))}
        {[
          [68, 32],
          [76, 31],
          [83, 36],
          [65, 40],
          [73, 39],
          [80, 43],
          [69, 47],
          [77, 49],
        ].map(([x = 0, y = 0]) => (
          <Coco key={`${x}-${y}`} x={x} y={y} r={4.6} f={t("violeta")} />
        ))}
        {serie(9).map((i) => (
          <Coco key={i} x={108 + i * 4.6} y={35 + seno(i * 0.8) * 7} r={3.7} f={t("violeta")} />
        ))}
        <Bacilo x={64} y={82} giro={-30} l={19} g={7} f={t("rosa")} />
        <Bacilo x={81} y={88} giro={42} l={19} g={7} f={t("rosa")} />
        <Bacilo x={70} y={101} giro={4} l={19} g={7} f={t("rosa")} />
        <path
          d="M112 84q4-9 8 0t8 0 8 0 8 0M116 99q4-9 8 0t8 0 8 0"
          fill="none"
          stroke="#c2255c"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </g>
      <circle cx="100" cy="65" r="63" fill="none" stroke="#0b0714" strokeWidth="4" />
    </>
  ),
} satisfies Figuras;
