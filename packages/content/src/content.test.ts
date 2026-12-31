import { describe, expect, it } from "vitest";
import {
  CASO_ESTOMAGO,
  CONTENIDO,
  FUENTES,
  LEYENDA_RECEPTOR,
  MICROBIOS,
  PREGUNTAS,
  RECURSOS,
  REGIONES,
  TEMAS,
  validarContenido,
} from "./index.ts";

describe("contenido", () => {
  it("cumple esquemas, fuentes y licencias", () => {
    expect(validarContenido()).toEqual([]);
  });

  it("rechaza preguntas sin fuente, con fuente inventada o con dos correctas", () => {
    const base = PREGUNTAS[0];
    if (!base) throw new Error("sin preguntas");
    const probar = (p: unknown) => validarContenido({ ...CONTENIDO, preguntas: [p] });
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
      ...[CASO_ESTOMAGO.muestra, CASO_ESTOMAGO.suspension, CASO_ESTOMAGO.informe].flatMap(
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
});
