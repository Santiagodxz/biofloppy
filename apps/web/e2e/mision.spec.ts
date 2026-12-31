import { expect, test } from "@playwright/test";
import { acelerar, partida, pulsar, vigilarErrores } from "./ayuda";

test("los tres niveles del estómago se pasan en orden y dan sus tarjetas", async ({ page }) => {
  const errores = vigilarErrores(page);
  await page.goto("/mapa");
  await expect(page.getByText("Nada hacia abajo y rodea los restos de alimento.")).toBeVisible();
  await pulsar(page, "Ir al nivel 1");
  await expect(page).toHaveURL(/mision\/estomago/, { timeout: 20_000 });
  await pulsar(page, "Empezar el nivel 1");

  const niveles = [
    { nombre: "El lago ácido", seguir: "Seguir: el moco" },
    { nombre: "El moco", seguir: "Seguir: el epitelio" },
    { nombre: "El epitelio", seguir: "Seguir: el laboratorio" },
  ];
  for (const [i, { nombre, seguir }] of niveles.entries()) {
    const nivel = page.getByRole("dialog", { name: nombre });
    await expect(nivel).toBeFocused();
    await expect(nivel.getByText("Cómo se pasa")).toBeVisible();
    await pulsar(page, "Ver demostración");
    await acelerar(page, 10);
    await expect(page.getByText(`Nivel ${i + 1} superado`)).toBeVisible({ timeout: 60_000 });
    await expect(page.getByRole("heading", { name: /^Conseguiste \d tarjetas$/ })).toBeVisible();
    await pulsar(page, seguir);
  }
  await expect(page.getByRole("button", { name: "Pinza de biopsia" })).toBeVisible();

  // Los niveles y sus tarjetas siguen ahí al volver.
  await page.goto("/mapa");
  await expect(page.getByRole("button", { name: "Ir al nivel 4" })).toBeVisible();
  await page.goto("/tarjetas");
  await expect(page.getByText("Supera el nivel 1")).toHaveCount(0);
  await expect(page.getByText("Supera el nivel 4").first()).toBeVisible();
  expect(errores).toEqual([]);
});

test("el teclado mueve al microbio, enciende la ureasa y pausa", async ({ page }) => {
  await page.goto("/mision/estomago");
  await pulsar(page, "Empezar el nivel 1");
  await pulsar(page, "Empezar");
  const antes = await partida(page);
  await page.keyboard.down("ArrowDown");
  await page.keyboard.down("Space");
  await expect.poll(async () => (await partida(page)).ureasaActiva).toBe(true);
  await expect.poll(async () => (await partida(page)).y).toBeLessThan(antes.y - 1);
  await page.keyboard.up("Space");
  await page.keyboard.up("ArrowDown");
  await expect.poll(async () => (await partida(page)).ureasaActiva).toBe(false);

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "En pausa" })).toBeFocused();
  const pausa = await partida(page);
  await page.waitForTimeout(400);
  expect((await partida(page)).y).toBe(pausa.y);

  // Reiniciar vuelve a explicar el nivel desde el principio.
  await pulsar(page, "Reiniciar el nivel");
  await expect(page.getByRole("dialog", { name: "El lago ácido" })).toBeVisible();
  expect((await partida(page)).y).toBeCloseTo(antes.y, 0);
});

test("el ratón nada y enciende la ureasa a la vez", async ({ page }) => {
  await page.goto("/mision/estomago");
  await page.getByRole("button", { name: "Empezar el nivel 1" }).click();
  await page.getByRole("button", { name: "Empezar", exact: true }).click();
  const antes = await partida(page);
  await page.mouse.move(640, 740);
  await page.mouse.down();
  await expect.poll(async () => (await partida(page)).y).toBeLessThan(antes.y - 1);
  await page.mouse.down({ button: "right" });
  await expect.poll(async () => (await partida(page)).ureasaActiva).toBe(true);
  await page.mouse.up({ button: "right" });
  await expect.poll(async () => (await partida(page)).ureasaActiva).toBe(false);
  const medio = await partida(page);
  await expect.poll(async () => (await partida(page)).y).toBeLessThan(medio.y - 1);
  await page.mouse.up();
});
