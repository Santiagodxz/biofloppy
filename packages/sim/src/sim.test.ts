import { describe, expect, it } from "vitest";
import {
  CONTROLES,
  consejoEstomago,
  crearEstomago,
  crearPlaca,
  type EstadoEstomago,
  type EventoEstomago,
  type EventoPlaca,
  metaEstomago,
  NIVEL,
  PASO,
  pasoEstomago,
  pasoPlaca,
  phEn,
  pilotoEstomago,
  SIN_ENTRADAS,
  superficie,
} from "./index.ts";

const ABAJO = { x: 0, y: -1, accion: false };

function correr(
  inicio: EstadoEstomago,
  segundos: number,
  mando: (e: EstadoEstomago) => typeof ABAJO,
) {
  let e = inicio;
  const eventos: EventoEstomago[] = [];
  for (let i = 0; i < segundos / PASO && !e.terminado; i++) {
    const r = pasoEstomago(e, mando(e));
    e = r.estado;
    eventos.push(...r.eventos);
  }
  return { e, eventos };
}

describe("estómago", () => {
  it("es determinista: misma semilla y mismas entradas, mismo resultado", () => {
    const a = correr(crearEstomago(7), 20, pilotoEstomago);
    const b = correr(crearEstomago(7), 20, pilotoEstomago);
    expect(b).toEqual(a);
  });

  it("sin nadar no conserva impulso", () => {
    const nadando = correr(crearEstomago(1), 1, () => ABAJO).e;
    const quieto = pasoEstomago(nadando, SIN_ENTRADAS).estado;
    expect(quieto.impulso).toBe(0);
    expect(Math.abs(quieto.pos.y - nadando.pos.y)).toBeLessThan(0.02);
  });

  it("el ácido de la luz mata sin ureasa y no con ureasa", () => {
    const sin = correr(crearEstomago(1), 16, () => SIN_ENTRADAS);
    expect(sin.eventos.some((v) => v.tipo === "lisis")).toBe(true);
    const con = correr({ ...crearEstomago(1), urea: 100 }, 7, () => ({
      ...SIN_ENTRADAS,
      accion: true,
    }));
    expect(con.eventos.some((v) => v.tipo === "lisis")).toBe(false);
    expect(con.e.phLocal).toBeGreaterThan(6);
  });

  it("el moco ácido atrapa y la ureasa lo abre", () => {
    const enMoco = {
      ...crearEstomago(1),
      pos: { x: 0, y: NIVEL.inicioMoco - 6 },
      zona: "moco" as const,
      proteccion: 99,
      urea: 100,
    };
    const sin = correr(enMoco, 2, () => ABAJO);
    const con = correr(enMoco, 2, () => ({ ...ABAJO, accion: true }));
    expect(sin.e.pos.y).toBeGreaterThan(enMoco.pos.y - 1);
    expect(sin.eventos.some((v) => v.tipo === "atrapado")).toBe(true);
    expect(con.e.pos.y).toBeLessThan(enMoco.pos.y - 7);
  });

  it("UreI se cierra a pH neutro: la ureasa no gasta urea", () => {
    const abajo = {
      ...crearEstomago(1),
      pos: { x: 0, y: NIVEL.inicioEpitelio - 2 },
      zona: "epitelio" as const,
      urea: 80,
    };
    const r = correr(abajo, 1, () => ({ ...SIN_ENTRADAS, accion: true }));
    expect(r.e.urea).toBe(80);
    expect(r.eventos.filter((v) => v.tipo === "canal_cerrado")).toHaveLength(1);
  });

  it("el pH sube de 1-2 en la luz a 6-7 junto al epitelio", () => {
    const { nivel } = crearEstomago(3);
    expect(phEn(nivel, { x: 0, y: -10 }, 0)).toBeLessThanOrEqual(2);
    const fondo = phEn(nivel, { x: 0, y: NIVEL.inicioEpitelio - 1 }, 0);
    expect(fondo).toBeGreaterThan(6);
    expect(fondo).toBeLessThanOrEqual(7);
  });

  it("solo los receptores Lewis b permiten anclarse", () => {
    const base = crearEstomago(1);
    for (const r of base.nivel.receptores) {
      const junto = { ...base, pos: { x: r.x, y: superficie(r.x) + 1 }, zona: "epitelio" as const };
      const { eventos } = correr(junto, 1.5, () => ({ ...SIN_ENTRADAS, accion: true }));
      expect(eventos.some((v) => v.tipo === "anclaje")).toBe(r.lewisB);
      expect(eventos.some((v) => v.tipo === "receptor_incorrecto")).toBe(!r.lewisB);
    }
  });

  it("tras una lisis se vuelve al último punto de control con la célula entera", () => {
    const herido = {
      ...crearEstomago(1),
      pos: { x: 0, y: -116 },
      zona: "moco" as const,
      control: 2,
      integridad: 0.001,
      proteccion: 0,
    };
    // A esa profundidad el pH ya no daña: se fuerza el ácido con un canal.
    const canal = { id: 99, x: 0, mitad: 4, arriba: -60, abajo: -160, periodo: 1, desfase: 0.8 };
    const r = pasoEstomago(
      { ...herido, nivel: { ...herido.nivel, canales: [canal] } },
      SIN_ENTRADAS,
    );
    expect(r.eventos.some((v) => v.tipo === "lisis")).toBe(true);
    expect(r.estado.pos).toEqual(CONTROLES[2]);
    expect(r.estado.integridad).toBe(100);
  });

  it("cada nivel se supera una vez y se puede empezar desde cualquiera", () => {
    for (const inicio of [0, 1, 2] as const) {
      const { e, eventos } = correr(crearEstomago(5, inicio), 300, pilotoEstomago);
      expect(e.terminado).toBe(true);
      const superados = eventos.flatMap((v) => (v.tipo === "tramo_superado" ? [v.tramo] : []));
      expect(superados).toEqual([0, 1, 2].slice(inicio));
    }
  });

  it("volver al nivel anterior tras una lisis no lo hace repetir", () => {
    const e = { ...crearEstomago(1, 1), pos: { x: 0, y: NIVEL.inicioMoco - 0.01 } };
    const { eventos } = correr(e, 2, () => ({ x: 0, y: 1, accion: true }));
    const vuelta = correr({ ...e, tramo: 1 }, 2, () => ABAJO);
    expect([...eventos, ...vuelta.eventos].some((v) => v.tipo === "tramo_superado")).toBe(false);
  });

  it("el consejo y la flecha llevan a la meta de cada momento", () => {
    const e = crearEstomago(1);
    expect(consejoEstomago(e)).toBe("protegete");
    expect(consejoEstomago({ ...e, phLocal: 6 })).toBe("baja");
    expect(consejoEstomago({ ...e, urea: 3 })).toBe("busca_urea");
    const meta = metaEstomago(e);
    expect(meta && meta.y < e.pos.y).toBe(true);
    const enMoco = { ...e, zona: "moco" as const, pos: { x: 0, y: -64 }, fluidez: 0.1 };
    expect(consejoEstomago(enMoco)).toBe("ablanda");
    const bueno = e.nivel.receptores.find((r) => r.lewisB);
    const malo = e.nivel.receptores.find((r) => !r.lewisB);
    if (!bueno || !malo) throw new Error("faltan receptores");
    const abajo = { ...e, zona: "epitelio" as const, pos: { x: 0, y: -172 } };
    expect(consejoEstomago(abajo)).toBe("busca_receptor");
    expect(e.nivel.receptores.some((r) => r.lewisB && r === metaEstomago(abajo))).toBe(true);
    expect(consejoEstomago({ ...abajo, receptorCerca: bueno.id })).toBe("adhierete");
    expect(consejoEstomago({ ...abajo, receptorCerca: malo.id })).toBe("otro_receptor");
  });

  it("el nivel se puede ganar con cualquiera de 60 semillas", () => {
    const tiempos: number[] = [];
    let lisis = 0;
    for (let s = 1; s <= 60; s++) {
      const { e } = correr(crearEstomago(s), 300, pilotoEstomago);
      expect(e.terminado, `semilla ${s}, y=${e.pos.y.toFixed(1)}`).toBe(true);
      tiempos.push(e.tic * PASO);
      lisis += e.resumen.lisis;
    }
    tiempos.sort((a, b) => a - b);
    console.info(
      `piloto: ${tiempos[0]?.toFixed(0)}-${tiempos[59]?.toFixed(0)} s, mediana ${tiempos[30]?.toFixed(0)} s, ${lisis} lisis`,
    );
  });
});

describe("placa de Petri", () => {
  it("se completa y la tendencia indica si se acerca a la fuente", () => {
    const tiempos: number[] = [];
    for (let s = 1; s <= 20; s++) {
      let e = crearPlaca(s);
      const eventos: EventoPlaca[] = [];
      let espera = 0;
      for (let i = 0; i < 240 / PASO && e.leccion !== "fin"; i++) {
        let m = SIN_ENTRADAS;
        const n = e.nutrientes[0];
        if (e.leccion === "nadar" && n) m = { x: n.x - e.pos.x, y: n.y - e.pos.y, accion: false };
        else if (e.leccion === "inercia") m = e.recorrido > 6 ? SIN_ENTRADAS : { ...ABAJO };
        else if (e.leccion === "gradiente") {
          // Igual que una bacteria: gira cuando la señal empeora.
          espera++;
          const gira = espera > 40 && e.tendencia <= 0.002;
          if (gira) espera = 0;
          m = { x: 0, y: 0, accion: gira };
        }
        const r = pasoPlaca(e, m);
        e = r.estado;
        eventos.push(...r.eventos);
      }
      expect(e.leccion, `semilla ${s}`).toBe("fin");
      expect(eventos.filter((v) => v.tipo === "nutriente")).toHaveLength(3);
      tiempos.push(e.tic * PASO);
    }
    console.info(`placa: ${Math.min(...tiempos).toFixed(0)}-${Math.max(...tiempos).toFixed(0)} s`);
  });
});
