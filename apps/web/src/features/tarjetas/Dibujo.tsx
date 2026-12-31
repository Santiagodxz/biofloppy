import { FIGURAS } from "@/features/curso/figuras";
import {
  Bacteria,
  Casete,
  Celulas,
  coseno,
  disperso,
  type Figura,
  Frasco,
  seno,
  serie,
  Urea,
  useTintes,
} from "./trazos";

/**
 * Dibujos de las tarjetas del juego. Al frente plantean la situación; al dorso
 * (`r`) muestran la respuesta. Los del curso están en features/curso/figuras.
 */
const ESTOMAGO =
  "M86 10c2 14-2 22-1 32C87 26 104 14 124 20c25 8 28 40 14 64-14 23-44 36-66 33-12-2-20-8-29-7l-3-15c12-1 18 4 27 3 14-2 22-14 20-31-2-20-12-32-13-55Z";

const DIBUJOS: Record<string, Figura> = {
  reynolds: ({ r }) => (
    <>
      {[26, 48, 70].map((x, i) => (
        <g key={x} opacity={0.12 + i * 0.12}>
          <Bacteria x={x} y={50} />
        </g>
      ))}
      <Bacteria x={118} y={50} quieta />
      <path d="M150 28v44" stroke="#ff6b9a" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M22 118V88h96v26h62"
        fill="none"
        stroke="#5bb8f5"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {r && (
        <path
          d="M118 88c18 16 34 24 62 25"
          fill="none"
          stroke="#b3a6cc"
          strokeWidth="1.8"
          strokeDasharray="4 5"
        />
      )}
    </>
  ),
  "carrera-giro": ({ r }) => (
    <>
      <path
        d="M18 108 62 66l34 30 30-54 44 14"
        fill="none"
        stroke="#5bb8f5"
        strokeWidth="2.6"
        strokeDasharray={r ? undefined : "3 6"}
        strokeLinejoin="round"
      />
      {[
        [62, 66],
        [96, 96],
        [126, 42],
      ].map(([x = 0, y = 0]) => (
        <g key={x} fill="none" stroke="#f5b04c" strokeWidth="2.6" strokeLinecap="round">
          <circle cx={x} cy={y} r="5" fill="#f5b04c" stroke="none" />
          {r && <path d={`M${x - 11} ${y + 3}a11 11 0 1 1 8 8`} />}
        </g>
      ))}
      <Bacteria x={170} y={57} giro={18} tinte="violeta" e={0.85} />
    </>
  ),
  "quimiotaxis-memoria": ({ r }) => (
    <>
      {[70, 52, 35, 19].map((q, i) => (
        <circle key={q} cx="156" cy="34" r={q} fill="#34d3a6" opacity={0.09 + i * 0.09} />
      ))}
      <circle cx="156" cy="34" r="7" fill="#c4ffe8" />
      <path
        d="M24 100 60 92l14-24 32 6 14-20"
        fill="none"
        stroke="#f3eefb"
        strokeOpacity=".6"
        strokeWidth="2.2"
        strokeDasharray="3 5"
      />
      <Bacteria x={120} y={54} giro={-28} tinte="violeta" e={0.85} />
      {r &&
        [8, 14, 22, 31].map((h, i) => (
          <rect key={h} x={22 + i * 11} y={52 - h} width="7" height={h} rx="2" fill="#34d3a6" />
        ))}
    </>
  ),
  "ureasa-funcion": ({ t, r }) => (
    <>
      <circle
        cx="100"
        cy="64"
        r={r ? 52 : 34}
        fill="#34d3a6"
        opacity=".2"
        style={{ transition: "r .8s" }}
      />
      <circle
        cx="100"
        cy="64"
        r={r ? 52 : 34}
        fill="none"
        stroke="#7df0cc"
        strokeWidth="2"
        opacity=".7"
      />
      {r &&
        serie(12).map((i) => (
          <circle
            key={i}
            cx={100 + coseno(i * 2.4) * (24 + (i % 4) * 7)}
            cy={64 + seno(i * 2.4) * (24 + (i % 4) * 7)}
            r="2.6"
            fill={t("verde")}
          />
        ))}
      <Bacteria x={102} y={64} />
      <Urea x={24} y={34} t={t} />
      <Urea x={176} y={96} t={t} />
      <Urea x={34} y={104} e={0.8} t={t} />
    </>
  ),
  "gradiente-ph-moco": ({ t, r }) => (
    <>
      {["#f5862c", "#e0a033", "#b9b34a", "#6cc07f", "#34d3a6"].map((c, i) => (
        <rect key={c} y={i * 21} width="200" height="21.5" fill={c} opacity={0.34 + i * 0.05} />
      ))}
      <Celulas t={t} y={104} />
      <path
        d="M166 14v76m-7-9 7 10 7-10"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <text x="20" y="24" fontSize="15" fontWeight="700" fill="#fff">
        {r ? "pH 1-2" : "pH ?"}
      </text>
      <text x="20" y="94" fontSize="15" fontWeight="700" fill="#fff">
        {r ? "pH 6-7" : "pH ?"}
      </text>
    </>
  ),
  "moco-paso": ({ r }) => (
    <>
      {serie(15).map((i) => {
        const y = 4 + i * 9.4;
        const c = r ? Math.max(0, 40 - Math.abs(y - 64)) * 0.9 : 0;
        const d = y < 64 ? -c : c;
        return (
          <path
            key={i}
            d={`M-4 ${y + disperso(i, 1) * 12}C40 ${y - 12 + d * 0.5} 60 ${y + d} 100 ${y + d}S160 ${y + 14 + d * 0.4} 204 ${y + disperso(i, 2) * 10}`}
            fill="none"
            stroke="#b79cf0"
            strokeWidth={1 + disperso(i, 3) * 1.6}
            opacity=".62"
          />
        );
      })}
      {r && <ellipse cx="100" cy="64" rx="50" ry="31" fill="#34d3a6" opacity=".22" />}
      <Bacteria x={102} y={64} />
    </>
  ),
  "moco-ph-transicion": ({ r }) => (
    <>
      <rect width="100" height="104" fill="#7c4a12" opacity=".5" />
      <rect x="100" width="100" height="104" fill="#0d5a56" opacity=".55" />
      {serie(8).map((i) => (
        <path
          key={i}
          d={`M${i * 13} 0C${i * 13 + 20} 34 ${i * 13 - 18} 66 ${i * 13 + 6} 104M0 ${i * 14}C34 ${i * 14 + 14} 66 ${i * 14 - 12} 98 ${i * 14 + 4}`}
          fill="none"
          stroke="#e8c99a"
          strokeWidth="1.5"
          opacity=".65"
        />
      ))}
      {serie(9).map((i) => (
        <path
          key={i}
          d="M-12 0c6-6 10 6 16 0s8 3 10-2"
          transform={`translate(${118 + (i % 3) * 30} ${20 + Math.floor(i / 3) * 32}) rotate(${i * 47})`}
          fill="none"
          stroke="#a6efe0"
          strokeWidth="1.8"
        />
      ))}
      <rect y="110" width="200" height="9" fill="#f5862c" />
      <rect x="66" y="110" width="68" height="9" fill="#b9b34a" />
      <rect x="134" y="110" width="66" height="9" fill="#34d3a6" />
      <path d="M100 6v116" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" />
      <rect x="78" y="44" width="44" height="23" rx="11" fill="#1c1230" />
      <text x="100" y="60" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">
        {r ? "pH 4" : "pH ?"}
      </text>
    </>
  ),
  "canales-acido": ({ t, r }) => (
    <>
      <rect width="200" height="104" fill="#6d4bb5" opacity=".34" />
      {serie(7).map((i) => (
        <path
          key={i}
          d={`M0 ${8 + i * 15}C50 ${i * 15 - 4} 90 ${20 + i * 15} 200 ${4 + i * 15}`}
          fill="none"
          stroke="#c9b6f7"
          strokeWidth="1.2"
          opacity=".4"
        />
      ))}
      {[48, 103, 150].map((x, i) => (
        <g key={x} fill="none" strokeLinecap="round" opacity={r ? 1 : 0.28}>
          <path
            d={`M${x} 112c-7-24 8-34 0-58s5-28 ${i * 3 - 3}-52`}
            stroke="#f5862c"
            strokeWidth="11"
            opacity=".45"
          />
          <path
            d={`M${x} 112c-7-24 8-34 0-58s5-28 ${i * 3 - 3}-52`}
            stroke="#ffe08a"
            strokeWidth="4"
          />
        </g>
      ))}
      <Celulas t={t} />
    </>
  ),
  "orientacion-ph": ({ t, r }) => (
    <>
      {["#f5862c", "#c9a63f", "#6cc07f", "#34d3a6"].map((c, i) => (
        <rect
          key={c}
          y={i * 27}
          width="200"
          height="27.5"
          fill={c}
          opacity={r ? 0.42 : 0.12}
          style={{ transition: "opacity .6s" }}
        />
      ))}
      <Celulas t={t} y={108} />
      <circle cx="100" cy="56" r="37" fill="#120a22" stroke="#e4d8ff" strokeWidth="3" />
      {serie(12).map((i) => (
        <path
          key={i}
          d="M0-33v5"
          transform={`translate(100 56) rotate(${i * 30})`}
          stroke="#b3a6cc"
          strokeWidth="1.8"
        />
      ))}
      <g transform={`rotate(${r ? 180 : 62} 100 56)`} style={{ transition: "transform 1s" }}>
        <path d="M100 28l7 28H93Z" fill="#ff6b9a" />
        <path d="M100 84l7-28H93Z" fill="#8f80b0" />
      </g>
      <circle cx="100" cy="56" r="4" fill="#fff" />
    </>
  ),
  "urei-cierre": ({ t, r }) => (
    <>
      <rect width="200" height="50" fill="#34d3a6" opacity=".14" />
      {serie(20).map((i) => {
        const x = 5 + i * 10;
        if (Math.abs(x - 100) < 22) return null;
        return (
          <g key={i} stroke="#ffb3cb" strokeWidth="1.8">
            <path d={`M${x - 2} 56v13M${x + 2} 56v13M${x - 2} 72v13M${x + 2} 72v13`} opacity=".6" />
            <circle cx={x} cy="53" r="4.3" fill={t("rosa")} stroke="none" />
            <circle cx={x} cy="88" r="4.3" fill={t("rosa")} stroke="none" />
          </g>
        );
      })}
      <path d="M80 44c10 6 10 46 0 54h15c5-12 5-42 0-54Z" fill={t("violeta")} />
      <path d="M120 44c-10 6-10 46 0 54h-15c-5-12-5-42 0-54Z" fill={t("violeta")} />
      {r && <path d="M94 66h12v9H94Z" fill="#ff6b9a" stroke="#fff" strokeWidth="1.2" />}
      <Urea x={100} y={24} t={t} />
      <Urea x={62} y={22} t={t} e={0.85} />
      <Urea x={142} y={28} t={t} e={0.85} />
    </>
  ),
  "baba-lewis": ({ t, r }) => (
    <>
      <Celulas t={t} y={102} />
      <g stroke="#f3eefb" strokeWidth="3">
        <path d="M112 104V62M112 84h20M112 62H94" />
      </g>
      <rect x="104" y="76" width="16" height="16" fill="#0090bc" />
      <circle cx="112" cy="61" r="9" fill={t("amarillo")} />
      <path d="M127 92l9-16 9 16Z" fill="#ed1c24" />
      <path d="M82 70l9-16 9 16Z" fill="#ed1c24" />
      <Bacteria x={104} y={24} giro={6} e={1.15} />
      <path
        d={
          r
            ? "M98 34c-3 8-14 8-16 20M118 33c2 7 0 10-2 18"
            : "M98 34c-3 5-9 5-11 11M118 33c2 4 2 6 1 9"
        }
        fill="none"
        stroke="#c4ffe8"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      {r && (
        <circle cx="112" cy="72" r="38" fill="none" stroke="#34d3a6" strokeWidth="2" opacity=".8" />
      )}
    </>
  ),
  "biopsias-varias": ({ t, r }) => (
    <>
      <path
        d={ESTOMAGO}
        transform="translate(12 3)"
        fill={t("lugol")}
        opacity=".85"
        stroke="#ffd9a0"
        strokeWidth="1.6"
      />
      {serie(24).map((i) => (
        <circle
          key={i}
          cx={132 + disperso(i, 4) * 20 - (i % 3) * 22}
          cy={42 + disperso(i, 5) * 60}
          r="1.8"
          fill="#8c1242"
          opacity={i % 4 ? 0.85 : 0.2}
        />
      ))}
      {[
        [132, 50],
        [84, 107],
      ].map(([x = 0, y = 0]) => (
        <g key={x} opacity={r || x === 132 ? 1 : 0.0}>
          <circle cx={x} cy={y} r="11" fill="none" stroke="#fff" strokeWidth="2.6" />
          <circle cx={x} cy={y} r="4" fill="#ff5f93" />
        </g>
      ))}
      {r && (
        <g fontSize="12" fontWeight="700" fill="#fff">
          <text x="150" y="42">
            cuerpo
          </text>
          <text x="46" y="92">
            antro
          </text>
        </g>
      )}
    </>
  ),
  "serologia-limite": ({ t, r }) => (
    <>
      {[
        [46, 44, -14],
        [100, 34, 8],
        [152, 48, 20],
        [72, 88, 30],
        [130, 92, -22],
      ].map(([x = 0, y = 0, g = 0]) => (
        <g
          key={x}
          transform={`translate(${x} ${y}) rotate(${g})`}
          fill="none"
          strokeLinecap="round"
        >
          <path d="M0 18V0L-12-15M0 0l12-15" stroke="#4aa8ee" strokeWidth="6" />
          <path d="M-17-10l-6-8M17-10l6-8" stroke="#c4ffe8" strokeWidth="4" />
        </g>
      ))}
      <circle cx="100" cy="66" r="24" fill="#120a22" stroke="#f5b04c" strokeWidth="3" />
      <path
        d={r ? "M100 66V50M100 66H86" : "M100 66V50M100 66h12"}
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {r && (
        <path
          d="M78 52a26 26 0 0 0-4 24l-7-4m7 4 5-7"
          fill="none"
          stroke="#f5b04c"
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
      <circle cx="176" cy="22" r="3" fill={t("azul")} />
    </>
  ),
  "ibp-falso-negativo": ({ t, r }) => (
    <>
      <g transform="translate(52 62) rotate(-32)">
        <rect x="-30" y="-13" width="60" height="26" rx="13" fill={t("violeta")} />
        <path d="M0-13h17a13 13 0 0 1 0 26H0Z" fill={t("lugol")} />
        <path d="M-20-7h36" stroke="#fff" strokeWidth="3" opacity=".5" strokeLinecap="round" />
      </g>
      <Casete x={138} y={64} e={1.2} color="#f3c62f" />
      <text x="138" y="77" textAnchor="middle" fontSize="21" fontWeight="800" fill="#1c1230">
        ?
      </text>
      {r && <Bacteria x={138} y={112} e={0.55} />}
    </>
  ),
  "ibp-recuperacion": ({ t, r }) => (
    <>
      <rect x="34" y="16" width="132" height="102" rx="9" fill="#f6f1ff" />
      <path d="M34 34V25a9 9 0 0 1 9-9h114a9 9 0 0 1 9 9v9Z" fill="#8b5cf6" />
      {serie(28).map((i) => (
        <circle
          key={i}
          cx={48 + (i % 7) * 17.3}
          cy={50 + Math.floor(i / 7) * 18}
          r="5.8"
          fill={r ? (i < 14 ? "#f5a02c" : "#34d3a6") : "#d3c6ea"}
          style={{ transition: `fill .3s ${i * 25}ms` }}
        />
      ))}
      <g transform="translate(164 108) rotate(-30)">
        <rect x="-19" y="-8" width="38" height="16" rx="8" fill={t("violeta")} />
        <path d="M0-8h11a8 8 0 0 1 0 16H0Z" fill={t("lugol")} />
      </g>
    </>
  ),
  "ureasa-rapida-color": ({ r }) => (
    <>
      <Casete x={44} y={64} color="#f3c62f" />
      <Casete x={156} y={64} color={r ? "#e11d6b" : "#cfc4e4"} />
      <path
        d="M88 70h24m-8-7 8 7-8 7"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {r && (
        <text x="100" y="55" textAnchor="middle" fontSize="13" fontWeight="700" fill="#c4ffe8">
          pH ↑
        </text>
      )}
    </>
  ),
  "ureasa-otras": ({ r }) => (
    <>
      <Casete x={146} y={70} e={1.2} color="#e11d6b" />
      {[
        [42, 34, -12],
        [70, 72, 24],
        [34, 98, -34],
      ].map(([x = 0, y = 0, g = 0]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${g})`}>
          {serie(9).map((i) => (
            <path
              key={i}
              d={`M${-16 + i * 4} ${i % 2 ? 6 : -6}q3 ${i % 2 ? 6 : -6} 0 ${i % 2 ? 12 : -12}`}
              fill="none"
              stroke="#a6efe0"
              strokeWidth="1.1"
            />
          ))}
          <rect
            x="-20"
            y="-7"
            width="40"
            height="14"
            rx="7"
            fill={r ? "#1f9e7d" : "#6b5e87"}
            stroke="#c4ffe8"
            strokeWidth="1.2"
          />
        </g>
      ))}
    </>
  ),
  "aliento-mide": ({ t, r }) => (
    <>
      <path
        d="M58 24v26M58 50c-8 2-10 10-10 10M58 50c8 2 10 10 10 10"
        fill="none"
        stroke="#cfeaff"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d="M46 44C26 50 18 82 24 108c8 8 28 2 29-8V56c0-8-2-13-7-12Z" fill={t("azul")} />
      <path d="M70 44c20 6 28 38 22 64-8 8-28 2-29-8V56c0-8 2-13 7-12Z" fill={t("azul")} />
      {serie(8).map((i) => (
        <g
          key={i}
          transform={`translate(${108 + i * 11} ${36 + disperso(i, 6) * 46})`}
          opacity={0.6 + i * 0.05}
        >
          <circle r="4" fill={r ? "#f5b04c" : "#8f80b0"} />
          <circle cx="-6" r="3.2" fill={t("rojo")} />
          <circle cx="6" r="3.2" fill={t("rojo")} />
        </g>
      ))}
      {r && (
        <text x="152" y="112" textAnchor="middle" fontSize="15" fontWeight="700" fill="#ffe3ae">
          CO₂ marcado
        </text>
      )}
    </>
  ),
  "gram-orden": ({ r }) => {
    const mezcla = [2, 0, 3, 1];
    return ["#6d28d9", "#b45309", "#cfe3ee", "#e11d6b"].map((c, i) => (
      <g key={c}>
        <Frasco x={28 + (r ? i : (mezcla[i] ?? i)) * 48} y={66} color={c} e={1.15} />
        {r && (
          <text
            x={28 + i * 48}
            y={118}
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="#fff"
          >
            {i + 1}
          </text>
        )}
      </g>
    ));
  },
  "gram-lugol": ({ t, r }) => (
    <>
      {serie(6).map((i) => (
        <path
          key={i}
          d={`M0 ${14 + i * 21}h200M${16 + i * 34} 0v130`}
          stroke="#8b5cf6"
          strokeWidth="2.4"
          opacity=".4"
        />
      ))}
      {[
        [58, 50],
        [128, 42],
        [92, 92],
        [160, 96],
      ].map(([x = 0, y = 0]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="8" fill={t("violeta")} />
          <circle
            cx={x + (r ? 10 : 24)}
            cy={y - (r ? 6 : 16)}
            r="7"
            fill={t("lugol")}
            style={{ transition: "all .8s" }}
          />
          {r && <circle cx={x + 5} cy={y + 9} r="7.5" fill={t("violeta")} />}
          {r && <circle cx={x + 3} cy={y} r="21" fill="none" stroke="#ffe3ae" strokeWidth="1.8" />}
        </g>
      ))}
    </>
  ),
  "gram-negativa-pierde": ({ t, r }) => (
    <>
      {serie(20).map((i) => (
        <g
          key={i}
          opacity={r && i % 4 === 1 ? 0.12 : 1}
          transform={r && i % 3 === 0 ? `rotate(${i % 2 ? 14 : -12} ${5 + i * 10} 34)` : undefined}
        >
          <circle cx={5 + i * 10} cy="28" r="4" fill={t("rosa")} />
          <circle cx={5 + i * 10} cy="42" r="4" fill={t("rosa")} />
        </g>
      ))}
      <path d="M0 62h200M0 69h200" stroke="#8b5cf6" strokeWidth="2.6" strokeDasharray="13 4" />
      {serie(20).map((i) => (
        <g key={i}>
          <circle cx={5 + i * 10} cy="90" r="4" fill={t("rosa")} />
          <circle cx={5 + i * 10} cy="104" r="4" fill={t("rosa")} />
        </g>
      ))}
      {serie(7).map((i) => (
        <circle
          key={i}
          cx={24 + i * 26}
          cy={r ? 14 - (i % 2) * 6 : 119 - (i % 2) * 5}
          r="5.6"
          fill={t("violeta")}
          style={{ transition: "cy .9s" }}
        />
      ))}
    </>
  ),
  "gram-sin-contraste": ({ r }) => (
    <>
      <circle cx="100" cy="65" r="59" fill="#f8f5ef" stroke="#120a22" strokeWidth="5" />
      {serie(12).map((i) => {
        const a = i * 2.4;
        const q = 12 + Math.sqrt(i) * 11.5;
        return (
          <path
            key={i}
            d="M-8 2C-5-4-2-3 0 0s5 4 8-2"
            transform={`translate(${100 + coseno(a) * q} ${65 + seno(a) * q}) rotate(${i * 61})`}
            fill="none"
            stroke={r ? "#e6dfd9" : "#d6336c"}
            strokeWidth="4"
            strokeLinecap="round"
            style={{ transition: "stroke 1s" }}
          />
        );
      })}
    </>
  ),
  "gram-cultivo-viejo": ({ t, r }) => (
    <>
      {serie(4).map((i) => (
        <g
          key={i}
          transform={`translate(${34 + i * 44} ${54 + (i % 2) * 14}) rotate(${i % 2 ? 9 : -9})`}
        >
          <rect
            x="-20"
            y="-10"
            width="40"
            height="20"
            rx="10"
            fill={t(r && i > 1 ? "rosa" : "violeta")}
            stroke="#e4d8ff"
            strokeWidth={r ? 5 - i * 1.5 : 5}
          />
          <ellipse cx="10" rx="5" ry="6" fill="#fff" opacity=".55" />
        </g>
      ))}
      <path
        d="M22 104h146m-9-8 11 8-11 8"
        fill="none"
        stroke="#f5b04c"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="22" cy="104" r="5" fill="#f5b04c" />
    </>
  ),
  "gram-discrepancia": ({ r }) => (
    <>
      <g transform="rotate(-8 56 66)">
        <rect x="14" y="44" width="84" height="38" rx="3" fill="#eaf4ff" fillOpacity=".92" />
        <rect x="14" y="44" width="21" height="38" rx="3" fill="#b9a6e6" />
        <ellipse cx="64" cy="63" rx="18" ry="12" fill="#e58aa8" />
      </g>
      <circle cx="150" cy="66" r="37" fill="#7c2d12" stroke="#ffd9a0" strokeWidth="3" />
      {serie(9).map((i) => (
        <circle
          key={i}
          cx={150 + coseno(i * 2.4) * (5 + i * 3)}
          cy={66 + seno(i * 2.4) * (5 + i * 3)}
          r="3.6"
          fill="#fff3d6"
        />
      ))}
      {r ? (
        <g fill="none" stroke="#5bb8f5" strokeWidth="4.5" strokeLinecap="round">
          <circle cx="62" cy="60" r="25" fill="#5bb8f5" fillOpacity=".16" />
          <path d="M80 79l16 18" strokeWidth="7" />
        </g>
      ) : (
        <path
          d="M99 60h14M99 70h14M112 52l-12 27"
          stroke="#ff6b9a"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      )}
    </>
  ),
  "dos-pruebas": ({ t, r }) => (
    <>
      <Casete x={r ? 66 : 50} y={62} e={1.12} color="#e11d6b" />
      <g transform={`translate(${r ? 134 : 150} 64)`}>
        <circle r="36" fill="#f3d3dc" stroke="#120a22" strokeWidth="4" />
        {serie(6).map((i) => (
          <path
            key={i}
            d={`M${-26 + i * 9} 14c-1-16 2-20 4-20s5 4 4 20Z`}
            fill="#d98aa6"
            stroke="#a84a70"
            strokeWidth="1"
          />
        ))}
        {serie(6).map((i) => (
          <circle key={i} cx={-22 + i * 9} cy="9" r="2.2" fill={t("violeta")} />
        ))}
        {serie(5).map((i) => (
          <path
            key={i}
            d="M-4 1C-2-2-1-1 0 0s2 2 4-1"
            transform={`translate(${-18 + i * 9} ${-15 - (i % 2) * 5}) rotate(${i * 40})`}
            stroke="#5b1d8f"
            strokeWidth="2"
            fill="none"
          />
        ))}
      </g>
      {!r && <path d="M93 64h14M100 57v14" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />}
    </>
  ),
  "enfermedades-asociadas": ({ t, r }) => (
    <>
      <path
        d={ESTOMAGO}
        transform="translate(12 3)"
        fill={t("rosa")}
        opacity=".9"
        stroke="#ffc6d8"
        strokeWidth="1.6"
      />
      {[
        [128, 58, 13],
        [92, 100, 10],
        [142, 84, 7],
      ].map(([x = 0, y = 0, q = 0]) => (
        <g key={x} opacity={r ? 1 : 0.35} style={{ transition: "opacity .6s" }}>
          <circle cx={x} cy={y} r={q + 6} fill="#ff3b3b" opacity=".35" />
          <circle cx={x} cy={y} r={q} fill="#6d0f1c" stroke="#ffdf9e" strokeWidth="2.4" />
        </g>
      ))}
      <Bacteria x={42} y={36} e={0.6} giro={30} />
    </>
  ),
  "prevalencia-adultos": ({ r }) =>
    serie(100).map((i) => (
      <g
        key={i}
        transform={`translate(${23 + (i % 20) * 8.1} ${20 + Math.floor(i / 20) * 20})`}
        fill={r && i < 44 ? "#ff6b9a" : "#8f80b0"}
        style={{ transition: `fill .25s ${i * 9}ms` }}
      >
        <circle r="2.6" />
        <path d="M-3 12V7a3 3 0 0 1 6 0v5Z" />
      </g>
    )),
};

export function Dibujo({
  id,
  resuelto = false,
  nombres = false,
  className,
}: {
  /** Una figura del curso o el id de una tarjeta del juego. */
  id: string;
  resuelto?: boolean;
  /** Escribe el nombre de cada parte. */
  nombres?: boolean;
  className?: string;
}) {
  const { t, u, defs } = useTintes();
  const pintar = DIBUJOS[id] ?? (FIGURAS as Record<string, Figura>)[id];
  if (!pintar) return null;
  return (
    <svg
      viewBox="0 0 200 130"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      {defs}
      {pintar({ t, u, r: resuelto, n: nombres })}
    </svg>
  );
}
