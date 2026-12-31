import AxeBuilder from "@axe-core/playwright";
import { LECCIONES } from "@biofloppy/content";
import { expect, type Page, test } from "@playwright/test";
import { acelerar, cabeEnPantalla, marcar, pulsar, sinDesborde } from "./ayuda";
import { hacerPractica, irALaPractica } from "./ayuda-curso";

const PAGINAS = [
  "/",
  "/curso",
  "/curso/glosario",
  "/curso/tincion-de-gram",
  "/mapa",
  "/tutorial",
  "/mision/estomago",
  "/estudio/estomago",
  "/repaso",
  "/tarjetas",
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

const TEMAS = ["oscuro", "claro"] as const;
const conTema = (page: Page, tema: (typeof TEMAS)[number]) =>
  page.addInitScript((t) => localStorage.setItem("biofloppy-tema", t), tema);

for (const tema of TEMAS)
  for (const ruta of PAGINAS) {
    test(`${ruta} cumple WCAG 2.2 AA en ${tema} y no se desborda`, async ({ page }) => {
      await conTema(page, tema);
      await page.goto(ruta);
      await expect(page.locator("html")).toHaveAttribute("data-tema", tema);
      await expect(page.getByRole("heading").first()).toBeAttached();
      await expect(page.getByRole("status")).toHaveCount(0);
      await revisar(page);
      await sinDesborde(page);
    });
  }

/** Una lección por cada tipo de práctica y por cada simulador. */
const DISTINTAS = [
  ...new Map(
    LECCIONES.map((l) => {
      const a = l.actividad;
      return [a.tipo === "simulador" ? a.simulador : a.tipo, l] as const;
    }),
  ),
];
for (const [i, [tipo, l]] of DISTINTAS.entries()) {
  // Los temas se alternan: los colores de las prácticas son los mismos componentes.
  const tema = TEMAS[i % 2] ?? "oscuro";
  test(`la práctica "${tipo}" cumple WCAG 2.2 AA en ${tema}`, async ({ page }) => {
    await conTema(page, tema);
    await page.goto(`/curso/${l.id}`);
    await irALaPractica(page, l);
    await revisar(page);
    await sinDesborde(page);
    await hacerPractica(page, l);
    await expect(page.getByText("Qué significa")).toBeVisible();
    await revisar(page);
    await sinDesborde(page);
    await pulsar(page, "Continuar");
    await expect(page.getByRole("heading", { name: /completa|Terminaste/ })).toBeVisible();
    await revisar(page);
    await sinDesborde(page);
  });
}

test("el recorrido explica cada nivel y cumple WCAG 2.2 AA", async ({ page }) => {
  await page.goto("/mision/estomago");
  await pulsar(page, "Empezar el nivel 1");
  await expect(page.getByRole("dialog")).toBeVisible();
  await revisar(page);
  await sinDesborde(page);
  await pulsar(page, "Ver demostración");
  await expect(page.getByRole("button", { name: "Pausar" })).toBeVisible();
  await revisar(page);
  await acelerar(page, 10);
  await expect(page.getByText("Nivel 1 superado")).toBeVisible({ timeout: 60_000 });
  await revisar(page);
  await cabeEnPantalla(page, page.getByRole("dialog"));
  // Al voltearla, el reverso también tiene que leerse.
  await pulsar(page, /ureasa/i);
  await page.waitForTimeout(900);
  await revisar(page);
});

test("el laboratorio cumple WCAG 2.2 AA en cada paso", async ({ page }) => {
  await page.goto("/mision/estomago");
  await pulsar(page, "Ir directo al laboratorio");
  const comprobar = async () => {
    await revisar(page);
    await sinDesborde(page);
  };
  const siguientePaso = async () => {
    await pulsar(page, "Continuar");
    await comprobar();
    await pulsar(page, /^Seguir/);
  };
  await comprobar();
  await pulsar(page, "Pinza de biopsia");
  await pulsar(page, /^Antro/);
  await pulsar(page, /^Cuerpo/);
  await pulsar(page, /^Enviar/);
  await siguientePaso();
  await comprobar();
  await pulsar(page, /omeprazol/);
  await page.locator("#espera").fill("16");
  await pulsar(page, "Comprobar");
  await siguientePaso();
  await pulsar(page, "Colocar la biopsia");
  await expect(page.getByText("Ordena lo que pasó")).toBeVisible();
  await comprobar();
  for (const paso of [
    "La biopsia aporta ureasa",
    "La ureasa parte la urea",
    "Se libera amoníaco",
    "Sube el pH",
    "El rojo de fenol vira a rosado",
  ])
    await pulsar(page, paso);
  await pulsar(page, "Comprobar");
  await siguientePaso();
  for (const reactivo of ["Cristal violeta", "Lugol", "Alcohol-acetona", "Safranina"])
    await pulsar(page, new RegExp(`^${reactivo}`));
  await comprobar();
  await page.locator("#micrometrico").fill("64");
  await pulsar(page, "Leer la lámina");
  await comprobar();
  await marcar(page, /Bacilos curvos/);
  await marcar(page, "Rosado");
  await marcar(page, "Negativo");
  await pulsar(page, "Anotar lectura");
  await siguientePaso();
  await comprobar();
});

test("las tarjetas del repaso cumplen WCAG 2.2 AA por las dos caras", async ({ page }) => {
  await page.goto("/repaso");
  await pulsar(page, "Practicar con todas");
  await expect(page.getByRole("button", { name: "Voltear", exact: true })).toBeVisible();
  await revisar(page);
  await page.keyboard.press("Space");
  await expect(page.getByText("¿La recordabas?")).toBeVisible();
  await page.waitForTimeout(900);
  await revisar(page);
  await sinDesborde(page);
});
