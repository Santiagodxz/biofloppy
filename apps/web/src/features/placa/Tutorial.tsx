"use client";

import { tarjetasDe } from "@biofloppy/content";
import {
  crearPlaca,
  type Entradas,
  type EventoPlaca,
  type Leccion,
  PASO,
  pasoPlaca,
} from "@biofloppy/sim";
import { useEffect, useMemo, useRef, useState } from "react";
import { Mandos } from "@/features/mision/Mandos";
import { useProgreso } from "@/features/progreso/progreso";
import { Botin } from "@/features/tarjetas/Botin";
import { EscenaPlaca, type VistaPlaca } from "@/render/EscenaPlaca";
import { Lienzo } from "@/render/Lienzo";
import { Enlace } from "@/ui/Boton";
import { Marca } from "@/ui/Cabecera";

const LECCIONES: Record<Leccion, { titulo: string; texto: string; dedo?: string }> = {
  nadar: {
    titulo: "Nada hasta la glucosa",
    texto: "Usa WASD, las flechas o mantén pulsado el ratón hacia donde quieras ir.",
    dedo: "Arrastra el pulgar hacia donde quieras ir.",
  },
  inercia: {
    titulo: "Nada un poco y suelta",
    texto:
      "Te detienes en seco. A tu escala el agua se siente espesa: la viscosidad le gana a la inercia y no hay impulso que conservar.",
  },
  gradiente: {
    titulo: "Encuentra la fuente sin verla",
    texto:
      "Ahora no puedes dirigir, como una bacteria real: solo avanzar o girar al azar. Si el brillo verde crece, vas bien. Si no crece, gira con espacio.",
    dedo: "Ahora no puedes dirigir, como una bacteria real: solo avanzar o girar al azar. Si el brillo verde crece, vas bien. Si no crece, toca Girar.",
  },
  fin: {
    titulo: "Eso es quimiotaxis",
    texto:
      "No calculaste la ruta. Comparaste la señal de ahora con la de hace un momento y cambiaste cuándo girar. Con eso basta para llegar.",
  },
};
const TARJETAS_PLACA = tarjetasDe("placa");
const ORDEN: Leccion[] = ["nadar", "inercia", "gradiente"];

export default function Tutorial() {
  const { registrar } = useProgreso();
  const [leccion, setLeccion] = useState<Leccion>("nadar");
  const [mejora, setMejora] = useState(false);
  const [tactil, setTactil] = useState(false);
  const juego = useMemo(() => {
    const estado = crearPlaca(Math.floor(Math.random() * 1e6) + 1);
    return {
      entradas: { current: { x: 0, y: 0, accion: false } as Entradas },
      vista: { current: { estado, x: 0, y: 0, px: 0, py: 0 } as VistaPlaca },
      previo: estado,
      resto: 0,
      reloj: 0,
    };
  }, []);
  const guardado = useRef(false);

  useEffect(() => setTactil(window.matchMedia("(pointer: coarse)").matches), []);
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_PRUEBAS === "1") Object.assign(window, { __placa: juego });
  }, [juego]);
  useEffect(() => {
    if (leccion !== "fin" || guardado.current) return;
    guardado.current = true;
    void registrar([{ tipo: "tutorial" }]);
  }, [leccion, registrar]);

  const avanzar = (dt: number) => {
    const v = juego.vista.current;
    juego.resto += dt;
    const eventos: EventoPlaca[] = [];
    while (juego.resto >= PASO) {
      juego.resto -= PASO;
      juego.previo = v.estado;
      const r = pasoPlaca(v.estado, juego.entradas.current);
      v.estado = r.estado;
      eventos.push(...r.eventos);
    }
    const k = juego.resto / PASO;
    v.x = juego.previo.pos.x + (v.estado.pos.x - juego.previo.pos.x) * k;
    v.y = juego.previo.pos.y + (v.estado.pos.y - juego.previo.pos.y) * k;
    for (const e of eventos) if (e.tipo === "leccion") setLeccion(e.leccion);
    juego.reloj += dt;
    if (juego.reloj > 0.15) {
      juego.reloj = 0;
      // Contra la pared no hay cambio: también es momento de girar.
      setMejora(v.estado.tendencia > 0.002);
    }
  };

  const l = LECCIONES[leccion];
  return (
    <section
      aria-label="Tutorial en la placa de Petri"
      data-tema="oscuro"
      className="fixed inset-0 overflow-hidden bg-fondo"
    >
      <Mandos
        entradas={juego.entradas}
        posicion={() => juego.vista.current}
        activo={leccion !== "fin"}
        accion={leccion === "gradiente" ? "Girar" : null}
      >
        <Lienzo
          camara={{ position: [0, 0, 34], fov: 40, far: 120 }}
          sinWebgl={
            <p className="grid h-full place-items-center p-6 text-center">
              Tu navegador no puede mostrar el tutorial 3D. El modo estudio tiene el mismo
              contenido.
            </p>
          }
        >
          <EscenaPlaca vista={juego.vista} avanzar={avanzar} />
        </Lienzo>
      </Mandos>
      <div className="pointer-events-none absolute inset-0 flex flex-col p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div className="pointer-events-auto">
            <Marca />
          </div>
          <Enlace href="/mapa" tono="texto" className="pointer-events-auto">
            {leccion === "fin" ? "Ir al mapa" : "Saltar"}
          </Enlace>
        </div>
        <div
          key={leccion}
          aria-live="polite"
          className={`aparecer mt-2 rounded-md bg-fondo/82 p-5 sm:mt-6 ${
            leccion === "fin" ? "pointer-events-auto max-w-3xl overflow-y-auto" : "max-w-md"
          }`}
        >
          {leccion !== "fin" && (
            <p className="dato mb-2 text-sm text-suave">
              {ORDEN.indexOf(leccion) + 1} de {ORDEN.length}
            </p>
          )}
          <h1 className="text-2xl font-bold sm:text-3xl">{l.titulo}</h1>
          <p className="mt-2 text-suave">{(tactil && l.dedo) || l.texto}</p>
          {leccion === "gradiente" && (
            <p className="mt-3 font-semibold" aria-hidden="true">
              Señal:{" "}
              <span className={mejora ? "text-malaquita" : "text-safranina"}>
                {mejora ? "sube, sigue" : "no mejora, gira"}
              </span>
            </p>
          )}
          {leccion === "fin" && (
            <>
              <p className="mt-4 mb-3 font-semibold">
                Conseguiste tus primeras {TARJETAS_PLACA.length} tarjetas. Tócalas para voltearlas.
              </p>
              <Botin tarjetas={TARJETAS_PLACA} />
              <div className="mt-2 flex flex-wrap gap-3">
                <Enlace href="/mision/estomago">Ir al nivel 1</Enlace>
                <Enlace href="/mapa" tono="borde">
                  Abrir el mapa
                </Enlace>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
