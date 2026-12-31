import { LECCIONES, type Leccion, leccionesDe, MODULOS } from "@biofloppy/content";
import { expect, type Page, test } from "@playwright/test";
import { pulsar, vigilarErrores } from "./ayuda";
import { hacerPractica, irALaPractica, limpio } from "./ayuda-curso";

test.use({ contextOptions: { reducedMotion: "reduce" } });

async function hacerLeccion(page: Page, l: Leccion) {
  await expect(page.getByText(l.titulo, { exact: true }).first()).toBeVisible();
  await irALaPractica(page, l);
  await hacerPractica(page, l);
  await expect(page.getByText("Qué significa")).toBeVisible();
  await pulsar(page, "Continuar");
}

for (const m of MODULOS) {
  test(`el módulo ${m.numero} se completa de principio a fin`, async ({ page }) => {
    const errores = vigilarErrores(page);
    const suyas = leccionesDe(m.id);
    await page.goto(`/curso/${suyas[0]?.id}`);
    for (const l of suyas) {
      await hacerLeccion(page, l);
      const ultima = l === LECCIONES.at(-1);
      await expect(
        page.getByRole("heading", { name: ultima ? "Terminaste el curso" : "Lección completa" }),
      ).toBeVisible();
      if (l !== suyas.at(-1)) await page.getByRole("link", { name: /^Siguiente:/ }).click();
    }
    await expect(page.getByText(`Completaste el módulo ${m.numero}`)).toBeVisible();
    await expect(page.getByText(`${suyas.length} de ${LECCIONES.length} lecciones`)).toBeVisible();
    // Lo hecho sigue ahí al volver al índice, y las tarjetas en la colección.
    await page.goto("/curso");
    await expect(page.getByLabel("Hecha")).toHaveCount(suyas.length);
    await page.goto("/tarjetas");
    await expect(page.getByText(new RegExp(`^${suyas.length} de \\d+$`))).toBeVisible();
    expect(errores).toEqual([]);
  });
}

test("al clasificar, lo que falla vuelve y lo que acierta se queda", async ({ page }) => {
  const l = LECCIONES.find((x) => x.actividad.tipo === "clasificar");
  if (l?.actividad.tipo !== "clasificar") throw new Error("Falta una lección de clasificar");
  const { grupos, piezas } = l.actividad;
  await page.goto(`/curso/${l.id}`);
  await irALaPractica(page, l);
  const pieza = page.locator("p.font-semibold.text-lg").first();
  const texto = await pieza.innerText();
  const p = piezas.find((x) => limpio(x.texto) === texto);
  const mal = grupos.find((_, i) => i !== p?.grupo) ?? "";
  await page.getByRole("button", { name: mal, exact: true }).click();
  await expect(page.getByText("Ahí no va.")).toBeVisible();
  await expect(page.getByText(`1 de ${piezas.length}`)).toBeVisible();
  await hacerPractica(page, l);
  await expect(page.getByRole("listitem").filter({ hasText: texto })).toBeVisible();
});

test("el repaso del módulo une y voltea sus tarjetas", async ({ page }) => {
  const suyas = leccionesDe("mundo-microbiano");
  const ultima = suyas.at(-1);
  if (!ultima) throw new Error("Módulo vacío");
  await page.goto(`/curso/${ultima.id}`);
  await hacerLeccion(page, ultima);
  await pulsar(page, "Repasar el módulo");
  await expect(page.getByRole("heading", { name: "Une cada concepto con su idea" })).toBeVisible();
});

test("el glosario busca sin tildes y lleva a la lección", async ({ page }) => {
  await page.goto("/curso/glosario");
  await page.getByLabel("Buscar una palabra").fill("plasmido");
  await expect(page.getByText(/^[1-3] términos?$/)).toBeVisible();
  await page
    .getByRole("link", { name: /^Lección:/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/curso\/[a-z-]+$/);
});

test("el tema empieza oscuro, se cambia y se recuerda", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-tema", "oscuro");
  await pulsar(page, "Usar tema claro");
  await expect(html).toHaveAttribute("data-tema", "claro");
  // Se aplica antes de pintar, sin un destello oscuro.
  await page.goto("/curso", { waitUntil: "commit" });
  await page.waitForSelector("body");
  await expect(html).toHaveAttribute("data-tema", "claro");
  await page.getByRole("link", { name: "Mapa", exact: true }).click();
  await expect(html).toHaveAttribute("data-tema", "claro");
  await pulsar(page, "Usar tema oscuro");
  await page.reload();
  await expect(html).toHaveAttribute("data-tema", "oscuro");
});
