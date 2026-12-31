import { FlaskConical } from "lucide-react";

export function AvisoBorrador({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-start gap-2.5 text-sm text-suave ${className}`}>
      <FlaskConical className="mt-0.5 size-4 shrink-0 text-lugol" aria-hidden="true" />
      <span>
        Contenido en borrador. Tiene fuentes, pero aún no lo ha revisado una persona docente. No
        sirve para decisiones clínicas.
      </span>
    </p>
  );
}
