import type { Route } from "next";
import Link from "next/link";

const ENLACES: { href: Route; texto: string }[] = [
  { href: "/mapa", texto: "Mapa" },
  { href: "/repaso", texto: "Repaso" },
  { href: "/progreso", texto: "Progreso" },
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

export function Cabecera({ actual }: { actual?: Route }) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-5 py-3 sm:gap-4 sm:px-8">
      <Marca />
      <nav aria-label="Principal">
        <ul className="flex items-center sm:gap-3">
          {ENLACES.map((e) => (
            <li key={e.href}>
              <Link
                href={e.href}
                aria-current={e.href === actual ? "page" : undefined}
                className="inline-flex min-h-11 items-center px-2 text-suave max-sm:text-[0.94rem] decoration-violeta decoration-2 underline-offset-8 transition-colors hover:text-texto aria-[current=page]:text-texto aria-[current=page]:underline sm:px-3"
              >
                {e.texto}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
