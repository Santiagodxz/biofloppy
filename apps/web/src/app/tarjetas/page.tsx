import type { Metadata } from "next";
import { Coleccion } from "@/features/tarjetas/Coleccion";
import { AvisoBorrador } from "@/ui/AvisoBorrador";
import { Cabecera } from "@/ui/Cabecera";

export const metadata: Metadata = { title: "Tarjetas" };

export default function Pagina() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Cabecera actual="/tarjetas" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-8 pb-16 sm:px-8">
        <Coleccion />
      </main>
      <AvisoBorrador className="mx-auto w-full max-w-6xl px-5 pb-8 sm:px-8" />
    </div>
  );
}
