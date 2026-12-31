import type { Metadata } from "next";
import { Mapa } from "@/features/mapa/Mapa";

export const metadata: Metadata = { title: "Mapa del cuerpo" };

export default function Pagina() {
  return <Mapa />;
}
