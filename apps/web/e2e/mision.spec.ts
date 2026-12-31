import { expect, test } from "@playwright/test";
import { acelerar, partida, pulsar, vigilarErrores } from "./ayuda";

test("la misión del estómago se completa entera con el teclado", async ({ page }) => {
  const errores = vigilarErrores(page);
  await page.goto("/mapa");
  await pulsar(page, "Entrar");
  await expect(page).toHaveURL(/mision\/estomago/, { timeout: 20_000 });

  await pulsar(page, "Entrar al estómago");
  await pulsar(page, "Ver demostración");
  await acelerar(page, 10);
  await expect(page.getByRole("heading", { name: "Colonizaste el estómago" })).toBeVisible({
    timeout: 60_000,
  });
  await pulsar(page, "Ir al laboratorio");

  await pulsar(page, "Biopsias gástricas");
  await pulsar(page, "Continuar");
  // Un error explica por qué y deja volver a elegir.
  await pulsar(page, "Siempre da un falso positivo");
  await expect(page.getByText("No es la mejor opción.")).toBeVisible();
  await pulsar(page, "Puede dar un falso negativo");
  await pulsar(page, "Continuar");
  await pulsar(page, "Colocar la biopsia");
  await pulsar(page, /^Positiva/);
  await pulsar(page, "Continuar");
  await pulsar(page, "Safranina");
  await expect(page.getByText("Ese paso no toca ahora.")).toBeVisible();
  for (const reactivo of ["Cristal violeta", "Lugol", "Alcohol-acetona", "Safranina"])
    await pulsar(page, reactivo);
  await pulsar(page, "Bacilos curvos, rosados");
  await pulsar(page, "Continuar");
  await pulsar(page, /Correlacionar con histología/);
  await pulsar(page, "Continuar");

  await expect(page.getByRole("heading", { name: "Tus armas te delataron" })).toBeVisible();
  // Fallaron la suspensión y el orden del Gram: 4 de 6.
  await expect(page.getByText("4 de 6")).toBeVisible();

  await pulsar(page, "Responder ahora");
  for (let i = 1; i <= 5; i++) {
    await expect(page.getByText(`${i} de 5`)).toBeVisible();
    await page.keyboard.press("1");
    await pulsar(page, /^(Continuar|Bien)$/);
  }
  await page.getByRole("link", { name: "Ver mi progreso" }).click();
  await expect(page.getByRole("cell", { name: "1 de 5 vistas" }).first()).toBeVisible();

  // Sigue ahí al recargar.
  await page.reload();
  await expect(page.getByRole("cell", { name: "1 de 5 vistas" }).first()).toBeVisible();
  await page.goto("/mapa");
  await expect(page.getByLabel("Misión completada")).toBeVisible();
  expect(errores).toEqual([]);
});

test("el teclado mueve al microbio, enciende la ureasa y pausa", async ({ page }) => {
  await page.goto("/mision/estomago");
  await pulsar(page, "Entrar al estómago");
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
});

test("el ratón nada y enciende la ureasa a la vez", async ({ page }) => {
  await page.goto("/mision/estomago");
  await page.getByRole("button", { name: "Entrar al estómago" }).click();
  await page.getByRole("button", { name: "Empezar" }).click();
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

test("borrar el progreso pide confirmación y lo borra", async ({ page }) => {
  await page.goto("/repaso");
  await page.keyboard.press("Tab");
  await expect(page.getByText(/^1 de \d+$/)).toBeVisible();
  await page.keyboard.press("1");
  await pulsar(page, /^(Continuar|Bien)$/);
  await page.goto("/progreso");
  await expect(page.getByRole("cell", { name: /^1 de \d+ vistas$/ }).first()).toBeVisible();
  await pulsar(page, "Borrar mi progreso");
  await pulsar(page, "Borrar progreso");
  await expect(page.getByRole("button", { name: "Borrar mi progreso" })).toBeDisabled();
  await page.reload();
  await expect(page.getByRole("cell", { name: /^1 de \d+ vistas$/ })).toHaveCount(0);
});
