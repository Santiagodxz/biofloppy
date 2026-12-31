import {
  Anticuerpo,
  Bacilo,
  Coco,
  coseno,
  disperso,
  Flecha,
  Globulo,
  Nombre,
  PASO,
  type Pincel,
  seno,
  serie,
  Tubo,
} from "@/features/tarjetas/trazos";
import type { Figuras } from "./tipo";

/** Un glóbulo rojo con sus antígenos: triángulos para A y cuadrados para B. */
function Marcado({
  x,
  y,
  r = 17,
  a,
  b,
  t,
}: {
  x: number;
  y: number;
  r?: number;
  a?: boolean;
  b?: boolean;
  t: Pincel["t"];
}) {
  return (
    <g>
      {serie(8).map((i) => {
        const q = i * 45;
        const esA = a && (!b || i % 2 === 0);
        if (!a && !b) return null;
        return (
          <g
            key={i}
            transform={`translate(${x} ${y}) rotate(${q}) translate(0 ${-r * 1.14}) scale(${Math.max(0.52, r / 17)})`}
          >
            {esA ? (
              <path d="M-3.6 3L0-4.2 3.6 3Z" fill="#ffd400" />
            ) : (
              <rect x="-3" y="-3.5" width="6" height="6" fill="#5bb8f5" />
            )}
          </g>
        );
      })}
      <Globulo x={x} y={y} r={r} f={t("rojo")} />
    </g>
  );
}

const Hexagono = ({ x, y, e = 1 }: { x: number; y: number; e?: number }) => (
  <path
    d="M0-6l5.2 3v6L0 6l-5.2-3v-6Z"
    transform={`translate(${x} ${y}) scale(${e})`}
    fill="#ffd9a0"
    stroke="#b45309"
    strokeWidth="1.4"
  />
);

const CAMPANA = "M10 104C40 104 58 96 72 66S92 22 100 22s14 14 28 44 32 38 62 38Z";

/** Bioanálisis. */
export const MODULO_8 = {
  fases: ({ r, n }) => (
    <>
      {(
        [
          ["Antes", "#5bb8f5", 66],
          ["Durante", "#34d3a6", 16],
          ["Después", "#ff6b9a", 48],
        ] as const
      ).map(([s, c, h], i) => (
        <g key={s}>
          <rect
            x={14 + i * 62}
            y={r ? 88 - h : 34}
            width="48"
            height={r ? h : 42}
            rx="5"
            fill={c}
            opacity=".9"
            style={PASO}
          />
          <Nombre si={n} x={38 + i * 62} y={104} fuerte>
            {s}
          </Nombre>
        </g>
      ))}
      <g style={{ ...PASO, opacity: r ? 0 : 1 }}>
        <path d="M34 42h8v18a4 4 0 0 1-8 0Z" fill="#fff" />
        <path d="M34 52h8v8a4 4 0 0 1-8 0Z" fill="#c0141b" />
        <circle cx="100" cy="55" r="11" fill="#fff" />
        <path
          d="M100 48v7l5 3"
          stroke="#0b6b52"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
        <rect x="152" y="42" width="20" height="26" rx="2" fill="#fff" />
        <path d="M156 49h12M156 55h12M156 61h7" stroke="#b8174f" strokeWidth="1.8" />
        <path d="M63 55h10M125 55h10" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      {r && <path d="M8 88h184" stroke="#d9cdf5" strokeWidth="1.6" />}
      <Nombre si={n} x={100} y={124}>
        {r ? "Dónde ocurren más errores" : "Las tres fases de un análisis"}
      </Nombre>
    </>
  ),
  rotulo: ({ t, n, u }) => (
    <>
      <g transform="rotate(-10 64 64)">
        <Tubo x={64} y={12} w={34} h={104} u={u}>
          <path d="M44 34h44v90H44z" fill={t("rojo")} />
        </Tubo>
        <rect x="46" y="4" width="36" height="13" rx="4" fill="#7a5cc7" />
        <rect x="45" y="48" width="38" height="40" rx="2" fill="#fff" />
        <path d="M49 55h26M49 61h20" stroke="#1c1230" strokeWidth="2.2" />
        <path
          d="M50 68v14M53 68v14M57 68v14M59.5 68v14M64 68v14M67 68v14M71 68v14M74 68v14M78 68v14"
          stroke="#1c1230"
          strokeWidth="1.5"
        />
      </g>
      {["Nombre", "Número", "Fecha y hora"].map((s, i) => (
        <g key={s}>
          <circle cx="116" cy={38 + i * 26} r="8" fill="#0f8f6b" />
          <path
            d={`M112.5 ${38 + i * 26}l2.6 2.8 4.6-5.4`}
            stroke="#fff"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <Nombre si={n} x={130} y={41 + i * 26} lado="start" fuerte>
            {s}
          </Nombre>
        </g>
      ))}
    </>
  ),
  sangre: ({ t, r, n, u }) => (
    <>
      <Tubo x={60} y={10} w={36} h={108} u={u}>
        <rect
          x="40"
          y="26"
          width="40"
          height="100"
          fill="#c0141b"
          style={{ ...PASO, opacity: r ? 0 : 1 }}
        />
        <rect
          x="40"
          y="26"
          width="40"
          height="50"
          fill="#f3c74f"
          style={{ ...PASO, opacity: r ? 1 : 0 }}
        />
        <rect
          x="40"
          y="75"
          width="40"
          height="4.5"
          fill="#f6efe2"
          style={{ ...PASO, opacity: r ? 1 : 0 }}
        />
        <rect
          x="40"
          y="79.5"
          width="40"
          height="44"
          fill="#a3101a"
          style={{ ...PASO, opacity: r ? 1 : 0 }}
        />
        <g style={{ ...PASO, opacity: r ? 0 : 1 }}>
          {serie(22).map((i) => (
            <Globulo
              key={i}
              x={45 + disperso(i, 1) * 30}
              y={34 + disperso(i, 2) * 76}
              r={4}
              f={t("rojo")}
            />
          ))}
        </g>
      </Tubo>
      <Nombre si={n && r} x={96} y={52} lado="start" a={[70, 50]} fuerte>
        Plasma
      </Nombre>
      <Nombre si={n && r} x={96} y={76} lado="start" a={[70, 77]}>
        Blancos y plaquetas
      </Nombre>
      <Nombre si={n && r} x={96} y={102} lado="start" a={[70, 98]} fuerte>
        Glóbulos rojos
      </Nombre>
      <Nombre si={n && !r} x={96} y={60} lado="start" fuerte>
        Todo mezclado
      </Nombre>
      <Nombre si={n && !r} x={96} y={72} lado="start">
        antes de girar
      </Nombre>
    </>
  ),
  "celulas-sangre": ({ t, n }) => (
    <>
      <Globulo x={36} y={46} r={20} f={t("rojo")} />
      <Globulo x={54} y={76} r={15} f={t("rojo")} />
      <circle cx="104" cy="56" r="26" fill={t("azul")} />
      <path d="M92 48c4-8 14-6 14 2s10 4 11 12-9 10-14 4-15-8-11-18Z" fill={t("violeta")} />
      {[
        [156, 42],
        [174, 54],
        [160, 66],
        [180, 74],
        [164, 84],
      ].map(([x = 0, y = 0], i) => (
        <path
          key={x}
          d="M-6-1c1-5 7-6 9-3s5 2 4 6-6 5-9 3-5-2-4-6Z"
          transform={`translate(${x} ${y}) rotate(${i * 50})`}
          fill={t("lugol")}
        />
      ))}
      <Nombre si={n} x={42} y={108} fuerte>
        Rojos
      </Nombre>
      <Nombre si={n} x={42} y={119} color="#d9cdf5">
        llevan oxígeno
      </Nombre>
      <Nombre si={n} x={104} y={108} fuerte>
        Blancos
      </Nombre>
      <Nombre si={n} x={104} y={119} color="#d9cdf5">
        defienden
      </Nombre>
      <Nombre si={n} x={166} y={108} fuerte>
        Plaquetas
      </Nombre>
      <Nombre si={n} x={166} y={119} color="#d9cdf5">
        tapan heridas
      </Nombre>
    </>
  ),
  glucosa: ({ t, n }) => (
    <>
      <path d="M0 14h200v40H0z" fill="#8c1220" />
      <path d="M0 14h200M0 54h200" stroke="#ff9d9d" strokeWidth="3" />
      {serie(11).map((i) => (
        <Hexagono key={i} x={10 + i * 18} y={26 + disperso(i, 1) * 18} e={0.95} />
      ))}
      <Globulo x={62} y={36} r={9} f={t("rojo")} />
      <Globulo x={142} y={34} r={9} f={t("rojo")} />
      <path
        d="M40 82c0-10 8-14 18-14h26v10h30V68h30c12 0 18 6 18 16v46H40Z"
        fill="#1d5a86"
        stroke="#8fd0ff"
        strokeWidth="2.4"
      />
      <path d="M84 68v10M114 68v10" stroke="#ffd400" strokeWidth="5" strokeLinecap="round" />
      <Flecha d="M99 56v26" punta={[99, 86]} giro={90} color="#fff" />
      <Hexagono x={78} y={102} />
      <Hexagono x={124} y={104} />
      <g transform="translate(150 68)">
        <circle r="7" fill="none" stroke="#5fe3bd" strokeWidth="3.6" />
        <path
          d="M-7 0h-20M-22 0v6M-16 0v5"
          stroke="#5fe3bd"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </g>
      <Nombre si={n} x={26} y={9} color="#ffb3b3">
        Sangre
      </Nombre>
      <Nombre si={n} x={174} y={84} color="#8ff0d0">
        Insulina
      </Nombre>
      <Nombre si={n} x={100} y={122}>
        Célula
      </Nombre>
    </>
  ),
  rinon: ({ r, n }) => (
    <>
      <path
        d="M104 14c30-6 46 20 44 50s-20 54-46 46c-20-7-6-28-10-46s-14-44 12-50Z"
        fill="#a33246"
        stroke="#ff9db0"
        strokeWidth="2.4"
      />
      <path
        d="M116 34c12 6 14 40 0 58M104 52c10 4 10 18 0 24"
        stroke="#ffc7d2"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M8 44h76" stroke="#d8303f" strokeWidth="13" strokeLinecap="round" />
      <path
        d="M94 78C84 92 80 104 80 128"
        stroke="#ffd400"
        strokeWidth="8"
        fill="none"
        opacity=".85"
        strokeLinecap="round"
      />
      {serie(14).map((i) => {
        const enSangre = i < (r ? 13 : 5);
        return (
          <rect
            key={i}
            x={enSangre ? 10 + ((i * 5.6) % 72) : 78 + disperso(i, 3) * 4}
            y={enSangre ? 39 + disperso(i, 1) * 8 : 92 + ((i * 7) % 32)}
            width="4"
            height="4"
            rx="1"
            fill="#fff"
            stroke="#5b21b6"
            strokeWidth=".8"
            style={PASO}
          />
        );
      })}
      <g style={{ ...PASO, opacity: r ? 1 : 0 }}>
        <path
          d="M108 50l26 26M134 50l-26 26"
          stroke="#ffd400"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
      <Nombre si={n} x={42} y={28}>
        Creatinina en sangre
      </Nombre>
      <Nombre si={n} x={48} y={116}>
        Sale con la orina
      </Nombre>
      <Nombre si={n} x={172} y={64} fuerte>
        Riñón
      </Nombre>
    </>
  ),
  tira: ({ t, n }) => (
    <>
      <rect x="26" y="8" width="26" height="112" rx="3" fill="#f6f1ff" />
      {["#e9d27a", "#7fb6a0", "#c98bb5", "#8a6d3b", "#d96a4a"].map((c, i) => (
        <rect key={c} x="29" y={14 + i * 16} width="20" height="12" rx="1.5" fill={c} />
      ))}
      {["pH", "Proteína", "Glucosa", "Sangre", "Leucocitos"].map((s, i) => (
        <Nombre key={s} si={n} x={58} y={23 + i * 16} lado="start">
          {s}
        </Nombre>
      ))}
      <circle cx="150" cy="60" r="42" fill="#f7f0cf" stroke="#e8f1fb" strokeWidth="3" />
      <g opacity=".95">
        <Coco x={136} y={44} r={8} f={t("azul")} />
        <Coco x={166} y={52} r={8} f={t("azul")} />
        <Bacilo x={150} y={72} giro={24} l={13} g={5} f={t("rosa")} />
        <Bacilo x={134} y={78} giro={-40} l={13} g={5} f={t("rosa")} />
        <Bacilo x={168} y={80} giro={70} l={13} g={5} f={t("rosa")} />
        <path d="M146 26l7 5-3 9h-8l-3-9Z" fill="#cfeaff" stroke="#5a87a8" strokeWidth="1.2" />
      </g>
      <Nombre si={n} x={150} y={118}>
        Al microscopio
      </Nombre>
    </>
  ),
  "grupos-rojos": ({ t, n }) => (
    <>
      {(
        [
          ["A", true, false],
          ["B", false, true],
          ["AB", true, true],
          ["O", false, false],
        ] as const
      ).map(([g, a, b], i) => (
        <g key={g}>
          <Marcado x={27 + i * 49} y={52} r={16} a={a} b={b} t={t} />
          <Nombre si={n} x={27 + i * 49} y={94} fuerte>
            {`Grupo ${g}`}
          </Nombre>
        </g>
      ))}
      <Nombre si={n} x={100} y={116} color="#d9cdf5">
        Triángulo: antígeno A. Cuadrado: antígeno B.
      </Nombre>
    </>
  ),
  aglutinacion: ({ t, r, n }) => (
    <>
      {[52, 148].map((x, k) => (
        <g key={x}>
          <circle
            cx={x}
            cy="58"
            r="44"
            fill="#f8efe4"
            opacity=".16"
            stroke="#e8f1fb"
            strokeWidth="2"
          />
          {serie(6).map((i) => {
            const junto = r && k === 0;
            const a = i * 1.047;
            const q = junto ? (i ? 14 : 0) : 15 + (i % 2) * 14;
            return (
              <g
                key={i}
                style={{
                  ...PASO,
                  transform: `translate(${x + coseno(a) * q}px, ${58 + seno(a) * q}px)`,
                }}
              >
                <Marcado x={0} y={0} r={7.2} a t={t} />
              </g>
            );
          })}
          {serie(6).map((i) => {
            const a = i * 1.047 + 0.5;
            const q = r && k === 0 ? 12 : 32;
            return (
              <g
                key={i}
                style={{
                  ...PASO,
                  transform: `translate(${x + coseno(a) * q}px, ${58 + seno(a) * q}px)`,
                }}
              >
                <Anticuerpo x={0} y={4} giro={i * 60} e={0.62} color={k ? "#5bb8f5" : "#ffd400"} />
              </g>
            );
          })}
        </g>
      ))}
      <Nombre si={n} x={52} y={116} fuerte>
        {r ? "Anti-A: grumos" : "Con anti-A"}
      </Nombre>
      <Nombre si={n} x={148} y={116} fuerte>
        {r ? "Anti-B: nada" : "Con anti-B"}
      </Nombre>
    </>
  ),
  intervalo: ({ n, u }) => (
    <>
      <clipPath id={u("centro")}>
        <rect x="46" y="0" width="108" height="130" />
      </clipPath>
      <path d={CAMPANA} fill="#ff6b9a" opacity=".75" />
      <path d={CAMPANA} fill="#34d3a6" clipPath={`url(#${u("centro")})`} />
      <path d="M8 104h184" stroke="#e8f1fb" strokeWidth="2" strokeLinecap="round" />
      <path d="M46 40v64M154 40v64" stroke="#fff" strokeWidth="1.6" strokeDasharray="3 3" />
      <text x="100" y="82" textAnchor="middle" fontSize="19" fontWeight="800" fill="#062a20">
        95 %
      </text>
      <Nombre si={n} x={26} y={92}>
        2,5 %
      </Nombre>
      <Nombre si={n} x={174} y={92}>
        2,5 %
      </Nombre>
      <Nombre si={n} x={100} y={120}>
        Valores de personas sanas
      </Nombre>
    </>
  ),
  cien: ({ r, n }) => {
    // 90 % de sensibilidad y de especificidad, con 50 o con 10 personas enfermas.
    const enfermos = r ? 10 : 50;
    return (
      <>
        {serie(100).map((i) => {
          const x = 24 + (i % 20) * 8;
          const y = 26 + Math.floor(i / 20) * 15;
          const enfermo = i < enfermos;
          const positivo = enfermo ? i < enfermos * 0.9 : i >= 100 - (100 - enfermos) * 0.1;
          return (
            <g key={i}>
              <circle cx={x} cy={y - 4} r="2.3" fill={enfermo ? "#ff6b9a" : "#7cc8f7"} />
              <path
                d={`M${x - 2.8} ${y + 4}a2.8 4.2 0 0 1 5.6 0Z`}
                fill={enfermo ? "#ff6b9a" : "#7cc8f7"}
              />
              {positivo && (
                <rect
                  x={x - 3.9}
                  y={y - 7.5}
                  width="7.8"
                  height="13"
                  rx="1.5"
                  fill="none"
                  stroke="#ffd400"
                  strokeWidth="1.1"
                />
              )}
            </g>
          );
        })}
        <Nombre si={n} x={44} y={12} color="#ff9dbb">
          Enfermos
        </Nombre>
        <Nombre si={n} x={96} y={12} color="#a8d8fb">
          Sanos
        </Nombre>
        <Nombre si={n} x={154} y={12} color="#ffe066">
          Recuadro: positivo
        </Nombre>
        <Nombre si={n} x={100} y={116}>
          {r ? "Enfermedad rara: 9 ciertos y 9 falsos" : "Frecuente: 45 ciertos y 5 falsos"}
        </Nombre>
      </>
    );
  },
} satisfies Figuras;
