"use client";

import {
  type Consejo,
  consejoEstomago,
  crearEstomago,
  type Entradas,
  type EstadoEstomago,
  type EventoEstomago,
  NIVEL,
  PASO,
  PH_CIERRE_UREI,
  pasoEstomago,
  pilotoEstomago,
  type Tramo,
} from "@biofloppy/sim";
import { create } from "zustand";
import type { VistaEstomago } from "@/render/EscenaEstomago";

export type Accion = "ureasa" | "cerrado" | "adherir";

export interface Mensaje {
  id: number;
  texto: string;
  tono: "info" | "peligro" | "logro";
}

/** Lo que se ve en pantalla. Se actualiza unas diez veces por segundo. */
interface Hud {
  integridad: number;
  urea: number;
  ph: number;
  tramo: Tramo;
  consejo: Consejo;
  hondura: number;
  anclados: number;
  accion: Accion;
  mensaje: Mensaje | null;
}

const HUD_INICIAL: Hud = {
  integridad: 100,
  urea: 70,
  ph: 1.8,
  tramo: 0,
  consejo: "baja",
  hondura: 0,
  anclados: 0,
  accion: "ureasa",
  mensaje: null,
};

export const useHud = create<Hud>(() => HUD_INICIAL);

type Texto = Omit<Mensaje, "id">;

const MENSAJES: {
  [T in EventoEstomago["tipo"]]?: (e: Extract<EventoEstomago, { tipo: T }>) => Texto | null;
} = {
  ureasa: () => ({
    texto: "La ureasa convierte urea en amoníaco y sube el pH a tu alrededor.",
    tono: "info",
  }),
  atrapado: () => ({
    texto: "El moco ácido te atrapa. Mantén la ureasa encendida y se volverá fluido.",
    tono: "peligro",
  }),
  urea_agotada: () => ({
    texto: "Sin urea no hay amoníaco. Recoge las moléculas azules.",
    tono: "peligro",
  }),
  canal_acido: () => ({
    texto: "Un canal de ácido. Cruza cuando se apague o enciende la ureasa.",
    tono: "peligro",
  }),
  canal_cerrado: () => ({
    texto: "UreI está cerrado: el pH ya es casi neutro y no entra urea.",
    tono: "info",
  }),
  receptor_incorrecto: () => ({
    texto: "BabA no reconoce este receptor: le faltan las dos fucosas.",
    tono: "peligro",
  }),
  anclaje: ({ total }) => ({
    texto: `Anclaje ${total} de ${NIVEL.anclajesNecesarios}. BabA se unió a Lewis b.`,
    tono: "logro",
  }),
  lisis: () => ({
    texto: "Lisis: el ácido rompió la membrana. Vuelves al último punto seguro.",
    tono: "peligro",
  }),
};

/** Segundos que deben pasar antes de repetir un mismo aviso. */
const ESPERA: Partial<Record<EventoEstomago["tipo"], number>> = {
  ureasa: 9999,
  canal_acido: 14,
  atrapado: 12,
  canal_cerrado: 12,
};

export class Partida {
  readonly entradas: { current: Entradas } = { current: { x: 0, y: 0, accion: false } };
  readonly vista: { current: VistaEstomago };
  pausada = true;
  demostracion = false;
  velocidad = 1;
  /** Se llama al superar un nivel. La partida queda en pausa. */
  alSuperar: (tramo: Tramo) => void = () => {};
  #previo: EstadoEstomago;
  #resto = 0;
  #hud = 0;
  #mensajes = 0;
  #ultimo = new Map<string, number>();
  #expira = 0;
  #candidato: { consejo: Consejo; desde: number } = { consejo: "baja", desde: 0 };

  constructor(semilla: number, tramo: Tramo = 0) {
    const estado = crearEstomago(semilla, tramo);
    this.#previo = estado;
    this.vista = { current: { estado, x: estado.pos.x, y: estado.pos.y, golpe: 0, px: 0, py: 0 } };
  }

  /** Deja el panel como al empezar. */
  reiniciarHud() {
    useHud.setState({ ...HUD_INICIAL, tramo: this.vista.current.estado.tramo });
  }

  avanzar = (dt: number) => {
    const v = this.vista.current;
    if (this.pausada || v.estado.terminado) return;
    this.#resto += dt * this.velocidad;
    while (this.#resto >= PASO) {
      this.#resto -= PASO;
      this.#previo = v.estado;
      const entradas = this.demostracion ? pilotoEstomago(v.estado) : this.entradas.current;
      const r = pasoEstomago(v.estado, entradas);
      v.estado = r.estado;
      let superado: Tramo | null = null;
      for (const e of r.eventos) {
        this.#avisar(e);
        if (e.tipo === "tramo_superado") superado = e.tramo;
      }
      if (superado !== null) {
        this.pausada = true;
        this.#resto = 0;
        useHud.setState({ mensaje: null });
        this.alSuperar(superado);
        break;
      }
    }
    const k = this.#resto / PASO;
    const { pos } = v.estado;
    const salto = Math.abs(pos.y - this.#previo.pos.y) > 2;
    v.x = salto ? pos.x : this.#previo.pos.x + (pos.x - this.#previo.pos.x) * k;
    v.y = salto ? pos.y : this.#previo.pos.y + (pos.y - this.#previo.pos.y) * k;
    this.#hud += dt;
    if (this.#hud > 0.1) {
      this.#hud = 0;
      this.#publicar();
    }
  };

  #avisar(e: EventoEstomago) {
    if (e.tipo === "canal_acido" || e.tipo === "lisis") this.vista.current.golpe = 1;
    const t = this.vista.current.estado.tic * PASO;
    const ultimo = this.#ultimo.get(e.tipo);
    if (ultimo !== undefined && t - ultimo < (ESPERA[e.tipo] ?? 0)) return;
    // Cada mensaje recibe exactamente el evento de su tipo.
    const texto = (MENSAJES[e.tipo] as ((x: EventoEstomago) => Texto | null) | undefined)?.(e);
    if (!texto) return;
    this.#ultimo.set(e.tipo, t);
    this.#expira = t + 5.5;
    useHud.setState({ mensaje: { ...texto, id: ++this.#mensajes } });
  }

  #publicar() {
    const e = this.vista.current.estado;
    const total = NIVEL.fondo + 4;
    // Un consejo nuevo espera un poco: si parpadea, no se alcanza a leer.
    const consejo = consejoEstomago(e);
    const t = e.tic * PASO;
    if (consejo !== this.#candidato.consejo) this.#candidato = { consejo, desde: t };
    const firme = t - this.#candidato.desde > (consejo === "espera" ? 0.1 : 0.7);
    useHud.setState((h) => ({
      integridad: Math.round(e.integridad),
      urea: Math.round(e.urea),
      ph: Math.round(e.phLocal * 10) / 10,
      tramo: e.tramo,
      consejo: firme ? consejo : h.consejo,
      hondura: Math.min(1, Math.round((e.pos.y / total) * 100) / 100),
      anclados: e.anclados.length,
      accion:
        e.receptorCerca !== null ? "adherir" : e.phMedio < PH_CIERRE_UREI ? "ureasa" : "cerrado",
      mensaje: e.tic * PASO > this.#expira ? null : h.mensaje,
    }));
  }
}
