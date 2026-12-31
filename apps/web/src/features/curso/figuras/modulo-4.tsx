import {
  coseno,
  Flecha,
  Globulo,
  Nombre,
  PASO,
  type Pincel,
  seno,
  serie,
  Virus,
} from "@/features/tarjetas/trazos";
import type { Figuras } from "./tipo";

function Levadura({
  x,
  y,
  giro = 0,
  yema = 0,
  t,
}: {
  x: number;
  y: number;
  giro?: number;
  yema?: number;
  t: Pincel["t"];
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`}>
      {yema > 0 && <ellipse cx={15 + yema * 0.4} rx={yema} ry={yema * 0.86} fill={t("lugol")} />}
      <ellipse rx="17" ry="14" fill={t("lugol")} />
      <circle cx="-3" cy="1" r="5" fill={t("violeta")} />
      <ellipse cx="-6" cy="-7" rx="5" ry="2.6" fill="#fff" opacity=".55" />
    </g>
  );
}

const HIFAS =
  "M10 124C30 100 44 92 66 74S108 50 128 18M66 74c22 0 40 8 62 4M44 92c16 10 30 12 44 26M128 78c18-4 30-14 52-12M106 47c20 2 34-8 52-18M88 118c14-4 30-10 50-6";

/** Virus, hongos y parásitos. */
export const MODULO_4 = {
  virus: ({ t, r, n }) => (
    <>
      <g style={{ ...PASO, transform: r ? "translate(-46px, 0)" : "none" }}>
        <Virus x={100} y={65} r={38} f={t("rosa")} />
        <circle cx="100" cy="65" r="31" fill="#2b0a1b" />
        <path
          d="M100 42l20 11.5v23L100 88 80 76.5v-23Z"
          fill="#3c1f7a"
          stroke="#b9a2ff"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <path
          d="M88 62c4-9 9 7 13-1s8 7 11 0M89 72c4-8 9 6 12-1s7 6 10 0"
          stroke="#ffd400"
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <Nombre si={n && !r} x={34} y={24} a={[92, 68]} color="#ffe066">
        ADN o ARN
      </Nombre>
      <Nombre si={n && !r} x={168} y={24} a={[118, 53]} color="#d8caff">
        Cápside
      </Nombre>
      <Nombre si={n && !r} x={164} y={118} a={[128, 87]} color="#ffb3cb">
        Envoltura
      </Nombre>
      <g style={{ ...PASO, opacity: r ? 1 : 0 }}>
        <g transform="translate(150 44) rotate(-30)">
          <rect x="-24" y="-10" width="48" height="20" rx="10" fill="#f6f1ff" />
          <path d="M0-10h14a10 10 0 0 1 0 20H0Z" fill={t("verde")} />
        </g>
        <path
          d="M130 24l40 40M170 24l-40 40"
          stroke="#ff4d5e"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      <Nombre si={n && r} x={150} y={92}>
        Sin pared,
      </Nombre>
      <Nombre si={n && r} x={150} y={103}>
        sin ribosomas
      </Nombre>
    </>
  ),
  "ciclo-viral": ({ t, r, n }) => (
    <>
      <path
        d="M0 34c30-10 60 4 92 0s70-12 108-2v98H0Z"
        fill="#5a1b45"
        stroke="#ff9dbb"
        strokeWidth="2.4"
      />
      <ellipse cx="100" cy="98" rx="30" ry="20" fill={t("violeta")} />
      {(
        [
          [24, 19, 1],
          [38, 56, 2],
          [78, 82, 3],
          [140, 72, 4],
          [172, 16, 5],
        ] as const
      ).map(([x, y, i]) => (
        <g key={i} style={{ ...PASO, opacity: r || i === 1 ? 1 : 0.16 }}>
          {i === 3 ? (
            <path
              d="M64 76c4-8 8 6 12-1s8 6 12-1M64 86c4-8 8 6 12-1s8 6 12-1M64 96c4-8 8 6 12-1s8 6 12-1"
              stroke="#ffd400"
              strokeWidth="2.4"
              fill="none"
              strokeLinecap="round"
            />
          ) : (
            <Virus x={x} y={y} r={i === 4 ? 7 : 8.5} f={t("verde")} punta="#5fe3bd" />
          )}
          {i === 4 && <Virus x={x + 22} y={y + 12} r={7} f={t("verde")} punta="#5fe3bd" />}
          {i === 5 && <Virus x={x - 24} y={y + 1} r={8.5} f={t("verde")} punta="#5fe3bd" />}
        </g>
      ))}
      <path d="M22 32l-3 6M26 32l3 6" stroke="#ffe3ae" strokeWidth="2.6" strokeLinecap="round" />
      {r && (
        <>
          <Flecha d="M30 34l3 7" punta={[34, 43]} giro={68} />
          <Flecha d="M48 64l10 6" punta={[60, 71]} giro={30} />
          <Flecha d="M98 78l22-4" punta={[123, 73]} giro={-10} />
          <Flecha d="M160 62l6-24" punta={[167, 35]} giro={-76} />
        </>
      )}
      <Nombre si={n} x={52} y={16}>
        1 Se une
      </Nombre>
      <Nombre si={n && r} x={64} y={54}>
        2 Entra
      </Nombre>
      <Nombre si={n && r} x={76} y={118}>
        3 Se copia
      </Nombre>
      <Nombre si={n && r} x={158} y={108}>
        4 Se arma
      </Nombre>
      <Nombre si={n && r} x={118} y={16}>
        5 Sale
      </Nombre>
    </>
  ),
  levadura: ({ t, r, n }) => (
    <>
      <g style={{ ...PASO, opacity: r ? 1 : 0 }}>
        <path
          d="M58 70C90 62 100 40 132 34s40-14 66-26M96 52c18 10 30 26 58 28s30 10 46 14M132 34c10 12 30 12 50 10"
          stroke="#f5a02c"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <Levadura x={48} y={66} giro={-20} yema={10} t={t} />
      <g style={{ ...PASO, opacity: r ? 0 : 1 }}>
        <Levadura x={104} y={36} giro={24} t={t} />
        <Levadura x={150} y={76} giro={-52} yema={12} t={t} />
        <Levadura x={96} y={94} giro={10} yema={6} t={t} />
      </g>
      <Nombre si={n && !r} x={52} y={26} a={[48, 62]}>
        Núcleo
      </Nombre>
      <Nombre si={n && !r} x={168} y={26} a={[163, 58]}>
        Yema
      </Nombre>
      <Nombre si={n && r} x={136} y={118} fuerte>
        Forma hilos e invade
      </Nombre>
    </>
  ),
  moho: ({ t, r, n }) => (
    <>
      <path d={HIFAS} stroke="#0a5c47" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d={HIFAS} stroke="#34d3a6" strokeWidth="5.4" fill="none" strokeLinecap="round" />
      {[
        [128, 18],
        [158, 29],
        [180, 66],
      ].map(([x = 0, y = 0]) => (
        <g key={x}>
          {serie(9).map((i) => (
            <circle
              key={i}
              cx={x + coseno(i * 0.7 - 2.8) * 9}
              cy={y - 3 + seno(i * 0.7 - 2.8) * 9}
              r="2.5"
              fill="#c4ffe8"
            />
          ))}
          <circle cx={x} cy={y - 2} r="5" fill={t("verde")} />
        </g>
      ))}
      <g style={{ ...PASO, opacity: r ? 1 : 0.9 }}>
        <Levadura x={34} y={34} giro={-16} yema={10} t={t} />
      </g>
      <Nombre si={n} x={34} y={62}>
        Levadura
      </Nombre>
      <Nombre si={n} x={156} y={98} a={[126, 80]}>
        Hifas
      </Nombre>
      <Nombre si={n} x={92} y={14} a={[121, 14]}>
        Esporas
      </Nombre>
    </>
  ),
  parasitos: ({ t, r, n }) => (
    <>
      <path
        d="M46 22c17 0 25 15 22 34-3 18-14 34-22 40-8-6-19-22-22-40-3-19 5-34 22-34Z"
        fill={t("verde")}
      />
      <circle cx="38" cy="46" r="7" fill="#eafff7" />
      <circle cx="54" cy="46" r="7" fill="#eafff7" />
      <circle cx="38" cy="46" r="3" fill="#3b1487" />
      <circle cx="54" cy="46" r="3" fill="#3b1487" />
      <path
        d="M30 74c-8 10-12 12-20 16M62 74c8 10 12 12 20 16M42 94c-3 10-4 14-8 22M50 94c3 10 4 14 8 22"
        stroke="#c4ffe8"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M104 100c10-34 30 4 42-26s28-24 36-46"
        stroke="#7d4300"
        strokeWidth="13"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M104 100c10-34 30 4 42-26s28-24 36-46"
        stroke="#ffd9a8"
        strokeWidth="9.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M104 100c10-34 30 4 42-26s28-24 36-46"
        stroke="#c98a4b"
        strokeWidth="9"
        strokeDasharray="1 4"
        fill="none"
        opacity=".55"
      />
      {[
        [170, 88],
        [184, 98],
        [160, 104],
      ].map(([x, y]) => (
        <g key={x}>
          <ellipse
            cx={x}
            cy={y}
            rx="7"
            ry="5.2"
            fill="#b9793a"
            stroke="#ffd9a8"
            strokeWidth="1.5"
          />
        </g>
      ))}
      <Nombre si={n} x={46} y={13} fuerte>
        Protozoo
      </Nombre>
      <Nombre si={n} x={126} y={22} fuerte>
        Helminto
      </Nombre>
      <Nombre si={n && r} x={46} y={127}>
        Una célula
      </Nombre>
      <Nombre si={n && r} x={116} y={124}>
        Muchas células
      </Nombre>
      <Nombre si={n && r} x={176} y={122}>
        Huevos
      </Nombre>
    </>
  ),
  mosquito: ({ t, n }) => (
    <>
      <g strokeLinecap="round" fill="none">
        <path
          d="M52 58c-14-24-2-42 16-44 4 18-2 34-12 44M62 58c4-24 22-36 38-30-2 18-16 30-34 32"
          fill="#cfe3ee"
          opacity=".4"
          stroke="#cfe3ee"
        />
        <path
          d="M44 66c-16 6-22 20-26 38M52 70c-8 14-8 24-10 42M66 70c10 10 12 24 14 42M74 66c16 4 22 16 28 32"
          stroke="#b9a6e6"
          strokeWidth="2.2"
        />
        <path d="M38 62L12 84" stroke="#b9a6e6" strokeWidth="2.6" />
      </g>
      <ellipse cx="82" cy="70" rx="24" ry="8" fill={t("rojo")} transform="rotate(14 82 70)" />
      <circle cx="58" cy="62" r="11" fill={t("gris")} />
      <circle cx="43" cy="61" r="7" fill={t("gris")} />
      <circle cx="40" cy="59" r="2.2" fill="#0b0714" />
      <path
        d="M108 40C120 30 128 26 134 24"
        stroke="#fff"
        strokeDasharray="2 3"
        strokeWidth="1.4"
      />
      <circle cx="158" cy="56" r="33" fill="#f8efe4" />
      <Globulo x={146} y={44} r={12} f={t("rojo")} />
      <Globulo x={170} y={52} r={12} f={t("rojo")} />
      <Globulo x={152} y={70} r={12} f={t("rojo")} />
      <circle cx="170" cy="52" r="5" fill="none" stroke="#3b1487" strokeWidth="2.2" />
      <circle cx="174.5" cy="49" r="2" fill="#3b1487" />
      <circle cx="158" cy="56" r="33" fill="none" stroke="#e8f1fb" strokeWidth="2.6" />
      <Nombre si={n} x={64} y={126}>
        Anopheles
      </Nombre>
      <Nombre si={n} x={156} y={108} a={[170, 57]}>
        Plasmodium
      </Nombre>
    </>
  ),
} satisfies Figuras;
