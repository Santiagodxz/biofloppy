import { defineConfig, devices } from "@playwright/test";

const enCi = !!process.env.CI;
const PUERTO = 3217;

export default defineConfig({
  testDir: "e2e",
  timeout: 90_000,
  expect: { timeout: 15_000 },
  // Cada prueba abre su propia página: pueden repartirse entre procesos.
  fullyParallel: true,
  forbidOnly: enCi,
  retries: enCi ? 1 : 0,
  workers: enCi ? 1 : 3,
  reporter: enCi ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PUERTO}`,
    locale: "es-CO",
    trace: "retain-on-failure",
    // En local usa el Edge o Chrome instalado, sin descargar otro navegador.
    channel: enCi ? undefined : (process.env.NAVEGADOR ?? "msedge"),
    // WebGL por software: la CI no tiene tarjeta gráfica.
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
  },
  projects: [
    { name: "escritorio", use: { viewport: { width: 1280, height: 800 } }, testIgnore: /movil/ },
    {
      name: "movil",
      use: {
        ...devices["Pixel 7"],
        channel: enCi ? undefined : (process.env.NAVEGADOR ?? "msedge"),
      },
      testMatch: /(movil|accesibilidad)\.spec/,
    },
  ],
  webServer: {
    command: `pnpm build && pnpm start -p ${PUERTO}`,
    url: `http://localhost:${PUERTO}`,
    timeout: 180_000,
    reuseExistingServer: false,
    // Expone la partida en `window` para que las pruebas puedan leerla.
    env: { NEXT_PUBLIC_PRUEBAS: "1", NEXT_TELEMETRY_DISABLED: "1" },
  },
});
