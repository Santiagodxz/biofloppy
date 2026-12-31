import type { Metadata } from "next";
import { CargarTutorial } from "@/features/placa/CargarTutorial";

export const metadata: Metadata = { title: "Tutorial" };

export default function Pagina() {
  return <CargarTutorial />;
}
