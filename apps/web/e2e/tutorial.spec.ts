import { expect, test } from "@playwright/test";
import { vigilarErrores } from "./ayuda";

interface Placa {
  entradas: { current: { x: number; y: number; accion: boolean } };
  vista: {
    current: {
      estado: {
        leccion: string;
        tic: number;
        pos: { x: number; y: number };
        nutrientes: { x: number; y: number }[];
        tendencia: number;
      };
    };
  };
}

test("el tutorial se completa: nadar, soltar y seguir el gradiente", async ({ page }) => {
  const errores = vigilarErrores(page);
  await page.goto("/tutorial");
  await expect(page.getByRole("heading", { name: "Nada hasta la glucosa" })).toBeVisible();
  // Un robot escribe en los mandos lo que haría una persona.
  await page.evaluate(() => {
    const { entradas, vista } = (window as unknown as { __placa: Placa }).__placa;
    let ultimoGiro = 0;
    const mover = () => {
      const e = vista.current.estado;
      const [meta] = e.nutrientes;
      if (e.leccion === "nadar" && meta) {
        const dx = meta.x - e.pos.x;
        const dy = meta.y - e.pos.y;
        const l = Math.hypot(dx, dy) || 1;
        entradas.current = { x: dx / l, y: dy / l, accion: false };
      } else if (e.leccion === "inercia") {
        entradas.current = { x: e.tic % 150 < 70 ? 1 : 0, y: 0, accion: false };
      } else {
        // Tras girar, espera a leer la señal antes de decidir otra vez.
        const accion = e.tendencia <= 0.002 && e.tic - ultimoGiro > 40;
        if (accion) ultimoGiro = e.tic;
        entradas.current = { x: 0, y: 0, accion };
      }
      if (e.leccion !== "fin") requestAnimationFrame(mover);
    };
    mover();
  });
  await expect(page.getByRole("heading", { name: "Nada un poco y suelta" })).toBeVisible({
    timeout: 30_000,
  });
  await expect(page.getByRole("heading", { name: "Encuentra la fuente" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Eso es quimiotaxis" })).toBeVisible({
    timeout: 60_000,
  });
  await page.getByRole("link", { name: "Abrir el mapa" }).click();
  await expect(page.getByRole("heading", { name: "Estómago" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Hacer el tutorial" })).toHaveCount(0);
  expect(errores).toEqual([]);
});
