import {
  Anticuerpo,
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
  Virus,
} from "@/features/tarjetas/trazos";
import type { Figuras } from "./tipo";

/** Filas de células de la piel. `hueco` deja una herida abierta. */
function Piel({ y, hueco, t }: { y: number; hueco?: readonly [number, number]; t: Pincel["t"] }) {
  return (
    <g>
      {serie(3).map((f) =>
        serie(10).map((c) => {
          const x = -6 + c * 22 + (f % 2) * 11;
          if (hueco && x + 10 > hueco[0] && x + 10 < hueco[1] && f < 2) return null;
          return (
            <g key={`${f}-${c}`}>
              <rect
                x={x}
                y={y + f * 15}
                width="20.5"
                height="13.5"
                rx="4"
                fill={f ? "#a3245a" : "#c9476f"}
                stroke="#ffb3cb"
                strokeWidth=".8"
              />
              {f > 0 && <circle cx={x + 10} cy={y + 7 + f * 15} r="3" fill={t("violeta")} />}
            </g>
          );
        }),
      )}
    </g>
  );
}

const ESLABON = [22, 61, 100, 139, 178];

/** Infección y defensas. */
export const MODULO_5 = {
  colonizar: ({ t, n }) => (
    <>
      {[0, 1, 2].map((k) => (
        <g key={k} transform={`translate(${4 + k * 65} 0)`}>
          <rect width="61" height="96" y="8" rx="6" fill="#fff" opacity=".06" />
          <path
            d={
              k
                ? "M0 56h20l6 14h9l6-14h20v42a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z"
                : "M0 56h61v42a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z"
            }
            fill={k === 2 ? "#d8303f" : "#a3245a"}
            style={PASO}
          />
          {k === 2 && <circle cx="30" cy="80" r="22" fill="#ff7a4d" opacity=".45" />}
          {serie(k === 0 ? 5 : k === 1 ? 9 : 17).map((i) => {
            const x =
              k === 0
                ? 8 + i * 11
                : 22 + disperso(i, 1) * 18 - (k - 1) * 8 + disperso(i, 4) * (k - 1) * 18;
            const y = k === 0 ? 50 : 62 + disperso(i, 2) * (k === 1 ? 14 : 32);
            return (
              <Bacilo
                key={i}
                x={x}
                y={y}
                giro={disperso(i, 3) * 180}
                l={9}
                g={4.6}
                f={t("verde")}
              />
            );
          })}
        </g>
      ))}
      {["Coloniza", "Infecta", "Enferma"].map((s, k) => (
        <Nombre key={s} si={n} x={34 + k * 65} y={120} fuerte>
          {s}
        </Nombre>
      ))}
    </>
  ),
  cadena: ({ t, r, n }) => (
    <>
      {ESLABON.map((x, i) => (
        <rect
          key={x}
          x={x - 24}
          y={44}
          width="48"
          height="34"
          rx="17"
          fill="none"
          stroke={r && i === 2 ? "#ff4d5e" : i % 2 ? "#b9a2ff" : "#ffc470"}
          strokeWidth="5.5"
          strokeDasharray={r && i === 2 ? "26 9" : undefined}
          style={{
            ...PASO,
            transformOrigin: `${x}px 61px`,
            transform: r && i === 2 ? "rotate(14deg) translateY(8px)" : "none",
          }}
        />
      ))}
      <g style={{ ...PASO, opacity: r ? 0.55 : 1 }}>
        <circle cx="22" cy="57" r="4.6" fill="#ffd9c2" />
        <path d="M14 70a8 8 0 0 1 16 0" fill="#ffd9c2" />
        <path
          d="M54 61h9M60 57l4 4-4 4"
          stroke="#fff"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M145 61h-9M139 57l-4 4 4 4"
          stroke="#fff"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="178" cy="57" r="4.6" fill="#cfe3ee" />
        <path d="M170 70a8 8 0 0 1 16 0" fill="#cfe3ee" />
      </g>
      {[
        [95, 57],
        [105, 60],
        [98, 66],
      ].map(([x = 0, y = 0]) => (
        <g key={x} style={{ ...PASO, opacity: r ? 0 : 1 }}>
          <Virus x={x} y={y} r={3.2} f={t("verde")} punta="#5fe3bd" />
        </g>
      ))}
      <g style={{ ...PASO, opacity: r ? 1 : 0 }}>
        <path
          d="M91 58l18 18M109 58L91 76"
          stroke="#ff4d5e"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      <Nombre si={n && !r} x={28} y={98}>
        Reservorio
      </Nombre>
      <Nombre si={n && !r} x={61} y={30}>
        Salida
      </Nombre>
      <Nombre si={n && !r} x={100} y={98}>
        Transmisión
      </Nombre>
      <Nombre si={n && !r} x={139} y={30}>
        Entrada
      </Nombre>
      <Nombre si={n && !r} x={172} y={98}>
        Susceptible
      </Nombre>
      <Nombre si={n && r} x={100} y={110} fuerte>
        Un eslabón roto detiene todo
      </Nombre>
    </>
  ),
  barrera: ({ t, r, n }) => (
    <>
      <Piel y={72} hueco={r ? [70, 118] : undefined} t={t} />
      {r ? (
        <>
          <circle cx="94" cy="92" r="34" fill="#ff7a4d" opacity=".3" />
          <Bacilo x={92} y={42} giro={70} l={18} g={8} f={t("verde")} />
          <Bacilo x={104} y={62} giro={96} l={18} g={8} f={t("verde")} />
          <path
            d="M66 88c-4-14 10-22 22-18 10-6 22 2 19 12 8 6 4 20-8 20-8 8-24 6-26-2-8 0-10-8-7-12Z"
            fill={t("azul")}
          />
          <circle cx="80" cy="91" r="7" fill={t("violeta")} />
          <Bacilo x={95} y={84} giro={30} l={15} g={7} f={t("verde")} />
          <Nombre si={n} x={42} y={26} a={[86, 40]}>
            Entra por la herida
          </Nombre>
          <Nombre si={n} x={158} y={58} a={[106, 84]}>
            Fagocito
          </Nombre>
        </>
      ) : (
        <>
          <path
            d="M0 66q12-7 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0v8H0Z"
            fill="#8fd0ff"
            opacity=".55"
          />
          {[34, 90, 150].map((x, i) => (
            <g key={x}>
              <Bacilo x={x} y={26 + i * 4} giro={40 - i * 30} l={18} g={8} f={t("verde")} />
              <path
                d={`M${x} ${36 + i * 4}l7 18 9-14`}
                stroke="#d9cdf5"
                strokeWidth="1.8"
                strokeDasharray="3 3"
                fill="none"
              />
            </g>
          ))}
          <Nombre si={n} x={62} y={14}>
            No pueden pasar
          </Nombre>
          <Nombre si={n} x={166} y={56} a={[172, 66]}>
            Moco
          </Nombre>
        </>
      )}
    </>
  ),
  anticuerpos: ({ t, r, n }) => (
    <>
      <Virus x={100} y={66} r={22} f={t("rosa")} />
      {serie(r ? 12 : 4).map((i) => {
        const a = r ? i * 30 : ([20, 110, 200, 300][i] ?? 0);
        const q = (a * Math.PI) / 180;
        return (
          <Anticuerpo
            key={a}
            x={100 + seno(q) * 49}
            y={66 - coseno(q) * 49}
            giro={a + 180}
            e={1.15}
          />
        );
      })}
      {(r
        ? [
            [18, 24],
            [22, 102],
            [180, 22],
            [178, 106],
          ]
        : [[24, 36]]
      ).map(([x = 0, y = 0]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="13" fill={t("azul")} />
          <circle cx={x} cy={y} r="6.5" fill={t("violeta")} />
        </g>
      ))}
      <Nombre si={n && !r} x={34} y={66}>
        Fabrica
      </Nombre>
      <Nombre si={n && !r} x={34} y={76}>
        anticuerpos
      </Nombre>
      <Nombre si={n && !r} x={166} y={30} a={[121, 32]}>
        Anticuerpo
      </Nombre>
      <Nombre si={n && !r} x={168} y={104} a={[127, 78]}>
        Antígeno
      </Nombre>
    </>
  ),
  vacuna: ({ t, n }) => (
    <>
      <g transform="translate(46 58) rotate(38)">
        <rect
          x="-26"
          y="-9"
          width="44"
          height="18"
          rx="3"
          fill="#dff1ff"
          opacity=".35"
          stroke="#e8f1fb"
          strokeWidth="1.6"
        />
        <rect x="-10" y="-7" width="27" height="14" rx="2" fill="#5fe3bd" />
        <path
          d="M18 0h20M-26 0h-13M-39-8v16"
          stroke="#e8f1fb"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path d="M-12-9v5M-4-9v5M4-9v5" stroke="#e8f1fb" strokeWidth="1.2" />
      </g>
      <Flecha d="M88 58h14" punta={[104, 58]} giro={0} />
      {serie(5).map((i) => (
        <g key={i} transform={`translate(${113 + (i % 2) * 11} ${54 + i * 8}) rotate(${i * 40})`}>
          <path d="M0 0V-6" stroke="#ff9dbb" strokeWidth="2" />
          <circle cy="-7" r="2.6" fill="#ff9dbb" />
        </g>
      ))}
      <circle cx="166" cy="56" r="21" fill={t("azul")} />
      <circle cx="166" cy="56" r="11" fill={t("violeta")} />
      <Anticuerpo x={150} y={24} giro={-20} />
      <Anticuerpo x={176} y={22} giro={16} />
      <Anticuerpo x={138} y={40} giro={-62} />
      <Nombre si={n} x={42} y={112}>
        Una muestra
      </Nombre>
      <Nombre si={n} x={42} y={122}>
        inofensiva
      </Nombre>
      <Nombre si={n} x={160} y={104}>
        Las defensas
      </Nombre>
      <Nombre si={n} x={160} y={114}>
        aprenden
      </Nombre>
    </>
  ),
  antibiotico: ({ t, r, n }) => (
    <>
      <g transform="translate(34 36) rotate(-32)">
        <rect x="-22" y="-10" width="44" height="20" rx="10" fill="#f6f1ff" />
        <path d="M0-10h12a10 10 0 0 1 0 20H0Z" fill={t("lugol")} />
        <path d="M-14-5h9" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {serie(20).map((i) => {
        const x = 76 + (i % 5) * 26 + disperso(i, 1) * 6;
        const y = 22 + Math.floor(i / 5) * 25 + disperso(i, 2) * 5;
        const fuerte = i === 7;
        const vive = fuerte || r;
        return (
          <g key={i} style={{ ...PASO, opacity: vive ? 1 : 0.32 }}>
            <Bacilo
              x={x}
              y={y}
              giro={disperso(i, 3) * 120 - 60}
              l={20}
              g={9}
              f={t(vive ? "rojo" : "gris")}
            />
            {!vive && (
              <path
                d={`M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10`}
                stroke="#0b0714"
                strokeWidth="2"
              />
            )}
          </g>
        );
      })}
      <Coco x={34} y={76} r={3} f={t("lugol")} />
      <Coco x={48} y={66} r={3} f={t("lugol")} />
      <Coco x={52} y={88} r={3} f={t("lugol")} />
      <Nombre si={n && !r} x={46} y={122}>
        Queda una resistente
      </Nombre>
      <Nombre si={n && r} x={54} y={122}>
        Sus hijas también resisten
      </Nombre>
    </>
  ),
} satisfies Figuras;
