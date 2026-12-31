import { expect, type Page, test } from "@playwright/test";
import { pulsar, vigilarErrores } from "./ayuda";

const contador = (page: Page) => page.getByText(/^\d+ de \d+$/);

test("estudiar añade tarjetas y el repaso las voltea, une y ordena", async ({ page }) => {
  const errores = vigilarErrores(page);
  await page.goto("/repaso");
  await expect(page.getByRole("heading", { name: "Aún no tienes tarjetas" })).toBeVisible();

  await page.goto("/estudio/estomago");
  await pulsar(page, "Añadir las tarjetas a mi colección");
  await page.getByRole("link", { name: "Repasar con tarjetas" }).click();
  await expect(contador(page)).toHaveText(/^1 de/);

  const voltear = page.getByRole("button", { name: "Voltear", exact: true });
  const conceptos = page.getByRole("region", { name: "Concepto" });
  const piezas = page.getByRole("list", { name: "Piezas por colocar" });
  const continuar = page.getByRole("button", { name: "Continuar" });
  const fin = page.getByRole("link", { name: "Ver mi progreso" });
  const vistas = new Set<string>();
  for (let i = 1; i <= 40; i++) {
    // Cada actividad lleva su número: así no se lee la anterior a medio cambiar.
    await expect(page.getByText(new RegExp(`^${i} de \\d+$`)).or(fin)).toBeVisible();
    if (await fin.isVisible()) break;
    await expect(voltear.or(conceptos).or(piezas)).toBeVisible();
    if (await voltear.isVisible()) {
      // La primera se olvida: tiene que volver al final.
      const nota = vistas.has("voltear") ? "3" : "1";
      vistas.add("voltear");
      await page.keyboard.press("Space");
      await expect(page.getByText("¿La recordabas?")).toBeVisible();
      await page.keyboard.press(nota);
    } else if (await conceptos.isVisible()) {
      vistas.add("unir");
      const a = conceptos.getByRole("button");
      const b = page.getByRole("region", { name: "Idea" }).getByRole("button");
      // Prueba cada concepto con cada idea hasta dar con la suya.
      for (let c = 0; c < (await a.count()); c++)
        for (let d = 0; d < (await b.count()) && !(await a.nth(c).isDisabled()); d++) {
          if (await b.nth(d).isDisabled()) continue;
          if ((await a.nth(c).getAttribute("aria-pressed")) !== "true") await a.nth(c).click();
          await b.nth(d).click();
        }
      await pulsar(page, "Continuar");
    } else {
      vistas.add("ordenar");
      // Coloca las que queden y comprueba; las que acierta se quedan fijas.
      for (let n = 0; n < 12 && !(await continuar.isVisible()); n++) {
        while (await piezas.getByRole("button").count())
          await piezas
            .getByRole("button")
            .nth(n % (await piezas.getByRole("button").count()))
            .click();
        await pulsar(page, "Comprobar");
        await page.waitForTimeout(150);
      }
      await pulsar(page, "Continuar");
    }
  }
  expect(vistas).toContain("voltear");
  expect(vistas.size).toBeGreaterThan(1);
  await expect(page.getByRole("heading", { name: /^\d de \d$/ })).toBeVisible();
  // La colección sigue ahí al recargar.
  await page.goto("/tarjetas");
  await expect(page.getByText("27 de 57")).toBeVisible();
  expect(errores).toEqual([]);
});

test("borrar el progreso pide confirmación y lo borra", async ({ page }) => {
  await page.goto("/repaso");
  await pulsar(page, "Practicar con todas");
  await expect(contador(page)).toBeVisible();
  await page.keyboard.press("Space");
  await expect(page.getByText("¿La recordabas?")).toBeVisible();
  await page.keyboard.press("3");
  await expect(contador(page)).toHaveText(/^2 de/);
  await page.goto("/progreso");
  const repasados = page.getByRole("cell", { name: /^1 de \d+ repasados$/ });
  await expect(repasados.first()).toBeVisible();
  await pulsar(page, "Borrar mi progreso");
  await pulsar(page, "Borrar progreso");
  await expect(page.getByRole("button", { name: "Borrar mi progreso" })).toBeDisabled();
  await page.reload();
  await expect(repasados).toHaveCount(0);
});
