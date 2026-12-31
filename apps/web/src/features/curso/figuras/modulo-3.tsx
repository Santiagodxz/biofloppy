import {
  Bacilo,
  Bacteria,
  disperso,
  Flecha,
  Nombre,
  PASO,
  seno,
  serie,
  Tubo,
} from "@/features/tarjetas/trazos";
import type { Figuras } from "./tipo";

/** Pares de bases de una doble hélice horizontal. */
function Helice({
  y,
  cambio,
  pasos = 20,
}: {
  y: number;
  /** Posición del par alterado. */
  cambio?: number;
  pasos?: number;
}) {
  const ancho = 184 / pasos;
  const onda = (i: number, s: number) => y + seno((i / pasos) * 12.56) * 19 * s;
  const linea = (s: number) =>
    serie(pasos * 4 + 1)
      .map(
        (k) => `${k ? "L" : "M"}${(8 + (k / 4) * ancho).toFixed(1)} ${onda(k / 4, s).toFixed(1)}`,
      )
      .join("");
  const COLOR = ["#ff6b9a", "#5fe3bd", "#7cc8f7", "#ffd400"];
  return (
    <g>
      <path d={linea(-1)} fill="none" stroke="#6d47c9" strokeWidth="4" strokeLinecap="round" />
      {serie(pasos + 1).map((i) => {
        const x = 8 + i * ancho;
        const [a, b] = [onda(i, 1), onda(i, -1)];
        const m = (a + b) / 2;
        const malo = i === cambio;
        return (
          <g key={i} strokeWidth={malo ? 5 : 3} strokeLinecap="round">
            <path d={`M${x} ${a}V${m}`} stroke={malo ? "#ff2f45" : COLOR[i % 4]} />
            <path d={`M${x} ${m}V${b}`} stroke={COLOR[(i + 2) % 4]} />
          </g>
        );
      })}
      <path d={linea(1)} fill="none" stroke="#b9a2ff" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

const FRANJAS = [
  { grados: "15 °C", nombre: "Psicrófila", y: 92, color: "#4aa8ee" },
  { grados: "37 °C", nombre: "Mesófila", y: 62, color: "#34d3a6" },
  { grados: "55 °C", nombre: "Termófila", y: 34, color: "#ff6b6b" },
] as const;

/** Cómo viven y crecen. */
export const MODULO_3 = {
  nutrientes: ({ t, n }) => (
    <>
      <Bacteria x={108} y={66} e={1.7} />
      {(
        [
          [34, 26, "gris", "Carbono"],
          [166, 22, "azul", "Nitrógeno"],
          [28, 92, "lugol", "Fósforo"],
          [176, 100, "verde", "Agua"],
        ] as const
      ).map(([x, y, c, nombre]) => (
        <g key={nombre}>
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={x + (i - 1) * 9 + (100 - x) * 0.1}
              cy={y + (i % 2) * 7}
              r="5"
              fill={t(c)}
            />
          ))}
          <Nombre si={n} x={x + (x < 100 ? 4 : 2)} y={y + 21}>
            {nombre}
          </Nombre>
        </g>
      ))}
      <Flecha d="M58 38l20 12" punta={[79, 51]} giro={31} />
      <Flecha d="M142 28l-10 12" punta={[131, 42]} giro={130} />
      <Flecha d="M52 88l16-6" punta={[70, 81]} giro={-20} />
      <Flecha d="M154 96l-16-10" punta={[136, 85]} giro={212} />
    </>
  ),
  "tubos-oxigeno": ({ t, r, n, u }) => (
    <>
      {(
        [
          ["Aerobia", 24, (i: number) => disperso(i, 1) * 0.1],
          ["Anaerobia", 74, (i: number) => 0.86 + disperso(i, 1) * 0.13],
          ["Facultativa", 124, (i: number) => disperso(i, 1) ** 1.7],
          ["Microaerófila", 174, (i: number) => 0.17 + disperso(i, 1) * 0.12],
        ] as const
      ).map(([nombre, x, donde], k) => (
        <g key={nombre} style={{ ...PASO, opacity: k > 1 && !r ? 0 : k < 2 && r ? 0.4 : 1 }}>
          <Tubo x={x} y={12} w={24} h={92} u={u}>
            <linearGradient id={u(`aire${k}`)} x2="0" y2="1">
              <stop stopColor="#5bb8f5" stopOpacity=".75" />
              <stop offset="1" stopColor="#2a1a45" />
            </linearGradient>
            <path d={`M${x - 14} 24h28v90h-28z`} fill={`url(#${u(`aire${k}`)})`} />
            {serie(38).map((i) => (
              <Bacilo
                key={i}
                x={x - 9 + disperso(i, 2) * 18}
                y={28 + donde(i) * 70}
                giro={disperso(i, 3) * 180}
                l={6}
                g={2.8}
                f={t("rosa")}
              />
            ))}
          </Tubo>
          <Nombre si={n && (k < 2 || r)} x={k === 3 ? 172 : x} y={118}>
            {nombre}
          </Nombre>
        </g>
      ))}
      <Nombre si={n && !r} x={150} y={30} lado="middle" color="#bfe3ff">
        Arriba: oxígeno
      </Nombre>
      <Nombre si={n && !r} x={150} y={98} lado="middle" color="#b9a2ff">
        Abajo: casi nada
      </Nombre>
    </>
  ),
  division: ({ t, r, n }) =>
    r ? (
      <>
        {serie(5).map((g) =>
          serie(2 ** g).map((i) => {
            const cuantas = 2 ** g;
            const x = 122 + (i - (cuantas - 1) / 2) * (146 / Math.max(cuantas, 2.4));
            return (
              <g key={`${g}-${i}`}>
                {g < 4 &&
                  [0, 1].map((h) => (
                    <path
                      key={h}
                      d={`M${x} ${14 + g * 25}L${122 + (i * 2 + h - (cuantas * 2 - 1) / 2) * (146 / Math.max(cuantas * 2, 2.4))} ${14 + (g + 1) * 25}`}
                      stroke="#8b6fd0"
                      strokeWidth=".9"
                    />
                  ))}
                <Bacilo
                  x={x}
                  y={14 + g * 25}
                  l={g > 3 ? 7.8 : 15}
                  g={g > 3 ? 5.4 : 8}
                  f={t("rosa")}
                />
              </g>
            );
          }),
        )}
        {[1, 2, 4, 8, 16].map((c, g) => (
          <Nombre key={c} si={n} x={8} y={17 + g * 25} lado="start">
            {g ? `${g * 20} min: ${c}` : "1"}
          </Nombre>
        ))}
      </>
    ) : (
      <>
        <Bacilo x={34} y={65} l={34} g={19} f={t("rosa")} />
        <path d="M26 65q4-5 8 0t8 0" stroke="#ffe066" strokeWidth="2" fill="none" />
        <Flecha d="M56 65h8" punta={[66, 65]} giro={0} />
        <Bacilo x={98} y={65} l={50} g={19} f={t("rosa")} />
        <path d="M98 55v20" stroke="#4a0f2b" strokeWidth="2.4" strokeDasharray="3 2" />
        <path
          d="M80 65q4-5 8 0t6 0M103 65q4-5 8 0t6 0"
          stroke="#ffe066"
          strokeWidth="2"
          fill="none"
        />
        <Flecha d="M128 65h8" punta={[138, 65]} giro={0} />
        <Bacilo x={166} y={50} giro={-8} l={34} g={19} f={t("rosa")} />
        <Bacilo x={166} y={80} giro={8} l={34} g={19} f={t("rosa")} />
        <path
          d="M158 51q4-5 8 0t8-1M158 79q4-5 8 0t8 1"
          stroke="#ffe066"
          strokeWidth="2"
          fill="none"
        />
        <Nombre si={n} x={34} y={104}>
          Copia su ADN
        </Nombre>
        <Nombre si={n} x={98} y={36}>
          Se alarga
        </Nombre>
        <Nombre si={n} x={164} y={112}>
          Quedan dos
        </Nombre>
      </>
    ),
  curva: ({ n }) => (
    <>
      <path
        d="M22 10v98h170"
        stroke="#8f80ad"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      {[62, 112, 158].map((x) => (
        <path key={x} d={`M${x} 14v94`} stroke="#5b4a80" strokeDasharray="2 4" />
      ))}
      <path
        d="M22 100c18 0 30 1 40-5 14-9 28-66 50-70 14-3 28-1 46 0 12 1 22 12 32 26"
        stroke="#ff6b9a"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <Nombre si={n} x={42} y={88}>
        Se adaptan
      </Nombre>
      <Nombre si={n} x={62} y={42}>
        Se duplican
      </Nombre>
      <Nombre si={n} x={136} y={17}>
        Se frenan
      </Nombre>
      <Nombre si={n} x={172} y={66}>
        Mueren
      </Nombre>
      <Nombre si={n} x={108} y={122}>
        Tiempo
      </Nombre>
      <g transform="rotate(-90 13 60)">
        <Nombre si={n} x={13} y={62}>
          Cantidad
        </Nombre>
      </g>
    </>
  ),
  termometro: ({ t, r, n }) => (
    <>
      <path d="M46 14a9 9 0 0 1 18 0v78a17 17 0 1 1-18 0Z" fill="#fff" opacity=".14" />
      <path
        d="M46 14a9 9 0 0 1 18 0v78a17 17 0 1 1-18 0Z"
        fill="none"
        stroke="#e8f1fb"
        strokeWidth="2"
      />
      <circle cx="55" cy="106" r="11.5" fill={t("rojo")} />
      <path
        d="M55 106V20"
        stroke="#ed2f36"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray="90"
        style={{ ...PASO, strokeDashoffset: r ? 42 : 70 }}
      />
      {FRANJAS.map((f, i) => (
        <g key={f.nombre} style={{ ...PASO, opacity: r && i !== 1 ? 0.3 : 1 }}>
          <path d={`M68 ${f.y}h10`} stroke={f.color} strokeWidth="2.6" strokeLinecap="round" />
          <Bacilo
            x={98}
            y={f.y}
            giro={-12}
            l={24}
            g={11}
            f={t(["azul", "verde", "rojo"][i] as "azul")}
          />
          <Nombre si={n} x={118} y={f.y - 1} lado="start" fuerte>
            {f.nombre}
          </Nombre>
          <Nombre si={n} x={118} y={f.y + 9} lado="start" color="#d9cdf5">
            {f.grados}
          </Nombre>
        </g>
      ))}
    </>
  ),
  ph: ({ t, n, u }) => (
    <>
      <linearGradient id={u("ph")}>
        {["#e5383b", "#f58a2c", "#ffd400", "#5dc34a", "#1f9e8f", "#3a6fd8", "#6a3bb8"].map(
          (c, i) => (
            <stop key={c} offset={i / 6} stopColor={c} />
          ),
        )}
      </linearGradient>
      <rect x="10" y="58" width="180" height="20" rx="10" fill={`url(#${u("ph")})`} />
      {[0, 7, 14].map((p) => (
        <Nombre key={p} si={n} x={16 + (p / 14) * 168} y={92} fuerte>
          {p}
        </Nombre>
      ))}
      <path d="M36 42v14M32 51l4 6 4-6" stroke="#fff" strokeWidth="2" fill="none" />
      <Bacteria x={36} y={26} e={0.7} />
      <path
        d="M76 54v-8h48v8"
        stroke="#fff"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Bacilo x={90} y={32} giro={-20} l={18} g={8} f={t("verde")} />
      <Bacilo x={110} y={34} giro={24} l={18} g={8} f={t("violeta")} />
      <Nombre si={n} x={36} y={11}>
        Estómago
      </Nombre>
      <Nombre si={n} x={110} y={19}>
        La mayoría: de 5 a 9
      </Nombre>
      <Nombre si={n} x={34} y={112}>
        Ácido
      </Nombre>
      <Nombre si={n} x={100} y={112}>
        Neutro
      </Nombre>
      <Nombre si={n} x={166} y={112}>
        Alcalino
      </Nombre>
    </>
  ),
  sal: ({ t, n }) => (
    <>
      <Bacilo x={50} y={62} l={64} g={36} f={t("rosa")} />
      <rect x="106" y="10" width="88" height="94" rx="8" fill="#fff" opacity=".07" />
      {serie(26).map((i) => {
        const x = 112 + disperso(i, 1) * 74;
        const y = 16 + disperso(i, 2) * 80;
        if (Math.abs(x - 150) < 32 && Math.abs(y - 60) < 20) return null;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width="5.4"
            height="5.4"
            fill="#fff"
            opacity=".85"
            transform={`rotate(${disperso(i, 3) * 90} ${x} ${y})`}
          />
        );
      })}
      <rect
        x="120"
        y="44"
        width="60"
        height="32"
        rx="16"
        fill="none"
        stroke="#ff9dbb"
        strokeWidth="2"
      />
      <path
        d="M130 52c8-5 14 3 22-1s18 1 20 7-6 14-16 12-20 3-27-2-4-13 1-16Z"
        fill={t("rosa")}
        opacity=".8"
      />
      <Flecha d="M150 46V34" punta={[150, 31]} giro={-90} color="#8fd0ff" />
      <Flecha d="M150 74v12" punta={[150, 89]} giro={90} color="#8fd0ff" />
      <Nombre si={n} x={50} y={98}>
        Con agua
      </Nombre>
      <Nombre si={n} x={150} y={118}>
        Con mucha sal
      </Nombre>
    </>
  ),
  adn: ({ r, n }) => (
    <>
      <Helice y={62} cambio={r ? 12 : undefined} />
      {r && <circle cx="118.4" cy="62" r="25" fill="none" stroke="#ff8a8a" strokeWidth="2" />}
      <Nombre si={n && !r} x={62} y={20} color="#ffe066">
        Un gen
      </Nombre>
      {!r && n && <path d="M12 28v-4h96v4" stroke="#ffe066" strokeWidth="1.6" fill="none" />}
      <Nombre si={n && r} x={118} y={26} color="#ffb3b3" fuerte>
        Mutación
      </Nombre>
      <Nombre si={n} x={100} y={114}>
        {r ? "Una letra del texto cambió" : "Dos cadenas con cuatro letras"}
      </Nombre>
    </>
  ),
  conjugacion: ({ t, r, n }) => (
    <>
      <path
        d="M76 60c14-8 34-8 48 0M76 66c14-6 34-6 48 0"
        stroke="#ffb3cb"
        strokeWidth="2.4"
        fill="none"
      />
      <Bacilo x={46} y={66} giro={4} l={74} g={42} f={t("violeta")} />
      <Bacilo x={154} y={66} giro={-4} l={74} g={42} f={t("rosa")} />
      <path
        d="M52 66c3-9 9-4 10 1s8 4 8-3M136 66c3-9 9-4 10 1s8 4 8-3"
        stroke="#fff"
        strokeWidth="2.2"
        fill="none"
        opacity=".8"
      />
      <circle cx="32" cy="66" r="8" fill="none" stroke="#ffe066" strokeWidth="3.6" />
      <g
        style={{
          ...PASO,
          transform: r ? "translate(174px, 66px)" : "translate(100px, 61px) scale(.6)",
          opacity: r ? 1 : 0.55,
        }}
      >
        <circle r="8" fill="none" stroke="#ffe066" strokeWidth="3.6" />
      </g>
      <Nombre si={n} x={38} y={30} a={[33, 58]} color="#ffe066">
        Plásmido
      </Nombre>
      <Nombre si={n} x={46} y={108}>
        Resistente
      </Nombre>
      <Nombre si={n} x={154} y={108}>
        {r ? "Ahora también" : "Sensible"}
      </Nombre>
    </>
  ),
} satisfies Figuras;
