import { Bacilo, Coco, disperso, Nombre, PASO, serie } from "@/features/tarjetas/trazos";
import type { Figuras } from "./tipo";

/** Trabajar en el laboratorio. */
export const MODULO_6 = {
  epp: ({ t, r, n }) => (
    <>
      <path d="M44 130c0-34 18-48 56-48s56 14 56 48Z" fill="#f4f7fb" />
      <path d="M100 84l-15 16 15 30 15-30Z" fill="#7a5cc7" />
      <path
        d="M84 84l-8 18 24 28M116 84l8 18-24 28"
        stroke="#c3cfdf"
        strokeWidth="2.4"
        fill="none"
      />
      <path d="M90 66h20v20c-6 6-14 6-20 0Z" fill="#c98d6b" />
      <ellipse cx="100" cy="44" rx="23" ry="28" fill="#dfa583" />
      <path
        d="M76 40c-3-26 14-32 26-31 16 1 26 12 22 32-3-9-8-14-13-17-9 5-24 6-35 16Z"
        fill="#2b1a12"
      />
      <g style={{ ...PASO, opacity: r ? 1 : 0.95 }}>
        <rect
          x="77"
          y="38"
          width="46"
          height="15"
          rx="7.5"
          fill="#8fd0ff"
          opacity=".6"
          stroke="#e8f1fb"
          strokeWidth="2.2"
        />
        <path d="M84 43h10" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M80 57c12-5 28-5 40 0v8c-6 9-34 9-40 0Z" fill="#6fc7e8" />
        <path d="M84 62h32M85 66h30" stroke="#3d96b8" />
      </g>
      <path
        d="M58 130c-3-14 4-22 12-22s10 8 8 22M142 130c3-14-4-22-12-22s-10 8-8 22"
        fill={t("azul")}
      />
      {serie(8).map((i) => (
        <g key={i} opacity=".85">
          <Bacilo
            x={i % 2 ? 158 + disperso(i, 1) * 34 : 8 + disperso(i, 1) * 34}
            y={20 + disperso(i, 2) * 84}
            giro={disperso(i, 3) * 180}
            l={11}
            g={5.4}
            f={t("verde")}
          />
        </g>
      ))}
      <Nombre si={n && r} x={164} y={28} a={[124, 44]}>
        Gafas
      </Nombre>
      <Nombre si={n && r} x={32} y={50} a={[82, 62]}>
        Mascarilla
      </Nombre>
      <Nombre si={n && r} x={174} y={84} a={[142, 98]}>
        Bata
      </Nombre>
      <Nombre si={n && r} x={26} y={98} a={[62, 118]}>
        Guantes
      </Nombre>
    </>
  ),
  niveles: ({ t, r, n }) => (
    <>
      {(
        [
          ["#34d3a6", "No enferma"],
          ["#ffd400", "Clínico"],
          ["#f58a2c", "Grave, por el aire"],
          ["#ed2f36", "Muy grave"],
        ] as const
      ).map(([c, nombre], i) => (
        <g key={nombre} style={{ ...PASO, opacity: r && i !== 1 ? 0.35 : 1 }}>
          <rect
            x={8 + i * 47}
            y={84 - i * 20}
            width="43"
            height={34 + i * 20}
            rx="4"
            fill={c}
            opacity=".9"
          />
          <text
            x={29.5 + i * 47}
            y={106 - i * 20 + i * 9}
            textAnchor="middle"
            fontSize="20"
            fontWeight="800"
            fill="#1c1230"
          >
            {i + 1}
          </text>
        </g>
      ))}
      <g transform="translate(76 48)" style={{ ...PASO, opacity: r ? 1 : 0.9 }}>
        <Bacilo x={0} y={0} giro={-24} l={24} g={11} f={t("rosa")} />
      </g>
      <Bacilo x={30} y={68} giro={20} l={22} g={10} f={t("verde")} />
      <Coco x={123} y={29} r={8} f={t("lugol")} />
      <path
        d="M158 12c8-8 14 6 22-1s8 4 4 8"
        stroke="#ff8a8a"
        strokeWidth="4.6"
        fill="none"
        strokeLinecap="round"
      />
      <Nombre si={n} x={46} y={28}>
        Casi todo laboratorio
      </Nombre>
      <Nombre si={n} x={46} y={38}>
        clínico está en el 2
      </Nombre>
    </>
  ),
  autoclave: ({ r, n }) => (
    <>
      <rect x="42" y="26" width="116" height="84" rx="12" fill="#a9b4c6" />
      <rect
        x="42"
        y="26"
        width="116"
        height="84"
        rx="12"
        fill="none"
        stroke="#e8f1fb"
        strokeWidth="2"
      />
      <circle cx="88" cy="68" r="33" fill="#6b7890" stroke="#dbe4f0" strokeWidth="4" />
      <circle cx="88" cy="68" r="22" fill="#2a1a3d" />
      <path d="M78 80V66h7V58h7v8h7v14Z" fill="#ffd48a" opacity=".95" />
      {[72, 84, 96].map((x) => (
        <path
          key={x}
          d={`M${x} 88q5-8 0-15t0-15`}
          stroke="#fff"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
          opacity={r ? 0.85 : 0.35}
          style={PASO}
        />
      ))}
      <path d="M88 35v-6M88 107v-6M55 68h-6M127 68h-6" stroke="#dbe4f0" strokeWidth="5" />
      <circle cx="140" cy="50" r="11" fill="#fff" />
      <path
        d="M140 50l0-8"
        stroke="#c0141b"
        strokeWidth="2.2"
        strokeLinecap="round"
        style={{ ...PASO, transformOrigin: "140px 50px", transform: `rotate(${r ? 80 : -70}deg)` }}
      />
      <rect x="130" y="72" width="21" height="10" rx="2" fill="#0b3b2e" />
      <text x="140.5" y="79.6" textAnchor="middle" fontSize="7" fontWeight="700" fill="#5fe3bd">
        {r ? "121°" : "25°"}
      </text>
      <circle cx="135" cy="94" r="3" fill="#34d3a6" />
      <circle cx="146" cy="94" r="3" fill="#ed2f36" />
      <Nombre si={n} x={100} y={16} fuerte>
        Vapor a presión
      </Nombre>
      <Nombre si={n} x={100} y={124} fuerte>
        121 °C, 15 minutos
      </Nombre>
    </>
  ),
  desinfectar: ({ t, n }) => (
    <>
      <rect x="6" y="88" width="88" height="9" rx="3" fill="#c9a26b" />
      <path d="M16 97v20M84 97v20" stroke="#8a6a3d" strokeWidth="5" />
      <rect x="22" y="44" width="24" height="42" rx="5" fill={t("azul")} />
      <path
        d="M28 44v-9h12v9M40 37h12l3 4"
        stroke="#dbe4f0"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      {serie(7).map((i) => (
        <circle key={i} cx={60 + (i % 4) * 7} cy={44 + i * 5} r="1.9" fill="#bfe3ff" />
      ))}
      {[62, 74, 84].map((x) => (
        <g key={x} opacity=".45">
          <Bacilo x={x} y={84} giro={x} l={9} g={4.6} f={t("gris")} />
        </g>
      ))}
      <path d="M100 8v106" stroke="#5b4a80" strokeDasharray="3 5" />
      <path d="M108 92c22 2 38-2 52-4 14-1 28 2 36 2v24h-88Z" fill="#dfa583" />
      <path d="M126 58l28 26" stroke="#e8d9b0" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="156" cy="85" rx="11" ry="7" fill="#fff" />
      <ellipse cx="158" cy="90" rx="17" ry="4" fill={t("lugol")} opacity=".8" />
      <Nombre si={n} x={50} y={22} fuerte>
        Desinfectante
      </Nombre>
      <Nombre si={n} x={50} y={126}>
        Sobre objetos
      </Nombre>
      <Nombre si={n} x={150} y={22} fuerte>
        Antiséptico
      </Nombre>
      <Nombre si={n} x={150} y={126}>
        Sobre la piel
      </Nombre>
    </>
  ),
  mechero: ({ n }) => (
    <>
      <path
        d="M52 116h44l-6-9H58ZM68 107V74h12v33"
        fill="#a9b4c6"
        stroke="#dbe4f0"
        strokeWidth="1.4"
      />
      <path d="M60 104H36" stroke="#d97a4a" strokeWidth="5" strokeLinecap="round" />
      <path d="M74 74c-13-9-13-27 0-56 13 29 13 47 0 56Z" fill="#4aa8ee" opacity=".85" />
      <path d="M74 72c-7-6-7-16 0-31 7 15 7 25 0 31Z" fill="#d6f1ff" />
      <path d="M186 58L112 40" stroke="#dbe4f0" strokeWidth="6" strokeLinecap="round" />
      <path d="M114 40.5L84 33" stroke="#ff8a3c" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="78" cy="31.5" r="6.5" fill="none" stroke="#ff5a1f" strokeWidth="2.8" />
      <circle cx="78" cy="31.5" r="11" fill="#ff8a3c" opacity=".28" />
      <Nombre si={n} x={150} y={32}>
        Ansa
      </Nombre>
      <Nombre si={n} x={140} y={86} fuerte>
        Hasta el rojo vivo
      </Nombre>
      <Nombre si={n} x={140} y={98}>
        y luego, dejar enfriar
      </Nombre>
    </>
  ),
  microscopio: ({ t, r, n }) => (
    <>
      <path d="M62 120h66c4 0 5-7 0-9H76Z" fill="#d9cdf5" />
      <path
        d="M112 112c26-12 30-54 4-72"
        stroke="#b9a6e6"
        strokeWidth="12"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M64 84h52" stroke="#d9cdf5" strokeWidth="7" strokeLinecap="round" />
      <rect x="72" y="77" width="30" height="3.6" fill="#cfeaff" />
      <circle cx="87" cy="100" r="6" fill="#ffd400" />
      <path d="M81 97L78 86h18l-3 11Z" fill="#ffe98a" opacity=".5" />
      <g transform="rotate(-14 96 44)">
        <rect x="84" y="24" width="22" height="34" rx="4" fill={t("violeta")} />
        <rect
          x="87"
          y="8"
          width="16"
          height="18"
          rx="3"
          fill="#2a1d45"
          stroke="#d9cdf5"
          strokeWidth="1.6"
        />
        <path d="M82 58h26v6H82Z" fill="#8f80ad" />
        <rect x="84" y="63" width="9" height="11" rx="1.5" fill="#d9cdf5" />
        <rect x="97" y="63" width="8" height="7" rx="1.5" fill="#a79bc0" />
      </g>
      <Nombre si={n} x={42} y={16} a={[86, 14]}>
        Ocular
      </Nombre>
      <Nombre si={n} x={36} y={62} a={[91, 69]}>
        Objetivo
      </Nombre>
      <Nombre si={n} x={28} y={92} a={[70, 84]}>
        Platina
      </Nombre>
      <Nombre si={n} x={36} y={112} a={[84, 101]}>
        Luz
      </Nombre>
      {n || r ? (
        <g fontWeight="800" textAnchor="middle" fill="#fff">
          <text x="168" y="52" fontSize="13">
            10 × 40
          </text>
          <text x="168" y="70" fontSize="16" fill="#ffd400">
            = 400
          </text>
        </g>
      ) : null}
    </>
  ),
  aceite: ({ r, n }) =>
    r ? (
      <>
        {[52, 148].map((x, k) => (
          <g key={x}>
            <circle cx={x} cy="58" r="42" fill="#150d26" stroke="#e8f1fb" strokeWidth="2.4" />
            {[-1, 1].map((s) => (
              <g key={s}>
                <circle
                  cx={x + s * 9}
                  cy="58"
                  r={k ? 7 : 17}
                  fill="#ff6b9a"
                  opacity={k ? 1 : 0.5}
                />
                {!k && <circle cx={x + s * 9} cy="58" r="9" fill="#ff6b9a" opacity=".5" />}
              </g>
            ))}
          </g>
        ))}
        <Nombre si={n} x={52} y={116}>
          Una mancha
        </Nombre>
        <Nombre si={n} x={148} y={116}>
          Dos puntos
        </Nombre>
      </>
    ) : (
      <>
        {[52, 148].map((x, k) => (
          <g key={x}>
            <path d={`M${x - 24} 12h48l-8 30h-32Z`} fill="#b9a6e6" />
            <path d={`M${x - 14} 42h28l-3 6h-22Z`} fill="#cfeaff" />
            {k === 1 && (
              <path
                d={`M${x - 11} 48h22c6 6 8 12 8 16h-38c0-4 2-10 8-16Z`}
                fill="#ffc64d"
                opacity=".9"
              />
            )}
            <rect x={x - 42} y="64" width="84" height="8" fill="#cfeaff" opacity=".8" />
            {[-1, 1].map((s) => (
              <g key={s} stroke="#fff27a" strokeWidth="2" fill="none" strokeLinecap="round">
                <path d={`M${x} 104L${x + s * 11} 64`} />
                <path d={k ? `M${x + s * 11} 64l${s * 3}-16` : `M${x + s * 11} 64l${s * 27}-12`} />
              </g>
            ))}
            <circle cx={x} cy="104" r="4" fill="#fff27a" />
          </g>
        ))}
        <Nombre si={n} x={52} y={124}>
          Sin aceite: se pierde luz
        </Nombre>
        <Nombre si={n} x={150} y={124}>
          Con aceite: llega
        </Nombre>
      </>
    ),
} satisfies Figuras;
