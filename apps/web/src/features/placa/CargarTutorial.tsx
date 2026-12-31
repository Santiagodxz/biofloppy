"use client";

import dynamic from "next/dynamic";

export const CargarTutorial = dynamic(() => import("./Tutorial"), {
  ssr: false,
  loading: () => (
    <p role="status" className="grid min-h-dvh place-items-center text-suave">
      Preparando la placa…
    </p>
  ),
});
