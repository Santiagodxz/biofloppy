import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { GUION_TEMA } from "@/ui/guion-tema";
import "./globals.css";

const titulo = localFont({
  src: "../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  variable: "--fuente-titulo",
  weight: "200 800",
});
const texto = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2",
      style: "normal",
      weight: "200 800",
    },
    {
      path: "../../node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-italic.woff2",
      style: "italic",
      weight: "200 800",
    },
  ],
  variable: "--fuente-texto",
});
const dato = localFont({
  src: "../../node_modules/@fontsource-variable/atkinson-hyperlegible-mono/files/atkinson-hyperlegible-mono-latin-wght-normal.woff2",
  variable: "--fuente-dato",
  // Sin la letra de relleno ajustada: agrandaba los signos que le faltan, como µ.
  adjustFontFallback: false,
  weight: "200 800",
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "BioFloppy: recorre el cuerpo como un microbio", template: "%s | BioFloppy" },
  description:
    "Juego de microbiología y bioanálisis para estudiantes universitarios. Sobrevive como una bacteria real y luego identifícala en el laboratorio.",
};

export const viewport: Viewport = {
  themeColor: "#0b0714",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function Raiz({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      data-tema="oscuro"
      // El guion puede cambiar el tema antes de que React llegue.
      suppressHydrationWarning
      className={`${titulo.variable} ${texto.variable} ${dato.variable}`}
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: texto fijo, sin datos de nadie */}
        <script dangerouslySetInnerHTML={{ __html: GUION_TEMA }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
