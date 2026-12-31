import { expect, test } from "@playwright/test";
import { partida } from "./ayuda";

test("con el dedo se nada y se usa la ureasa", async ({ page }) => {
  await page.goto("/mision/estomago");
  await page.getByRole("button", { name: "Empezar el nivel 1" }).tap();
  await expect(page.getByText("Arrastra el pulgar")).toBeVisible();
  await page.getByRole("button", { name: "Empezar", exact: true }).tap();
  const antes = await partida(page);
  const cdp = await page.context().newCDPSession(page);
  const tocar = (type: "touchStart" | "touchMove" | "touchEnd", puntos: [number, number][]) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: puntos.map(([x, y], id) => ({ x, y, id })),
    });
  await tocar("touchStart", [[120, 600]]);
  await tocar("touchMove", [[120, 660]]);
  await expect.poll(async () => (await partida(page)).y).toBeLessThan(antes.y - 1);

  // Segundo dedo en el botón, sin soltar la palanca.
  const caja = await page.getByRole("button", { name: "Ureasa" }).boundingBox();
  if (!caja) throw new Error("No está el botón de acción");
  const boton: [number, number] = [caja.x + caja.width / 2, caja.y + caja.height / 2];
  await tocar("touchStart", [[120, 660], boton]);
  await expect.poll(async () => (await partida(page)).ureasaActiva).toBe(true);
  await tocar("touchEnd", []);
  await expect.poll(async () => (await partida(page)).ureasaActiva).toBe(false);
});
