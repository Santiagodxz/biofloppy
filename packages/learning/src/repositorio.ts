import Dexie, { type Table } from "dexie";
import type { EventoAprendizaje } from "./eventos.ts";

/**
 * Dónde vive el progreso. Hoy, en el navegador. La versión con cuenta
 * implementará esta misma interfaz.
 */
export interface ProgressRepository {
  agregar(eventos: readonly EventoAprendizaje[]): Promise<void>;
  todos(): Promise<EventoAprendizaje[]>;
  borrarTodo(): Promise<void>;
}

class Base extends Dexie {
  eventos!: Table<EventoAprendizaje, string>;
  constructor(nombre: string) {
    super(nombre);
    this.version(1).stores({ eventos: "id, ocurrido, tipo" });
  }
}

export class RepositorioLocal implements ProgressRepository {
  readonly #base: Base;
  constructor(nombre = "biofloppy") {
    this.#base = new Base(nombre);
  }
  async agregar(eventos: readonly EventoAprendizaje[]) {
    // `put` con el mismo id sobrescribe: repetir el envío no duplica.
    await this.#base.eventos.bulkPut([...eventos]);
  }
  todos() {
    return this.#base.eventos.orderBy("ocurrido").toArray();
  }
  async borrarTodo() {
    await this.#base.eventos.clear();
  }
}

/** Respaldo cuando el navegador bloquea IndexedDB, por ejemplo en modo privado. */
export class RepositorioMemoria implements ProgressRepository {
  readonly #eventos = new Map<string, EventoAprendizaje>();
  async agregar(eventos: readonly EventoAprendizaje[]) {
    for (const e of eventos) this.#eventos.set(e.id, e);
  }
  async todos() {
    return [...this.#eventos.values()].sort((a, b) => a.ocurrido - b.ocurrido);
  }
  async borrarTodo() {
    this.#eventos.clear();
  }
}
