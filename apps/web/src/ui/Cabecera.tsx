import { BookOpen, ChartNoAxesColumn, GalleryHorizontalEnd, PersonStanding } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { BotonTema } from "./BotonTema";

const ENLACES: { href: Route; texto: string; Icono: typeof BookOpen }[] = [
  { href: "/curso", texto: "Curso", Icono: BookOpen },
  { href: "/mapa", texto: "Mapa", Icono: PersonStanding },
  { href: "/tarjetas", texto: "Tarjetas", Icono: GalleryHorizontalEnd },
  { href: "/progreso", texto: "Progreso", Icono: ChartNoAxesColumn },
];

export function Marca() {
  return (
    <Link
      href="/"
      className="inline-flex min-h-11 items-center gap-2.5 font-titulo text-xl font-bold tracking-tight"
    >
      <svg viewBox="0 0 44 28" className="h-6 w-auto" aria-hidden="true">
        <path
          d="M1 21c4-5 6 2 10-3M1 13c4-5 6 2 10-3"
          fill="none"
          stroke="var(--violeta)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="10"
          y="5"
          width="32"
          height="18"
          rx="9"
          fill="#6d28d9"
          stroke="var(--violeta)"
          strokeWidth="2"
        />
        <circle cx="29" cy="12" r="3.2" fill="#fff" />
        <circle cx="36" cy="12" r="3.2" fill="#fff" />
        <circle cx="30" cy="12.4" r="1.4" fill="#0b0714" />
        <circle cx="37" cy="12.4" r="1.4" fill="#0b0714" />
      </svg>
      <span className="max-[359px]:sr-only">BioFloppy</span>
    </Link>
  );
}

/** Marca, secciones y tema. En el teléfono las secciones van en una barra inferior. */
export function Cabecera({ actual }: { actual?: Route }) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center gap-4 px-5 py-3 sm:px-8">
      <Marca />
      <nav
        aria-label="Principal"
        className="barra z-10 max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:border-linea max-sm:border-t max-sm:bg-panel max-sm:pb-[env(safe-area-inset-bottom)] sm:ml-auto"
      >
        <ul className="grid grid-cols-4 sm:flex sm:items-center sm:gap-2">
          {ENLACES.map(({ href, texto, Icono }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={href === actual ? "page" : undefined}
                className="flex min-h-11 items-center justify-center text-suave transition-colors hover:text-texto aria-[current=page]:text-texto max-sm:min-h-17 max-sm:flex-col max-sm:gap-1 max-sm:text-[0.82rem] max-sm:aria-[current=page]:text-violeta sm:px-3 sm:decoration-2 sm:decoration-violeta sm:underline-offset-8 sm:aria-[current=page]:underline"
              >
                <Icono className="size-5.5 sm:hidden" aria-hidden="true" />
                {texto}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <BotonTema className="max-sm:ml-auto" />
    </header>
  );
}
