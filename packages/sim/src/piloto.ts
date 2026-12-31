import { direccion, distancia, type Entradas, type Vec } from "./comun.ts";
import { avisoCanal, type EstadoEstomago, fuerzaCanal, NIVEL, PH_CIERRE_UREI } from "./estomago.ts";

const hacia = (desde: Vec, meta: Vec): Vec =>
  direccion({ x: meta.x - desde.x, y: meta.y - desde.y, accion: false });

/**
 * Juega solo. Sirve para la demostración que puede ver quien no quiere o no
 * puede jugar el recorrido, y para comprobar que el nivel siempre se gana.
 */
export function pilotoEstomago(e: EstadoEstomago): Entradas {
  const { pos, nivel } = e;
  if (e.zona === "epitelio" || pos.y < NIVEL.inicioEpitelio + 4) {
    const meta = nivel.receptores
      .filter((r) => r.lewisB && !e.anclados.includes(r.id))
      .sort((a, b) => distancia(a, pos) - distancia(b, pos))[0];
    if (!meta) return { x: 0, y: 0, accion: false };
    if (distancia(meta, pos) < NIVEL.alcanceReceptor * 0.6) return { x: 0, y: 0, accion: true };
    // Se desplaza por encima de los domos y luego baja.
    const lejos = Math.abs(meta.x - pos.x) > 1.2;
    const d = hacia(pos, { x: meta.x, y: lejos ? Math.max(pos.y, NIVEL.fondo + 7) : meta.y });
    return { ...d, accion: false };
  }

  let meta: Vec = { x: pos.x * 0.8, y: pos.y - 12 };
  if (e.urea < 72) {
    const cercana = nivel.ureas
      .filter((u) => !e.ureasTomadas.has(u.id) && u.y < pos.y - 0.5 && u.y > pos.y - 16)
      .sort((a, b) => distancia(a, pos) - distancia(b, pos))[0];
    if (cercana) meta = cercana;
  }
  let { x, y } = hacia(pos, meta);
  for (const g of nivel.alimento) {
    const d = distancia(g, pos);
    if (d < g.r + 3.5 && g.y < pos.y + 1) {
      // Rodea por el lado más corto y, contra la pared, por el otro.
      const lado = pos.x >= g.x ? 1 : -1;
      const cabe = Math.abs(g.x + lado * (g.r + 2)) < NIVEL.mitadAncho - 1;
      x += (cabe ? lado : -lado) * 1.5;
    }
  }
  for (const c of nivel.canales) {
    const peligro = fuerzaCanal(c, e.tic) + avisoCanal(c, e.tic);
    const dx = pos.x - c.x;
    if (peligro > 0 && Math.abs(dx) < c.mitad + 1.6 && pos.y < c.arriba + 4 && pos.y > c.abajo) {
      x += dx >= 0 ? 1.6 : -1.6;
    }
  }
  const limite = e.zona === "luz" ? 4.2 : 5;
  const accion =
    e.phMedio < PH_CIERRE_UREI && (e.phLocal < limite || (e.ureasaActiva && e.nube < 0.95));
  return { x, y, accion: accion && e.receptorCerca === null };
}
