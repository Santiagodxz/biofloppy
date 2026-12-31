import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import {
  armarSesion,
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

  it("los niveles y las tarjetas se acumulan sin subir el dominio", () => {
    const p = calcularProgreso(plan, [
      crearEvento({ tipo: "nivel", nivelId: "lago", jugada: true }, T0),
      crearEvento({ tipo: "nivel", nivelId: "lago", jugada: true }, T0 + 1),
      crearEvento({ tipo: "tarjetas", ids: ["a", "b"] }, T0 + 2),
      respuesta("c", false, T0 + 3),
    ]);
    expect([...p.niveles]).toEqual(["lago"]);
    expect([...p.tarjetas]).toEqual(["a", "b", "c"]);
    expect(p.experiencia).toBe(24);
    expect(calcularDominio(plan, p, PREGUNTAS, T0 + 3).every((d) => d.valor === 0)).toBe(true);
  });

  it("una lección suma una sola vez y no sube el dominio", () => {
    const p = calcularProgreso(plan, [
      crearEvento({ tipo: "leccion", leccionId: "virus" }, T0),
      crearEvento({ tipo: "leccion", leccionId: "virus" }, T0 + DIA),
    ]);
    expect([...p.lecciones]).toEqual(["virus"]);
    expect(p.experiencia).toBe(10);
    expect(calcularDominio(plan, p, PREGUNTAS, T0).every((d) => d.valor === 0)).toBe(true);
  });

  it("una misión anterior a los niveles cuenta como completa; una nueva, no", () => {
    const mision = (t: number) =>
      crearEvento(
        {
          tipo: "mision",
          misionId: "estomago",
          segundos: 0,
          lisis: 0,
          jugada: false,
          aciertosLaboratorio: 0,
          totalLaboratorio: 6,
        },
        t,
      );
    const nivel = crearEvento({ tipo: "nivel", nivelId: "laboratorio", jugada: true }, T0);
    expect([...calcularProgreso(plan, [mision(T0)]).completas]).toEqual(["estomago"]);
    expect([...calcularProgreso(plan, [mision(T0 - 1), nivel]).completas]).toEqual(["estomago"]);
    expect(calcularProgreso(plan, [nivel, mision(T0)]).completas.size).toBe(0);
  });

  it("la sesión varía las actividades y casi no usa opción múltiple", () => {
    const ids = Array.from({ length: 12 }, (_, i) => `k${i}`);
    const conceptos = ids.map((id) => ({ id, secuencia: id === "k3" }));
    const usados = (s: ReturnType<typeof armarSesion>) =>
      s.flatMap((a) => (a.tipo === "emparejar" ? a.ids : [a.id])).sort();
    const contar = (s: ReturnType<typeof armarSesion>, tipo: string) =>
      s.filter((a) => a.tipo === tipo).length;

    const nueva = armarSesion(conceptos, calcularProgreso(plan, []));
    expect(usados(nueva)).toEqual([...ids].sort());
    expect(contar(nueva, "comprobar")).toBe(0);
    expect(contar(nueva, "ordenar")).toBe(1);
    expect(contar(nueva, "emparejar")).toBe(1);

    // También en la primera sesión, que solo trae cinco tarjetas nuevas.
    const corta = armarSesion(
      conceptos.filter((c) => !c.secuencia).slice(0, 5),
      calcularProgreso(plan, []),
    );
    expect(corta.map((a) => a.tipo).sort()).toEqual(["emparejar", "voltear", "voltear"]);

    const sabidas = calcularProgreso(
      plan,
      ids.flatMap((id) => [respuesta(id, true, T0), respuesta(id, true, T0 + DIA)]),
    );
    const repaso = armarSesion(conceptos, sabidas);
    expect(usados(repaso)).toEqual([...ids].sort());
    expect(contar(repaso, "comprobar")).toBe(2);
    expect(armarSesion(conceptos.slice(0, 3), sabidas)).toHaveLength(3);
    expect(armarSesion([], sabidas)).toEqual([]);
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
