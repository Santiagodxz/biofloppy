import { expect, test } from "@playwright/test";
import { marcar, pulsar, unir, vigilarErrores } from "./ayuda";

test("el laboratorio y el cierre se completan enteros con el teclado", async ({ page }) => {
  const errores = vigilarErrores(page);
  await page.goto("/mision/estomago");
  await pulsar(page, "Ir directo al laboratorio");
  const siguientePaso = async () => {
    await pulsar(page, "Continuar");
    await expect(page.getByRole("heading", { name: /^Conseguiste \d tarjetas?$/ })).toBeVisible();
    await pulsar(page, /^Seguir/);
  };

  // Tomar la muestra de las dos zonas.
  await pulsar(page, "Pinza de biopsia");
  await pulsar(page, /^Antro/);
  await pulsar(page, /^Cuerpo/);
  await pulsar(page, /^Enviar/);
  await siguientePaso();

  // Encontrar el medicamento y decidir cuánto esperar. Quedarse corto se explica y se corrige.
  await pulsar(page, /omeprazol/);
  await page.locator("#espera").fill("9");
  await pulsar(page, "Comprobar");
  await expect(page.getByRole("button", { name: "Continuar" })).toHaveCount(0);
  await page.locator("#espera").fill("16");
  await pulsar(page, "Comprobar");
  await siguientePaso();

  // Ver la reacción y ordenar lo que pasó.
  // Con el segundo y el tercero cambiados, los otros se quedan y esos dos vuelven.
  await pulsar(page, "Colocar la biopsia");
  for (const paso of [
    "La biopsia aporta ureasa",
    "Se libera amoníaco",
    "La ureasa parte la urea",
    "Sube el pH",
    "El rojo de fenol vira a rosado",
  ])
    await pulsar(page, paso);
  await pulsar(page, "Comprobar");
  await expect(page.getByText("3 de 5 en su lugar.")).toBeVisible();
  for (const fijo of [/^La biopsia aporta/, /^Sube el pH/, /^El rojo de fenol/])
    await expect(page.getByRole("button", { name: fijo })).toBeDisabled();
  const banco = page.getByRole("list", { name: "Piezas por colocar" }).getByRole("button");
  await expect(banco).toHaveCount(2);
  for (const paso of ["La ureasa parte la urea", "Se libera amoníaco"]) await pulsar(page, paso);
  await expect(banco).toHaveCount(0);
  await pulsar(page, "Comprobar");
  await siguientePaso();

  // Cada reactivo dice qué hace y cuánto se deja.
  for (const [reactivo, hace, tiempo] of [
    ["Cristal violeta", "las tiñe de violeta", "Dejar 1 minuto"],
    ["Lugol", "forma un complejo grande", "Dejar 1 minuto"],
    ["Alcohol-acetona", "Les quita el violeta a las gramnegativas", "Dejar 10 segundos"],
    ["Safranina", "Tiñe de rosado", "Dejar 30 segundos"],
  ] as const) {
    const frasco = page.getByRole("button", { name: new RegExp(`^${reactivo}`) });
    await expect(frasco).toContainText(hace);
    await expect(frasco).toContainText(tiempo);
  }

  // Teñir, enfocar y describir. Un reactivo a destiempo avisa.
  await pulsar(page, /^Safranina/);
  await expect(page.getByText("Ese paso no toca ahora.")).toBeVisible();
  for (const reactivo of ["Cristal violeta", "Lugol", "Alcohol-acetona", "Safranina"])
    await pulsar(page, new RegExp(`^${reactivo}`));
  await page.locator("#micrometrico").fill("64");
  await pulsar(page, "Leer la lámina");
  await marcar(page, /Bacilos curvos/);
  await marcar(page, "Rosado");
  await marcar(page, "Negativo");
  await pulsar(page, "Anotar lectura");
  await siguientePaso();

  // Redactar y firmar el informe. Si falta una frase, no se puede firmar.
  for (const frase of [/^Ureasa rápida/, /bacilos gramneg/, /Correlacionar/])
    await pulsar(page, frase);
  await pulsar(page, "Firmar el informe");
  await expect(page.getByText("Falta una frase.")).toBeVisible();
  await pulsar(page, /compatibles/);
  await pulsar(page, "Firmar el informe");
  await pulsar(page, "Continuar");
  await pulsar(page, "Cerrar el caso");

  await expect(page.getByRole("heading", { name: "Tus armas te delataron" })).toBeVisible();
  await unir(page, [
    [/Encendiste/, /La ureasa rápida vira/],
    [/Nadaste/, /bacilos curvos/],
    [/membrana externa/, /El alcohol/],
    [/BabA/, /Estas pruebas/],
  ]);
  await pulsar(page, "Continuar");
  await expect(page.getByRole("heading", { name: "Caso cerrado" })).toBeVisible();
  // Fallaron la espera, el orden de la ureasa, el del Gram y la primera firma: 2 de 6.
  await expect(page.getByText("2 de 6")).toBeVisible();

  await pulsar(page, "Repasar ahora");
  const contador = page.getByText(/^\d+ de \d+$/);
  const total = Number((await contador.innerText()).split(" ")[2]);
  expect(total).toBeGreaterThan(1);
  for (let i = 1; i <= total; i++) {
    await expect(contador).toHaveText(`${i} de ${total}`);
    await page.keyboard.press("Space");
    await expect(page.getByText("¿La recordabas?")).toBeVisible();
    await page.keyboard.press("3");
  }
  await expect(
    page.getByRole("heading", { name: `Recordaste ${total} de ${total}` }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Ver mi progreso" }).click();
  const repasados = page.getByRole("cell", { name: /^[1-9]\d* de \d+ repasados$/ }).first();
  await expect(repasados).toBeVisible();
  await page.reload();
  await expect(repasados).toBeVisible();
  expect(errores).toEqual([]);
});
