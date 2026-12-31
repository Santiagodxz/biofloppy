"use client";

import { type Consejo, NIVEL } from "@biofloppy/sim";
import { CircleCheck, Info, Pause, TriangleAlert } from "lucide-react";
import { enFrase, NIVELES_MISION } from "@/features/niveles/niveles";
import { useHud } from "./partida";

function Barra({
  nombre,
  valor,
  color,
  alerta,
}: {
  nombre: string;
  valor: number;
  color: string;
  alerta: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="w-20 text-sm">{nombre}</span>
      <div className="h-2.5 w-24 overflow-hidden rounded-full bg-white/15 sm:w-40">
        <div
          className="h-full origin-left rounded-full transition-transform duration-150"
          style={{
            transform: `scaleX(${valor / 100})`,
            background: alerta ? "var(--safranina)" : color,
          }}
        />
      </div>
      <span className="dato w-8 text-right text-sm">{valor}</span>
    </div>
  );
}

/** Tira de papel indicador: del ámbar ácido al verde neutro. */
function PapelPh({ ph }: { ph: number }) {
  const p = Math.min(1, Math.max(0, (ph - 1) / 7));
  return (
    <div className="flex items-center gap-2.5">
      <span className="w-20 text-sm">pH</span>
      <div className="relative h-2.5 w-24 rounded-full bg-[linear-gradient(90deg,#ff5a3c,#f5b04c_38%,#d8d65a_55%,#34d3a6_80%,#2b9fb5)] sm:w-40">
        <div
          className="absolute top-1/2 h-5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_2px_#0b0714] transition-[left] duration-150"
          style={{ left: `${p * 100}%` }}
        />
      </div>
      <span className="dato w-8 text-right text-sm">{ph.toFixed(1)}</span>
    </div>
  );
}

/** Qué hacer ahora mismo. Una frase corta que se lee sin dejar de nadar. */
const CONSEJO: Record<Consejo, string> = {
  protegete: "Enciende la ureasa y baja",
  busca_urea: "Sigue la flecha y recoge urea",
  baja: "Baja hasta el moco",
  ablanda: "Mantén la ureasa: el gel se ablandará",
  espera: "Espera a que se apague el chorro",
  avanza: "Está fluido: baja",
  busca_receptor: "Sigue la flecha: dos triángulos rojos",
  adhierete: "Mantén la acción para anclarte",
  otro_receptor: "Sin triángulos no sirve: busca otro",
};

export function Hud({ alPausar }: { alPausar: () => void }) {
  const h = useHud();
  const n = NIVELES_MISION[h.tramo];
  const Icono =
    h.mensaje?.tono === "peligro"
      ? TriangleAlert
      : h.mensaje?.tono === "logro"
        ? CircleCheck
        : Info;
  const tono =
    h.mensaje?.tono === "peligro"
      ? "text-safranina"
      : h.mensaje?.tono === "logro"
        ? "text-malaquita"
        : "text-metileno";
  return (
    <div className="pointer-events-none absolute inset-0 p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1.5 rounded-md bg-fondo/72 px-3.5 py-3">
          <Barra
            nombre="Integridad"
            valor={h.integridad}
            color="var(--violeta)"
            alerta={h.integridad < 35}
          />
          <Barra nombre="Urea" valor={h.urea} color="var(--metileno)" alerta={h.urea < 15} />
          <PapelPh ph={h.ph} />
        </div>
        <button
          type="button"
          onClick={alPausar}
          aria-label="Pausar"
          className="pointer-events-auto grid size-12 shrink-0 place-items-center rounded-md bg-fondo/72 hover:bg-panel-alto"
        >
          <Pause className="size-5" aria-hidden="true" />
        </button>
      </div>
      <div className="mt-3 w-fit rounded-md bg-fondo/72 px-3.5 py-2 md:absolute md:top-5 md:left-1/2 md:mt-0 md:-translate-x-1/2 md:text-center">
        <p className="text-sm text-lugol">
          Nivel {n?.numero} de {NIVELES_MISION.length}: {enFrase(n?.nombre ?? "")}
          {h.tramo === 2 && (
            <span className="dato text-texto">
              {" "}
              {h.anclados}/{NIVEL.anclajesNecesarios}
            </span>
          )}
        </p>
        <p className="font-semibold">{CONSEJO[h.consejo]}</p>
      </div>
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-5 h-[34vh] w-1.5 -translate-y-1/2 rounded-full bg-[linear-gradient(#f5b04c_0_32%,#8b5cf6_32%_88%,#ff6b9a_88%)] opacity-80"
      >
        <div
          className="absolute left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-3 border-white bg-fondo transition-[top] duration-150"
          style={{ top: `${h.hondura * 100}%` }}
        />
      </div>
      <div
        aria-live="polite"
        className="absolute inset-x-4 bottom-36 flex justify-center sm:bottom-10 sm:px-36"
      >
        {h.mensaje && (
          <p
            key={h.mensaje.id}
            className="aparecer flex max-w-xl items-start gap-3 rounded-md bg-fondo/88 px-4 py-3"
          >
            <Icono className={`mt-0.5 size-5 shrink-0 ${tono}`} aria-hidden="true" />
            {h.mensaje.texto}
          </p>
        )}
      </div>
    </div>
  );
}
