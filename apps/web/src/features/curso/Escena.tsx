import type { FiguraId, Tema } from "@biofloppy/content";
import type { CSSProperties, ReactNode } from "react";
import { COLOR_TEMA } from "@/features/tarjetas/colores";
import { Dibujo } from "@/features/tarjetas/Dibujo";

/** La ventana oscura donde pasa todo lo que se ve. Es igual en los dos temas. */
export function Escena({
  tema,
  className = "",
  children,
}: {
  tema: Tema;
  className?: string;
  children: ReactNode;
}) {
  const [luz, fondo] = COLOR_TEMA[tema];
  return (
    <div
      data-tema="oscuro"
      className={`escena relative aspect-[200/130] w-full overflow-hidden rounded-2xl ${className}`}
      style={{ "--luz": luz, "--hondo": fondo } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function Ilustracion({
  figura,
  tema,
  resuelto = false,
  nombres = true,
  className,
}: {
  figura: FiguraId;
  tema: Tema;
  resuelto?: boolean;
  nombres?: boolean;
  className?: string;
}) {
  return (
    <Escena tema={tema} className={className}>
      <Dibujo
        id={figura}
        resuelto={resuelto}
        nombres={nombres}
        className="absolute inset-0 size-full"
      />
    </Escena>
  );
}
