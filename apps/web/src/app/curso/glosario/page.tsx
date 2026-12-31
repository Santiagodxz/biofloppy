import type { Metadata } from "next";
import { Glosario } from "@/features/curso/Glosario";
import { AvisoBorrador } from "@/ui/AvisoBorrador";
import { Cabecera } from "@/ui/Cabecera";

export const metadata: Metadata = { title: "Glosario" };

export default function Pagina() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Cabecera actual="/curso" />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 pt-8 pb-16 sm:px-8">
        <h1 className="font-bold text-4xl sm:text-5xl">Glosario</h1>
        <p className="mt-3 max-w-prose text-lg text-suave">
          Las palabras nuevas del curso, explicadas en una frase.
        </p>
        <Glosario />
      </main>
      <AvisoBorrador className="mx-auto w-full max-w-4xl px-5 pb-8 sm:px-8" />
    </div>
  );
}
