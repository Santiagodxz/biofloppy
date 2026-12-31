/** Dónde se guarda el tema elegido. */
export const CLAVE = "biofloppy-tema";

/**
 * Corre antes de pintar la página, para que quien eligió el tema claro no vea
 * un destello oscuro. Sin elección guardada, la plataforma es oscura.
 */
export const GUION_TEMA = `try{if(localStorage.getItem("${CLAVE}")==="claro")document.documentElement.dataset.tema="claro"}catch{}`;
