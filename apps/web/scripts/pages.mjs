// Compila la versión estática para GitHub Pages en `out/`.
import { spawnSync } from "node:child_process";
import { readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, sep } from "node:path";

const web = join(import.meta.dirname, "..");
const salida = join(web, "out");
const next = createRequire(import.meta.url).resolve("next/dist/bin/next");

const { status } = spawnSync(process.execPath, [next, "build"], {
  cwd: web,
  stdio: "inherit",
  env: { ...process.env, PAGES: "1" },
});
if (status !== 0) process.exit(status ?? 1);

// En Windows, Next guarda la precarga en carpetas (`__next.curso/__PAGE__.txt`),
// pero el navegador la pide con puntos (`__next.curso.__PAGE__.txt`).
const carpetas = readdirSync(salida, { recursive: true, withFileTypes: true })
  .filter((e) => e.isDirectory() && e.name.startsWith("__next."))
  .map((e) => join(e.parentPath, e.name));
for (const carpeta of carpetas) {
  const padre = dirname(carpeta);
  for (const e of readdirSync(carpeta, { recursive: true, withFileTypes: true })) {
    if (!e.isFile()) continue;
    const ruta = join(e.parentPath, e.name);
    renameSync(ruta, join(padre, relative(padre, ruta).split(sep).join(".")));
  }
  rmSync(carpeta, { recursive: true });
}

// Sin esto, Pages ignora los archivos que empiezan con guion bajo.
writeFileSync(join(salida, ".nojekyll"), "");
