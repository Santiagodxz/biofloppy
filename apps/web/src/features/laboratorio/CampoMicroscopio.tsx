/**
 * Campo óptico ilustrado. Los colores siguen el estado de la tinción:
 * 0 sin teñir, 1 cristal violeta, 2 lugol, 3 decolorado, 4 contraste.
 */
const COLOR = {
  positivo: ["#d3ccdf", "#6b2fb3", "#4b1d8f", "#4f2196", "#4a1d90"],
  negativo: ["#d3ccdf", "#7338bb", "#54259c", "#e2dbe4", "#d6245f"],
  fondo: ["#f7f4ee", "#e9e0f3", "#e8dcec", "#faf7f1", "#fdf1f1"],
  tejido: ["#ece5dc", "#c9b0e4", "#bfa3dc", "#efe8e0", "#f2bccb"],
} as const;

const disperso = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

const BACILOS = Array.from({ length: 46 }, (_, i) => {
  const a = disperso(i, 1) * Math.PI * 2;
  const r = Math.sqrt(disperso(i, 2)) * 90;
  return {
    id: `b${i}`,
    x: 100 + Math.cos(a) * r,
    y: 100 + Math.sin(a) * r,
    giro: disperso(i, 3) * 360,
    e: 0.95 + disperso(i, 4) * 0.45,
    /** Algunas quedan un poco fuera de foco, como en una lámina real. */
    hondo: disperso(i, 11) > 0.74,
    larga: disperso(i, 12) > 0.6,
  };
});
const COCOS = Array.from({ length: 8 }, (_, g) => {
  const a = disperso(g, 5) * Math.PI * 2;
  const r = Math.sqrt(disperso(g, 6)) * 68;
  return Array.from({ length: 9 }, (_, i) => ({
    id: `c${g}-${i}`,
    x: 100 + Math.cos(a) * r + (disperso(g * 9 + i, 7) - 0.5) * 24,
    y: 100 + Math.sin(a) * r + (disperso(g * 9 + i, 8) - 0.5) * 21,
  }));
}).flat();

export type Etapa = 0 | 1 | 2 | 3 | 4;

export function CampoMicroscopio({
  tipo,
  etapa,
  etiqueta,
  desenfoque = 0,
}: {
  tipo: "muestra" | "control";
  etapa: Etapa;
  etiqueta: string;
  /** Cuánto falta para enfocar, en píxeles de desenfoque. */
  desenfoque?: number;
}) {
  const color = COLOR[tipo === "muestra" ? "negativo" : "positivo"][etapa];
  const transicion = { transition: "fill 1.1s ease, stroke 1.1s ease" };
  const id = `campo-${tipo}`;
  return (
    <figure className="min-w-0">
      <svg viewBox="0 0 200 200" className="w-full" role="img" aria-label={etiqueta}>
        <defs>
          <clipPath id={id}>
            <circle cx="100" cy="100" r="95" />
          </clipPath>
          <radialGradient id={`${id}-luz`}>
            <stop offset=".45" stopColor="#fff" stopOpacity=".22" />
            <stop offset=".8" stopColor="#3b1a5e" stopOpacity=".05" />
            <stop offset="1" stopColor="#1c0b33" stopOpacity=".5" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="99" fill="#120a22" />
        <g clipPath={`url(#${id})`}>
          <rect width="200" height="200" style={{ ...transicion, fill: COLOR.fondo[etapa] }} />
          <g style={{ filter: desenfoque > 0.05 ? `blur(${desenfoque}px)` : undefined }}>
            {[0, 1, 2, 3].map((i) => {
              const cx = 40 + ((i * 67) % 130);
              const cy = 44 + disperso(i, 9) * 112;
              return (
                <g key={i} transform={`rotate(${i * 47} ${cx} ${cy})`} opacity=".72">
                  <path
                    d={`M${cx - 27} ${cy}c2-15 15-20 27-18s25 6 25 18-10 17-25 18-29-4-27-18Z`}
                    style={{ ...transicion, fill: COLOR.tejido[etapa] }}
                  />
                  <ellipse
                    cx={cx + 3}
                    cy={cy + 1}
                    rx="9"
                    ry="7"
                    style={{ ...transicion, fill: color }}
                    opacity=".34"
                  />
                </g>
              );
            })}
            {tipo === "muestra"
              ? BACILOS.map((b) => {
                  const d = b.larga
                    ? "M-8.5 1.4C-6.6-3-4-3-2 0s4 3 6 0 3-2.6 4.6-1.2"
                    : "M-6.5 1.6C-4.3-3.6-1.6-3 0 0s4.3 3.6 6.5-1.6";
                  return (
                    <g
                      key={b.id}
                      fill="none"
                      strokeLinecap="round"
                      transform={`translate(${b.x} ${b.y}) rotate(${b.giro}) scale(${b.e})`}
                      opacity={b.hondo ? 0.42 : 1}
                    >
                      <path d={d} strokeWidth="3.1" style={{ ...transicion, stroke: color }} />
                      <path d={d} strokeWidth="0.9" stroke="#fff" opacity=".28" />
                    </g>
                  );
                })
              : COCOS.map((c) => (
                  <g key={c.id}>
                    <circle cx={c.x} cy={c.y} r="3.7" style={{ ...transicion, fill: color }} />
                    <circle cx={c.x - 1} cy={c.y - 1.1} r="1.1" fill="#fff" opacity=".35" />
                  </g>
                ))}
          </g>
          <rect width="200" height="200" fill={`url(#${id}-luz)`} />
        </g>
        <circle cx="100" cy="100" r="96" fill="none" stroke="#120a22" strokeWidth="5" />
      </svg>
      <figcaption className="mt-2 text-center text-sm">
        {tipo === "muestra" ? "Muestra" : "Control grampositivo"}
      </figcaption>
    </figure>
  );
}
