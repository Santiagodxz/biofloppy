import type { Metadata } from "next";
import { Mision } from "@/features/mision/Mision";

export const metadata: Metadata = { title: "Misión estómago" };

export default function Pagina() {
  return <Mision />;
}
