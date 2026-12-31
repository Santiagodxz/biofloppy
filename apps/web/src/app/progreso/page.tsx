import type { Metadata } from "next";
import { Panel } from "@/features/progreso/Panel";
import { Cabecera } from "@/ui/Cabecera";

export const metadata: Metadata = { title: "Progreso" };

export default function Pagina() {
  return (
    <div data-tema="claro" className="min-h-dvh bg-fondo text-texto">
      <Cabecera actual="/progreso" />
      <main className="mx-auto max-w-3xl px-5 pt-8 pb-20 sm:px-8">
        <Panel />
      </main>
    </div>
  );
}
