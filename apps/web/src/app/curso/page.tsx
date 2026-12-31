import type { Metadata } from "next";
import { Indice } from "@/features/curso/Indice";
import { AvisoBorrador } from "@/ui/AvisoBorrador";
import { Cabecera } from "@/ui/Cabecera";

export const metadata: Metadata = {
  title: "Curso de introducción",
  description: "Microbiología y bioanálisis desde cero, en 30 lecciones cortas con prácticas.",
};

export default function Pagina() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Cabecera actual="/curso" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-8 pb-16 sm:px-8 sm:pt-12">
        <Indice />
      </main>
      <AvisoBorrador className="mx-auto w-full max-w-6xl px-5 pb-8 sm:px-8" />
    </div>
  );
}
