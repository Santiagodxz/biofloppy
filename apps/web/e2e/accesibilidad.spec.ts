import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { pulsar, sinDesborde } from "./ayuda";

const PAGINAS = [
  "/",
  "/mapa",
  "/tutorial",
  "/mision/estomago",
  "/estudio/estomago",
  "/repaso",
  "/progreso",
  "/creditos",
];

test.use({ contextOptions: { reducedMotion: "reduce" } });

async function revisar(pagina: Page) {
  const { violations } = await new AxeBuilder({ page: pagina })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`),
  ).toEqual([]);
}

for (const ruta of PAGINAS) {
  test(`${ruta} cumple WCAG 2.2 AA y no se desborda`, async ({ page }) => {
    await page.goto(ruta);
    await expect(page.getByRole("heading").first()).toBeAttached();
    await expect(page.getByRole("status")).toHaveCount(0);
    await revisar(page);
    await sinDesborde(page);
  });
}

test("el recorrido y el laboratorio cumplen WCAG 2.2 AA", async ({ page }) => {
  await page.goto("/mision/estomago");
  await pulsar(page, "Entrar al estómago");
  await expect(page.getByRole("dialog")).toBeVisible();
  await revisar(page);
  await pulsar(page, "Empezar");
  await expect(page.getByRole("button", { name: "Pausar" })).toBeVisible();
  await revisar(page);
  await pulsar(page, "Pausar");
  await pulsar(page, "Ir directo al laboratorio");
  await pulsar(page, "Jugo gástrico");
  await pulsar(page, "Biopsias gástricas");
  await revisar(page);
  await sinDesborde(page);
  await pulsar(page, "Continuar");
  await pulsar(page, "Puede dar un falso negativo");
  await pulsar(page, "Continuar");
  await pulsar(page, "Colocar la biopsia");
  await pulsar(page, /^Positiva/);
  await pulsar(page, "Continuar");
  await pulsar(page, "Cristal violeta");
  await expect(page.getByRole("button", { name: "Lugol" })).toBeEnabled();
  await revisar(page);
  await sinDesborde(page);
});
