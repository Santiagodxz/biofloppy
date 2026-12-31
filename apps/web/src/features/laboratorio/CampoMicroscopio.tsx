/**
 * Campo óptico ilustrado. Los colores siguen el estado de la tinción:
 * 0 sin teñir, 1 cristal violeta, 2 lugol, 3 decolorado, 4 contraste.
 */
const COLOR = {
  positivo: ["#d9d2e6", "#6b2fb3", "#4b1d8f", "#4f2196", "#4f2196"],
  negativo: ["#d9d2e6", "#7338bb", "#54259c", "#ddd6e2", "#d6336c"],
  fondo: ["#f7f4ee", "#ece4f5", "#ebe0ee", "#f8f5ef", "#fbeef0"],
} as const;

const disperso = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

const BACILOS = Array.from({ length: 34 }, (_, i) => {
  const a = disperso(i, 1) * Math.PI * 2;
  const r = Math.sqrt(disperso(i, 2)) * 84;
  return {
    id: `b${i}`,
    x: 100 + Math.cos(a) * r,
    y: 100 + Math.sin(a) * r,
    giro: disperso(i, 3) * 360,
    e: 0.85 + disperso(i, 4) * 0.4,
  };
});
const COCOS = Array.from({ length: 8 }, (_, g) => {
  const a = disperso(g, 5) * Math.PI * 2;
  const r = Math.sqrt(disperso(g, 6)) * 68;
  return Array.from({ length: 7 }, (_, i) => ({
    id: `c${g}-${i}`,
    x: 100 + Math.cos(a) * r + (disperso(g * 9 + i, 7) - 0.5) * 21,
    y: 100 + Math.sin(a) * r + (disperso(g * 9 + i, 8) - 0.5) * 19,
  }));
}).flat();

export function CampoMicroscopio({
  tipo,
  etapa,
  etiqueta,
}: {
  tipo: "muestra" | "control";
  etapa: 0 | 1 | 2 | 3 | 4;
  etiqueta: string;
}) {
  const color = COLOR[tipo === "muestra" ? "negativo" : "positivo"][etapa];
  const transicion = { transition: "fill 1.1s ease, stroke 1.1s ease" };
  const id = `recorte-${tipo}`;
  return (
    <figure className="min-w-0">
      <svg viewBox="0 0 200 200" className="w-full" role="img" aria-label={etiqueta}>
        <defs>
          <clipPath id={id}>
            <circle cx="100" cy="100" r="96" />
          </clipPath>
        </defs>
        <circle cx="100" cy="100" r="99" fill="#1c1230" />
        <g clipPath={`url(#${id})`}>
          <rect width="200" height="200" style={{ ...transicion, fill: COLOR.fondo[etapa] }} />
          {[0, 1, 2].map((i) => (
            <ellipse
              key={i}
              cx={52 + i * 50}
              cy={62 + disperso(i, 9) * 80}
              rx={24 + i * 3}
              ry={17}
              transform={`rotate(${i * 40} ${52 + i * 50} 100)`}
              style={{
                ...transicion,
                fill: etapa === 4 ? "#f3c3cf" : etapa === 0 || etapa === 3 ? "#eee7e0" : "#cdb5e6",
              }}
              opacity=".55"
            />
          ))}
          {tipo === "muestra"
            ? BACILOS.map((b) => (
                <path
                  key={b.id}
                  d="M-6.5 1.6C-4.3-3.6-1.6-3 0 0s4.3 3.6 6.5-1.6"
                  fill="none"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                  transform={`translate(${b.x} ${b.y}) rotate(${b.giro}) scale(${b.e})`}
                  style={{ ...transicion, stroke: color }}
                />
              ))
            : COCOS.map((c) => (
                <circle
                  key={c.id}
                  cx={c.x}
                  cy={c.y}
                  r="3.3"
                  style={{ ...transicion, fill: color }}
                />
              ))}
        </g>
        <circle cx="100" cy="100" r="96" fill="none" stroke="#1c1230" strokeWidth="5" />
      </svg>
      <figcaption className="mt-2 text-center text-sm">
        {tipo === "muestra" ? "Muestra" : "Control grampositivo"}
      </figcaption>
    </figure>
  );
}
