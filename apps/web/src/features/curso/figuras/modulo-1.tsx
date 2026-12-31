import {
  Bacilo,
  Bacteria,
  Caja,
  Coco,
  coseno,
  disperso,
  Flecha,
  Globulo,
  Nombre,
  PASO,
  seno,
  serie,
  Tubo,
  Virus,
} from "@/features/tarjetas/trazos";
import type { Figuras } from "./tipo";

const CUERPO =
  "M100 8a11 11 0 0 1 11 11c0 5-2 9-5 11v4c10 1 19 4 21 12l7 34c1 5-6 7-8 2l-7-24-3 26 5 40h-17l-4-32-4 32H79l5-40-3-26-7 24c-2 5-9 3-8-2l7-34c2-8 11-11 21-12v-4c-3-2-5-6-5-11a11 11 0 0 1 11-11Z";

/** El mundo microbiano. */
export const MODULO_1 = {
  gota: ({ t, r, n, u }) =>
    r ? (
      <>
        <circle cx="100" cy="65" r="56" fill="#0d3a5c" opacity=".55" />
        <Bacteria x={104} y={63} e={2} />
        <Nombre si={n} x={42} y={22} a={[78, 46]}>
          Come
        </Nombre>
        <Nombre si={n} x={158} y={24} a={[128, 44]}>
          Se defiende
        </Nombre>
        <Nombre si={n} x={34} y={116} a={[46, 78]}>
          Se mueve
        </Nombre>
        <Nombre si={n} x={150} y={118} a={[110, 82]}>
          Se reproduce
        </Nombre>
      </>
    ) : (
      <>
        <path
          d="M52 22c14 22 26 34 26 52a26 26 0 0 1-52 0c0-18 12-30 26-52Z"
          fill={t("azul")}
          opacity=".9"
        />
        <path
          d="M37 72c0-8 3-14 8-21"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity=".7"
        />
        <circle cx="58" cy="80" r="7" fill="none" stroke="#fff" strokeWidth="1.4" />
        <path d="M60 73L106 24M61 87l45 21" stroke="#fff" strokeWidth="1" opacity=".6" />
        <clipPath id={u("lente")}>
          <circle cx="136" cy="66" r="47" />
        </clipPath>
        <circle cx="136" cy="66" r="47" fill="#0d3a5c" />
        <g clipPath={`url(#${u("lente")})`}>
          <path
            d="M104 62c-2-12 8-18 17-14 6-8 18-4 17 5 8 2 9 12 2 15-1 9-13 12-19 6-9 4-17-3-17-12Z"
            fill={t("verde")}
            opacity=".9"
          />
          <circle cx="122" cy="60" r="5" fill={t("violeta")} />
          <Bacilo x={158} y={46} giro={-32} l={24} g={9} f={t("rosa")} />
          <Bacilo x={160} y={84} giro={16} l={24} g={9} f={t("rosa")} />
          <path
            d="M112 98q5-8 10 0t10 0 10 0"
            stroke="#ffc470"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          {serie(14).map((i) => (
            <circle
              key={i}
              cx={92 + disperso(i, 1) * 88}
              cy={22 + disperso(i, 2) * 88}
              r={0.8 + disperso(i, 3)}
              fill="#bfe3ff"
              opacity=".7"
            />
          ))}
        </g>
        <circle cx="136" cy="66" r="47" fill="none" stroke="#e8f1fb" strokeWidth="3" />
        <Nombre si={n} x={52} y={118}>
          Una gota de agua
        </Nombre>
      </>
    ),
  grupos: ({ t, r, n }) => (
    <>
      <g style={{ ...PASO, opacity: r ? 0.22 : 1 }}>
        <Bacteria x={54} y={34} e={0.95} />
        <Nombre si={n && !r} x={50} y={60}>
          Bacteria
        </Nombre>
        <ellipse cx="146" cy="34" rx="16" ry="14" fill={t("lugol")} />
        <ellipse cx="164" cy="24" rx="8" ry="7" fill={t("lugol")} />
        <circle cx="146" cy="36" r="5" fill={t("violeta")} />
        <Nombre si={n && !r} x={150} y={60}>
          Hongo
        </Nombre>
        <path
          d="M28 92c-3-12 8-19 18-14 6-9 20-4 19 6 9 2 10 13 2 16-1 10-15 13-21 6-9 4-16-4-18-14Z"
          fill={t("verde")}
        />
        <circle cx="48" cy="92" r="5.4" fill={t("violeta")} />
        <Nombre si={n && !r} x={50} y={124}>
          Protozoo
        </Nombre>
      </g>
      <g
        style={{
          ...PASO,
          transform: r ? "translate(100px, 64px) scale(2)" : "translate(150px, 92px)",
        }}
      >
        <Virus x={0} y={0} r={14} f={t("rosa")} />
        <circle r="9.4" fill="#2b0a1b" />
        <path
          d="M-6 1c2-5 4 4 6-1s4 4 6-1M-5-4c2-3 4 2 5-1s3 2 5-1"
          stroke="#ffd400"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <Nombre si={n && !r} x={150} y={124}>
        Virus
      </Nombre>
      <Nombre si={n && r} x={36} y={26} a={[93, 58]}>
        Instrucciones
      </Nombre>
      <Nombre si={n && r} x={166} y={118} a={[126, 76]}>
        Cubierta
      </Nombre>
    </>
  ),
  regla: ({ n }) => (
    <>
      <rect x="8" y="14" width="184" height="34" rx="3" fill="#f3d9a0" />
      {serie(23).map((i) => (
        <path
          key={i}
          d={`M${12 + i * 8} 14v${i % 5 ? 9 : 15}`}
          stroke="#5b3a08"
          strokeWidth={i % 5 ? 0.9 : 1.6}
        />
      ))}
      <rect
        x="91.4"
        y="12"
        width="9"
        height="15"
        fill="none"
        stroke="#ff5f93"
        strokeWidth="1.8"
        rx="1.5"
      />
      <path d="M91 27L18 66M101 27L182 66" stroke="#ff9dbb" strokeWidth="1" opacity=".8" />
      <rect x="18" y="66" width="164" height="36" rx="3" fill="#2a1740" stroke="#ff9dbb" />
      {serie(11).map((i) => (
        <path
          key={i}
          d={`M${18 + i * 16.4} 66v${i % 5 ? 7 : 12}`}
          stroke="#e4d8ff"
          strokeWidth="1"
        />
      ))}
      <path d="M67.2 78.5h16.4v23.5H67.2z" fill="#8a5a32" />
      <path d="M71 78.5v23.5M77 78.5v23.5" stroke="#5e3a1c" strokeWidth="1.4" />
      <Nombre si={n} x={138} y={94}>
        Cabello: 100 µm
      </Nombre>
      <Nombre si={n} x={100} y={120} fuerte>
        1 milímetro = 1000 micrómetros
      </Nombre>
    </>
  ),
  // Todo está a la misma escala: 1 µm son 10 unidades.
  tamanos: ({ t, r, n }) => (
    <>
      <path d="M0 0h30v130H0z" fill="#6b4423" />
      <path d="M22 0v130M30 0v130" stroke="#3f2510" strokeWidth="2" />
      <Globulo x={84} y={64} r={40} f={t("rojo")} />
      <g style={{ ...PASO, opacity: r ? 0.45 : 1 }}>
        <Bacilo x={150} y={44} giro={-24} l={20} g={10} f={t("rosa")} />
        <Bacilo x={172} y={66} giro={38} l={20} g={10} f={t("rosa")} />
        <Bacilo x={146} y={84} giro={8} l={20} g={10} f={t("rosa")} />
      </g>
      <g style={{ ...PASO, opacity: r ? 1 : 0 }}>
        <circle cx="136" cy="62" r="7" fill="none" stroke="#ffd400" strokeWidth="1.2" />
        <circle cx="136" cy="62" r=".5" fill="#ffd400" />
      </g>
      <Nombre si={n} x={84} y={118}>
        Glóbulo rojo: 8 µm
      </Nombre>
      <Nombre si={n && !r} x={157} y={26}>
        Bacteria: 2 µm
      </Nombre>
      <Nombre si={n && r} x={156} y={26} a={[138, 55]} color="#ffe066">
        Virus: 0,1 µm
      </Nombre>
    </>
  ),
  "cuerpo-microbios": ({ t, r, n }) => (
    <>
      <path d={CUERPO} fill="#3d2a63" stroke="#b9a2ff" strokeWidth="1.3" />
      <path
        d="M91 60c5-4 14-4 18 0s3 12-1 14-12 1-15-2 1-7 6-6"
        fill="none"
        stroke="#ff9dbb"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {serie(r ? 74 : 46).map((i) => {
        const zona =
          i % 8 === 0 ? [100, 24, 5, 3] : i % 8 === 1 ? [100, 46, 26, 10] : [100, 67, 13, 10];
        const [cx = 0, cy = 0, rx = 0, ry = 0] = zona;
        const a = disperso(i, 4) * 6.28;
        const q = Math.sqrt(disperso(i, 5));
        return (
          <circle
            key={i}
            cx={cx + coseno(a) * q * rx}
            cy={cy + seno(a) * q * ry}
            r={1 + disperso(i, 6) * 0.9}
            fill={t(["verde", "lugol", "rosa", "azul"][i % 4] as "verde")}
          />
        );
      })}
      <Nombre si={n} x={42} y={26} a={[96, 25]}>
        Boca
      </Nombre>
      <Nombre si={n} x={164} y={42} a={[124, 48]}>
        Piel
      </Nombre>
      <Nombre si={n} x={38} y={90} a={[90, 68]}>
        Intestino
      </Nombre>
    </>
  ),
  balanza: ({ t, n }) => (
    <>
      <path d="M100 22v84M74 110h52" stroke="#e8d9b0" strokeWidth="4" strokeLinecap="round" />
      <g transform="rotate(2.5 100 26)">
        <path d="M34 26h132" stroke="#e8d9b0" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M40 26L24 74h32ZM160 26l-16 48h32Z" fill="none" stroke="#b9a07a" />
        <path
          d="M18 74h44c-3 9-11 13-22 13s-19-4-22-13ZM138 74h44c-3 9-11 13-22 13s-19-4-22-13Z"
          fill="#e8d9b0"
        />
        {[
          [30, 66],
          [41, 65],
          [51, 67],
          [36, 56],
          [47, 56],
        ].map(([x = 0, y = 0]) => (
          <g key={`${x}`}>
            <circle cx={x} cy={y} r="6.4" fill={t("rosa")} />
            <circle cx={x} cy={y} r="2.2" fill={t("violeta")} />
          </g>
        ))}
        {serie(17).map((i) => (
          <Bacilo
            key={i}
            x={146 + (i % 6) * 5.6 + (i > 11 ? 4 : i > 5 ? 2 : 0)}
            y={70 - Math.floor(i / 6) * 6}
            giro={disperso(i, 2) * 90 - 45}
            l={7}
            g={3.6}
            f={t("verde")}
          />
        ))}
      </g>
      <circle cx="100" cy="24" r="5" fill="#e8d9b0" />
      <Nombre si={n} x={42} y={108}>
        Tus células
      </Nombre>
      <Nombre si={n} x={42} y={118}>
        30 billones
      </Nombre>
      <Nombre si={n} x={160} y={110}>
        Bacterias
      </Nombre>
      <Nombre si={n} x={160} y={120}>
        38 billones
      </Nombre>
    </>
  ),
  patogenos: ({ t, n }) => (
    <>
      {serie(209).map((i) => {
        const x = 9 + (i % 19) * 10.1;
        const y = 9 + Math.floor(i / 19) * 10.4;
        const malo = i === 126;
        return (
          <g key={i} opacity={malo ? 1 : 0.35 + disperso(i, 1) * 0.35}>
            <Bacilo
              x={x + disperso(i, 2) * 2}
              y={y + disperso(i, 3) * 2}
              giro={disperso(i, 4) * 180}
              l={malo ? 10 : 7}
              g={malo ? 5.4 : 3.6}
              f={t(malo ? "rojo" : (["verde", "azul", "violeta"][i % 3] as "verde"))}
            />
          </g>
        );
      })}
      <circle cx="131" cy="73" r="11" fill="none" stroke="#ff8a8a" strokeWidth="1.8" />
      <Nombre si={n} x={100} y={125} fuerte>
        Casi ninguna especie enferma
      </Nombre>
    </>
  ),
  laboratorio: ({ t, r, n, u }) => (
    <>
      <Tubo x={34} y={28} w={18} h={66} u={u}>
        <path d="M20 48h30v60H20z" fill={t("rojo")} />
      </Tubo>
      <Flecha d="M54 62h18" punta={[74, 62]} giro={0} />
      <g transform="translate(103 62)">
        <path
          d="M-6-34l10-4 9 22-10 4ZM8-12c16 8 17 34 2 46M-20 34h38M-16 13h20"
          fill="none"
          stroke="#d9cdf5"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M-3-31l5-2 6 15-5 2Z" fill={t("violeta")} />
        <circle cx="-6" cy="24" r="3.4" fill="#ffd400" />
      </g>
      <Flecha d="M130 62h16" punta={[148, 62]} giro={0} />
      <g>
        <rect x="153" y="32" width="38" height="58" rx="3" fill="#f6f1ff" />
        <path
          d="M159 43h18M159 51h26M159 59h22"
          stroke="#8f80ad"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <g style={{ ...PASO, opacity: r ? 1 : 0 }}>
          <circle cx="172" cy="76" r="9" fill="#0f8f6b" />
          <path
            d="M168 76l3 3 5-6"
            stroke="#fff"
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      </g>
      <Nombre si={n} x={34} y={112}>
        Muestra
      </Nombre>
      <Nombre si={n} x={102} y={112}>
        Análisis
      </Nombre>
      <Nombre si={n} x={172} y={112}>
        Resultado
      </Nombre>
    </>
  ),
  areas: ({ t, r, n, u }) => (
    <>
      {(
        [
          [0, 0, "Microbiología"],
          [1, 0, "Hematología"],
          [0, 1, "Química clínica"],
          [1, 1, "Banco de sangre"],
        ] as const
      ).map(([c, f, nombre]) => (
        <g key={nombre}>
          <rect
            x={6 + c * 96}
            y={5 + f * 62}
            width="92"
            height="58"
            rx="6"
            fill="#fff"
            opacity={r && nombre === "Química clínica" ? 0.2 : 0.07}
            style={PASO}
          />
          <Nombre si={n} x={52 + c * 96} y={58 + f * 62}>
            {nombre}
          </Nombre>
        </g>
      ))}
      <Caja x={52} y={28} r={19}>
        {serie(9).map((i) => (
          <circle
            key={i}
            cx={disperso(i, 1) * 24 - 12}
            cy={disperso(i, 2) * 24 - 12}
            r="1.9"
            fill="#b0452b"
          />
        ))}
      </Caja>
      <Globulo x={136} y={24} r={10} f={t("rojo")} />
      <Globulo x={156} y={33} r={10} f={t("rojo")} />
      <Coco x={164} y={16} r={6} f={t("violeta")} />
      <Tubo x={42} y={72} w={12} h={34} u={u}>
        <path d="M34 86h16v30H34z" fill="#ffd400" />
      </Tubo>
      <Tubo x={62} y={72} w={12} h={34} u={u}>
        <path d="M54 82h16v30H54z" fill="#34d3a6" />
      </Tubo>
      <rect x="135" y="73" width="26" height="31" rx="5" fill={t("rojo")} />
      <rect x="140" y="80" width="16" height="11" rx="1.5" fill="#fff" />
      <path d="M148 104v6" stroke="#ff9d9d" strokeWidth="2.4" />
      <path d="M148 82v7M144.5 85.5h7" stroke="#c0141b" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
} satisfies Figuras;
