import type { Metadata } from "next";
import { Repaso } from "@/features/repaso/Repaso";
import { AvisoBorrador } from "@/ui/AvisoBorrador";
import { Cabecera } from "@/ui/Cabecera";

export const metadata: Metadata = { title: "Repaso" };

export default function Pagina() {
  return (
    <div data-tema="claro" className="flex min-h-dvh flex-col bg-fondo text-texto">
      <Cabecera actual="/repaso" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pt-8 pb-16 sm:px-8">
        <Repaso />
      </main>
      <AvisoBorrador className="mx-auto w-full max-w-3xl px-5 pb-8 sm:px-8" />
    </div>
  );
}
