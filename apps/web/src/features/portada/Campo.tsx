"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useMovimientoReducido } from "@/ui/useMovimientoReducido";

const Escena = dynamic(() => import("@/render/EscenaPortada"), { ssr: false });

/** Campo del microscopio. El 3D llega después de que la página ya se puede usar. */
export function Campo() {
  const reducido = useMovimientoReducido();
  const [cargar, setCargar] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setCargar(true), 250);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="absolute inset-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_42%_40%,#2c1658,#130a28_62%,#0b0714)] shadow-[0_0_0_10px_#171026,0_0_0_11px_#3a2d57,0_0_120px_-10px_#5b21b6]">
      {cargar && <Escena reducido={reducido} />}
    </div>
  );
}
