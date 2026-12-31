import { describe, expect, it } from "vitest";
import {
  CASO_ESTOMAGO,
  CONTENIDO,
  FUENTES,
  GLOSARIO,
  LECCIONES,
  LEYENDA_RECEPTOR,
  leccionesDe,
  MICROBIOS,
  MODULOS,
  NIVELES,
  PASOS_LABORATORIO,
  PREGUNTAS,
  PREVIAS_ESTOMAGO,
  RECURSOS,
  REGIONES,
  TARJETAS,
  TEMAS,
  tarjetasDe,
  validarContenido,
} from "./index.ts";

describe("contenido", () => {
  it("cumple esquemas, fuentes y licencias", () => {
    expect(validarContenido()).toEqual([]);
  });

  it("rechaza preguntas sin fuente, con fuente inventada o con dos correctas", () => {
    const base = PREGUNTAS[0];
    if (!base) throw new Error("sin preguntas");
    const probar = (p: unknown) =>
      validarContenido({
        ...CONTENIDO,
        preguntas: [p],
        tarjetas: TARJETAS.filter((t) => t.id === base.id),
      }).filter((x) => !/^(concepto|lección)/.test(x));
    expect(probar({ ...base, fuentes: [] })).toHaveLength(1);
    expect(probar({ ...base, fuentes: ["no-existe"] })[0]).toContain("fuente desconocida");
    const dos = base.opciones.map((o) => ({ ...o, correcta: true }));
    expect(probar({ ...base, opciones: dos })).toHaveLength(1);
  });

  it("rechaza recursos con licencias que no se pueden incorporar", () => {
    const r = { ...RECURSOS[0], licencia: "CC-BY-NC-4.0" };
    expect(validarContenido({ ...CONTENIDO, recursos: [r] })).toHaveLength(1);
  });

  it("todas las fuentes se usan y ninguna es OpenStax", () => {
    const usadas = new Set([
      ...PREGUNTAS.flatMap((p) => p.fuentes),
      ...MICROBIOS.flatMap((m) => m.rasgos.flatMap((r) => r.dato.fuentes)),
      ...TARJETAS.flatMap((t) => t.fuentes),
      ...[CASO_ESTOMAGO.muestra, CASO_ESTOMAGO.medicacion, CASO_ESTOMAGO.informe].flatMap(
        (d) => d.fuentes,
      ),
      ...LEYENDA_RECEPTOR.fuentes,
    ]);
    expect(FUENTES.filter((f) => !usadas.has(f.id)).map((f) => f.id)).toEqual([]);
    expect(FUENTES.some((f) => /openstax/i.test(f.url + f.publicacion))).toBe(false);
  });

  it("cubre todos los temas y tiene nueve regiones con una disponible", () => {
    expect(new Set(PREGUNTAS.map((p) => p.tema))).toEqual(new Set(TEMAS));
    expect(REGIONES).toHaveLength(9);
    expect(REGIONES.filter((r) => r.disponible).map((r) => r.id)).toEqual(["estomago"]);
  });

  it("cada nivel y cada paso del laboratorio entrega tarjetas", () => {
    expect(NIVELES.map((n) => n.numero)).toEqual([0, 1, 2, 3, 4]);
    for (const n of NIVELES) expect(tarjetasDe(n.id).length).toBeGreaterThanOrEqual(2);
    for (const p of PASOS_LABORATORIO)
      expect(tarjetasDe("laboratorio", p).length).toBeGreaterThanOrEqual(2);
  });

  it("el curso tiene ocho módulos y cada lección entrega una tarjeta", () => {
    expect(MODULOS.map((m) => m.numero)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    for (const m of MODULOS) expect(leccionesDe(m.id).length).toBeGreaterThanOrEqual(3);
    expect(LECCIONES).toHaveLength(30);
    expect(PREVIAS_ESTOMAGO.filter((id) => !LECCIONES.some((l) => l.id === id))).toEqual([]);
  });

  it("cada lección tiene una actividad resoluble", () => {
    const l = LECCIONES.find((x) => x.actividad.tipo === "clasificar");
    if (l?.actividad.tipo !== "clasificar") throw new Error("sin actividad de clasificar");
    const piezas = l.actividad.piezas.map((p) => ({ ...p, grupo: 0 }));
    const rota = { ...l, actividad: { ...l.actividad, piezas } };
    const lecciones = LECCIONES.map((x) => (x.id === l.id ? rota : x));
    expect(validarContenido({ ...CONTENIDO, lecciones })[0]).toContain("no tiene piezas");
  });

  it("el glosario define cada término una sola vez", () => {
    const terminos = GLOSARIO.map((g) => g.termino.toLowerCase());
    expect(terminos.filter((t, i) => terminos.indexOf(t) !== i)).toEqual([]);
  });

  it("detecta un concepto sin tarjeta y una tarjeta fuera de sitio", () => {
    const [primera, ...resto] = TARJETAS;
    expect(validarContenido({ ...CONTENIDO, tarjetas: resto }).join()).toContain(
      "le falta la tarjeta o la pregunta",
    );
    const conPaso = [{ ...primera, paso: "gram" }, ...resto];
    expect(validarContenido({ ...CONTENIDO, tarjetas: conPaso })[0]).toContain("llevan paso");
  });

  it("el emparejamiento no tiene títulos ni pistas repetidos", () => {
    expect(new Set(TARJETAS.map((t) => t.titulo)).size).toBe(TARJETAS.length);
    expect(new Set(TARJETAS.map((t) => t.pista)).size).toBe(TARJETAS.length);
  });
});
