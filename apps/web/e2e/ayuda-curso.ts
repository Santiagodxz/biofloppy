import type { Leccion, SimuladorId } from "@biofloppy/content";
import { expect, type Page } from "@playwright/test";
import { pulsar } from "./ayuda";

/** El contenido marca la cursiva con asteriscos; en pantalla no se ven. */
export const limpio = (s: string) => s.replaceAll("*", "");
const exacto = (page: Page, nombre: string) =>
  page.getByRole("button", { name: limpio(nombre), exact: true });

export async function irALaPractica(page: Page, l: Leccion) {
  for (const [i, idea] of l.ideas.entries()) {
    await expect(page.getByRole("heading", { level: 1, name: limpio(idea.titulo) })).toBeVisible();
    await pulsar(page, i === l.ideas.length - 1 ? "Ir a la práctica" : "Continuar");
  }
  await expect(page.getByText(limpio(l.actividad.consigna))).toBeVisible();
}

const mover = (page: Page, v: number) => page.getByRole("slider").fill(String(v));
const en = (page: Page, grupo: string, nombre: string) =>
  page.getByRole("group", { name: grupo }).getByRole("button", { name: nombre, exact: true });

const SIMULADORES: Record<SimuladorId, (page: Page) => Promise<void>> = {
  escala: async (page) => {
    for (let v = 0; v <= 100; v += 4) await mover(page, v);
  },
  crecimiento: async (page) => {
    for (let i = 0; i < 10; i++) await pulsar(page, "Pasar 20 minutos");
    await expect(page.getByText("1024", { exact: true })).toBeVisible();
    await expect(page.getByText("3 h 20 min", { exact: true })).toBeVisible();
  },
  ambiente: async (page) => {
    for (const g of [15, 37, 56]) await mover(page, g);
  },
  aumento: async (page) => {
    for (const o of ["10×", "40×", "100×"]) await exacto(page, o).click();
    await expect(page.getByText(/borroso/)).toBeVisible();
    await pulsar(page, "Poner una gota de aceite");
  },
  tincion: async (page) => {
    // Primero un fallo a medias: la que estaba bien se queda.
    await en(page, "La de pared gruesa quedará", "Violeta").click();
    await en(page, "La de pared delgada quedará", "Rosada").click();
    await pulsar(page, /^Aplicar/);
    await expect(page.getByText("Una está bien.")).toBeVisible();
    for (const delgada of ["Violeta", "Violeta", "Sin color", "Rosada"]) {
      await en(page, "La de pared gruesa quedará", "Violeta").click();
      const gruesa = en(page, "La de pared gruesa quedará", "Violeta");
      if ((await gruesa.getAttribute("aria-pressed")) !== "true") await gruesa.click();
      await en(page, "La de pared delgada quedará", delgada).click();
      await pulsar(page, /^Aplicar/);
    }
  },
  halo: async (page) => {
    await mover(page, 12);
    await pulsar(page, "Medir");
    await expect(page.getByText("Todavía no.")).toBeVisible();
    for (const [mm, lectura] of [
      [26, "Resistente"],
      [18, "Sensible"],
      [14, "Intermedia"],
    ] as const) {
      await mover(page, mm);
      await pulsar(page, "Medir");
      await exacto(page, lectura).click();
    }
  },
  centrifuga: async (page) => {
    for (const v of [44, 27, 40]) {
      await pulsar(page, "Centrifugar");
      await mover(page, v);
      await pulsar(page, "Anotar la medida");
    }
    await exacto(page, "Persona 2").click();
  },
  grupos: async (page) => {
    for (const [grupo, bolsas] of [
      ["A+", ["O−", "B−", "A+", "O+"]],
      ["O−", ["O−"]],
      ["AB+", ["O−", "O+", "A+", "B−", "AB+"]],
    ] as const) {
      for (const s of ["A", "B", "Rh"]) await exacto(page, `Anti-${s}`).click();
      await en(page, "Su grupo es", grupo).click();
      for (const b of bolsas) await en(page, "Bolsas que puede recibir", b).click();
      await pulsar(page, "Comprobar");
      // La bolsa B− no servía para A+: vuelve, y las buenas se quedan.
      if (grupo === "A+") {
        await expect(page.getByText("B−: no.")).toBeVisible();
        await pulsar(page, "Comprobar");
      }
    }
  },
  cien: async (page) => {
    for (const n of [50, 10, 4]) await mover(page, n);
  },
};

/** Resuelve la práctica de una lección con los datos de su contenido. */
export async function hacerPractica(page: Page, l: Leccion) {
  const a = l.actividad;
  if (a.tipo === "emparejar") {
    const [izquierda, derecha] = a.encabezados;
    for (const p of a.parejas) {
      const lado = (n: string) => page.getByRole("region", { name: n, exact: true });
      await lado(izquierda)
        .getByRole("button", { name: limpio(p.a), exact: true })
        .click();
      await lado(derecha)
        .getByRole("button", { name: limpio(p.b), exact: true })
        .click();
    }
  } else if (a.tipo === "ordenar") {
    const banco = page.getByRole("list", { name: "Piezas por colocar" });
    for (const p of a.piezas)
      await banco.getByRole("button", { name: limpio(p), exact: true }).click();
    await pulsar(page, "Comprobar");
  } else if (a.tipo === "clasificar") {
    const pieza = page.locator("p.font-semibold.text-lg").first();
    while (await pieza.isVisible()) {
      const texto = await pieza.innerText();
      const p = a.piezas.find((x) => limpio(x.texto) === texto);
      if (!p) throw new Error(`Pieza desconocida: ${texto}`);
      await exacto(page, a.grupos[p.grupo] ?? "").click();
    }
  } else if (a.tipo === "senalar") {
    for (const i of a.puntos.keys()) await exacto(page, `Zona ${i + 1} del dibujo`).click();
  } else await SIMULADORES[a.simulador](page);
}
