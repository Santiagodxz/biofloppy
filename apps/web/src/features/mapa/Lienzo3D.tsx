"use client";

import { Suspense } from "react";
import { EscenaMapa } from "@/render/EscenaMapa";
import { Lienzo } from "@/render/Lienzo";

export default function Lienzo3D(props: Parameters<typeof EscenaMapa>[0]) {
  return (
    <Lienzo
      camara={{ position: [0.35, 0.35, 2.6], fov: 34, near: 0.005, far: 20 }}
      brillo={0.55}
      vineta={0.5}
      className="cursor-grab active:cursor-grabbing"
      sinWebgl={
        <p className="grid h-full place-items-center p-6 text-center text-suave">
          Tu navegador no muestra el cuerpo en 3D. Elige la región en la lista.
        </p>
      }
    >
      <Suspense fallback={null}>
        <EscenaMapa {...props} />
      </Suspense>
    </Lienzo>
  );
}
