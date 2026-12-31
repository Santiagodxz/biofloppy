import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import {
  calcularDominio,
  calcularProgreso,
  colaDeRepaso,
  crearEvento,
  crearPlanificador,
  proximoRepaso,
  RepositorioLocal,
  RepositorioMemoria,
} from "./index.ts";

const plan = await crearPlanificador();
const DIA = 86_400_000;
const T0 = Date.UTC(2027, 0, 4, 12);
const PREGUNTAS = [
  { id: "a", tema: "tinciones" },
  { id: "b", tema: "tinciones" },
  { id: "c", tema: "motilidad" },
];
const respuesta = (preguntaId: string, acierto: boolean, cuando: number) =>
  crearEvento(
    {
      tipo: "respuesta",
      preguntaId,
      tema: preguntaId === "c" ? "motilidad" : "tinciones",
      canal: "juego",
      acierto,
      valoracion: "bien",
    },
    cuando,
  );

describe("motor de aprendizaje", () => {
  it("acertar aleja el repaso más que fallar", () => {
    const p = calcularProgreso(plan, [
      respuesta("a", true, T0),
      respuesta("a", true, T0 + 3 * DIA),
      respuesta("b", true, T0),
      respuesta("b", false, T0 + 3 * DIA),
    ]);
    const a = p.fichas.get("a");
    const b = p.fichas.get("b");
    expect(a && b && a.vence > b.vence).toBe(true);
  });

  it("el dominio combina recuerdo y cobertura, y baja con el tiempo", () => {
    const p = calcularProgreso(plan, [respuesta("a", true, T0)]);
    const ahora = calcularDominio(plan, p, PREGUNTAS, T0)[0];
    const luego = calcularDominio(plan, p, PREGUNTAS, T0 + 30 * DIA)[0];
    expect(ahora?.vistas).toBe(1);
    expect(ahora?.valor).toBeCloseTo(0.5, 1);
    expect(luego?.valor ?? 1).toBeLessThan(ahora?.valor ?? 0);
  });

  it("fallar no sube el dominio, y volver a acertar lo recupera", () => {
    const dominio = (eventos: Parameters<typeof calcularProgreso>[1], ahora: number) =>
      calcularDominio(plan, calcularProgreso(plan, eventos), PREGUNTAS, ahora)[0];
    const fallo = respuesta("a", false, T0);
    expect(dominio([fallo], T0)).toMatchObject({ vistas: 1, valor: 0 });
    const bien = respuesta("a", true, T0 + DIA);
    expect(dominio([fallo, bien], T0 + DIA)?.valor).toBeCloseTo(0.5, 1);
    expect(dominio([bien, respuesta("a", false, T0 + 2 * DIA)], T0 + 2 * DIA)?.valor).toBe(0);
  });

  it("jugar sube la experiencia pero no el dominio", () => {
    const mision = crearEvento(
      {
        tipo: "mision",
        misionId: "estomago",
        segundos: 90,
        lisis: 0,
        aciertosLaboratorio: 4,
        totalLaboratorio: 5,
        jugada: true,
      },
      T0,
    );
    const p = calcularProgreso(plan, [mision]);
    expect(p.experiencia).toBe(140);
    expect(calcularDominio(plan, p, PREGUNTAS, T0).every((d) => d.valor === 0)).toBe(true);
  });

  it("un evento repetido no cuenta dos veces y el orden de llegada no importa", () => {
    const e = [respuesta("a", true, T0), respuesta("a", false, T0 + DIA), respuesta("c", true, T0)];
    const uno = calcularProgreso(plan, e);
    const dos = calcularProgreso(plan, [...e, ...e].reverse());
    expect(dos).toEqual(uno);
  });

  it("la cola pone primero lo vencido y respeta los límites", () => {
    const p = calcularProgreso(plan, [respuesta("a", false, T0)]);
    const cola = colaDeRepaso(plan, p, PREGUNTAS, T0 + DIA, { limite: 2 });
    expect(cola.map((x) => x.id)).toEqual(["a", "b"]);
    expect(proximoRepaso(p, T0)).toBeGreaterThan(T0);
  });
});

describe.each([
  ["IndexedDB", () => new RepositorioLocal(`prueba-${crypto.randomUUID()}`)],
  ["memoria", () => new RepositorioMemoria()],
])("repositorio en %s", (_, crear) => {
  it("guarda, no duplica y borra", async () => {
    const r = crear();
    const e = [respuesta("b", true, T0 + 5), respuesta("a", true, T0)];
    await r.agregar(e);
    await r.agregar(e);
    expect((await r.todos()).map((x) => x.ocurrido)).toEqual([T0, T0 + 5]);
    await r.borrarTodo();
    expect(await r.todos()).toEqual([]);
  });
});
