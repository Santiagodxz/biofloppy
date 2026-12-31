import type { NextConfig } from "next";

const desarrollo = process.env.NODE_ENV === "development";

// GitHub Pages sirve archivos sueltos desde https://<cuenta>.github.io/biofloppy/.
const pages = process.env.PAGES === "1";
const rutaBase = pages ? "/biofloppy" : "";

// Sin nonce, Next necesita scripts en línea. Se cambiará a nonces cuando haya
// cuentas y las páginas se rendericen en el servidor.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${desarrollo ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' blob: data:${desarrollo ? " ws:" : ""}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

// Pages no permite configurar cabeceras: solo valen con servidor propio.
const cabeceras: NextConfig["headers"] = async () => [
  {
    source: "/:path*",
    headers: [
      { key: "Content-Security-Policy", value: csp },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ],
  },
];

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  typedRoutes: true,
  transpilePackages: ["@biofloppy/content", "@biofloppy/learning", "@biofloppy/sim", "three"],
  env: { NEXT_PUBLIC_RUTA_BASE: rutaBase },
  ...(pages
    ? { output: "export", basePath: rutaBase, trailingSlash: true }
    : { headers: cabeceras }),
};

export default config;
