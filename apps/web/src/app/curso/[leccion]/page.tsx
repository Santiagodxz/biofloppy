import { LECCIONES } from "@biofloppy/content";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VistaLeccion } from "@/features/curso/VistaLeccion";

export const dynamicParams = false;
export const generateStaticParams = () => LECCIONES.map((l) => ({ leccion: l.id }));

interface Props {
  params: Promise<{ leccion: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { leccion } = await params;
  const l = LECCIONES.find((x) => x.id === leccion);
  return { title: l?.titulo, description: l?.meta };
}

export default async function Pagina({ params }: Props) {
  const { leccion } = await params;
  if (!LECCIONES.some((l) => l.id === leccion)) notFound();
  return <VistaLeccion key={leccion} id={leccion} />;
}
