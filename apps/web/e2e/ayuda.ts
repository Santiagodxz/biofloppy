import { expect, type Locator, type Page } from "@playwright/test";

/** La parte de la partida que leen las pruebas. Ver `Recorrido.tsx`. */
interface Ventana {
  __biofloppy: {
    partida: {
      velocidad: number;
      vista: {
        current: {
          estado: { pos: { x: number; y: number }; ureasaActiva: boolean; terminado: boolean };
        };
      };
    };
  };
}

export const partida = (pagina: Page) =>
  pagina.evaluate(() => {
    const { pos, ureasaActiva, terminado } = (window as unknown as Ventana).__biofloppy.partida
      .vista.current.estado;
    return { x: pos.x, y: pos.y, ureasaActiva, terminado };
  });

export const acelerar = (pagina: Page, velocidad: number) =>
  pagina.evaluate((v) => {
    (window as unknown as Ventana).__biofloppy.partida.velocidad = v;
  }, velocidad);

/** Falla si la página registra un error o lanza una excepción. */
export function vigilarErrores(pagina: Page): string[] {
  const errores: string[] = [];
  pagina.on("pageerror", (e) => errores.push(e.message));
  pagina.on("console", (m) => {
    if (m.type() === "error") errores.push(m.text());
  });
  return errores;
}

/** Activa un botón solo con el teclado: foco y Enter. */
export async function pulsar(pagina: Page, nombre: string | RegExp) {
  const boton = pagina.getByRole("button", { name: nombre }).first();
  await expect(boton).toBeEnabled();
  await boton.focus();
  await pagina.keyboard.press("Enter");
}

/** Marca una opción de un grupo solo con el teclado. */
export async function marcar(pagina: Page, nombre: string | RegExp) {
  const opcion = pagina.getByRole("radio", { name: nombre });
  await opcion.focus();
  await pagina.keyboard.press("Space");
  await expect(opcion).toBeChecked();
}

/** Une cada pareja: primero la columna izquierda, después la derecha. */
export async function unir(pagina: Page, parejas: readonly (readonly [RegExp, RegExp])[]) {
  for (const [a, b] of parejas) {
    await pulsar(pagina, a);
    await pulsar(pagina, b);
  }
}

export async function sinDesborde(pagina: Page) {
  const { ancho, vista } = await pagina.evaluate(() => ({
    ancho: document.documentElement.scrollWidth,
    vista: document.documentElement.clientWidth,
  }));
  expect(ancho).toBeLessThanOrEqual(vista);
}

/** Falla si un panel se sale por los lados de la pantalla. */
export async function cabeEnPantalla(pagina: Page, panel: Locator) {
  const caja = await panel.boundingBox();
  const ancho = pagina.viewportSize()?.width ?? 0;
  expect(caja).not.toBeNull();
  expect(caja?.x ?? -1).toBeGreaterThanOrEqual(0);
  expect((caja?.x ?? 0) + (caja?.width ?? 0)).toBeLessThanOrEqual(ancho);
}
