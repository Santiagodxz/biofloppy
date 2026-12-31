# BioFloppy

Plataforma de aprendizaje de microbiología y bioanálisis en forma de juego. Recorres el cuerpo humano como un microorganismo y después, en el laboratorio, te toca identificarlo.

**Estado:** el curso de introducción está completo y la primera misión, el estómago con _Helicobacter pylori_, se juega de principio a fin. El contenido científico tiene fuentes, pero sigue como borrador hasta que lo revise una persona docente.

**Pruébala:** <https://santiagodxz.github.io/biofloppy/>

## La idea en una frase

Lo que haces como microbio en el cuerpo es la evidencia que luego interpretas como profesional en el laboratorio: si sobreviviste al estómago gracias a la ureasa, la prueba de ureasa será la que te delate.

## Qué hay hoy

- Curso de introducción desde cero: 8 módulos y 30 lecciones cortas, cada una con una práctica y una tarjeta. Incluye un glosario de 139 términos.
- Mapa 3D del cuerpo con nueve regiones. El estómago está abierto; las demás, en preparación.
- Tutorial en una placa de Petri: nado sin inercia y quimiotaxis.
- Recorrido por el estómago: ácido, moco, epitelio, ureasa y adhesión con BabA.
- Laboratorio del mismo caso: muestra, fase preanalítica, ureasa rápida, tinción de Gram e informe.
- Niveles explicados paso a paso, con ruta, consejo y flecha durante la partida.
- 57 tarjetas ilustradas que se ganan en el curso y jugando, con repaso espaciado y panel de dominio por tema.
- Tema oscuro, con botón para pasar al claro.
- Modo estudio en texto, sin 3D. Teclado, ratón y pantalla táctil.
- Sin cuenta: el progreso se guarda en el navegador y se puede descargar o borrar.

## Ejecutar en tu equipo

Hace falta [Node.js](https://nodejs.org) 24 o superior y [pnpm](https://pnpm.io/installation) 12.

```sh
pnpm install
pnpm dev
```

Abre <http://localhost:3000>.

| Comando            | Qué hace                                                        |
| ------------------ | --------------------------------------------------------------- |
| `pnpm check`       | Estilo, tipos y pruebas de las reglas, el contenido y el repaso |
| `pnpm e2e`         | Curso, misión, controles y accesibilidad en un navegador real   |
| `pnpm build`       | Compilación de producción                                       |
| `pnpm build:pages` | Versión estática para GitHub Pages, en `apps/web/out`           |

En Windows, `pnpm e2e` usa el Edge instalado. Para usar Chrome: `NAVEGADOR=chrome`.

## Cómo está organizado

| Carpeta             | Contenido                                                 |
| ------------------- | --------------------------------------------------------- |
| `apps/web`          | Aplicación Next.js: páginas, escenas 3D e interfaz        |
| `packages/sim`      | Reglas del juego, sin pantalla ni dependencias            |
| `packages/content`  | Curso, casos, tarjetas y fuentes, validados con Zod       |
| `packages/learning` | Repaso espaciado (FSRS), dominio y guardado local         |
| `tools/modelos`     | Genera el modelo 3D del cuerpo a partir de sus originales |

## Documentos

| Documento                                          | Qué responde                                                                                                        |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| [1. Investigación](docs/01-investigacion.md)       | Qué se estudia en la carrera, qué dice la evidencia sobre juegos educativos y qué fuentes se pueden usar legalmente |
| [2. Diseño del juego](docs/02-diseno-del-juego.md) | Personaje, mapa del cuerpo, mecánicas, laboratorio y sistema de aprendizaje                                         |
| [3. Arquitectura](docs/03-arquitectura.md)         | Tecnologías elegidas, por qué, y cómo encajan                                                                       |
| [4. Dirección visual](docs/04-direccion-visual.md) | Paleta, tipografía, estilo del mundo y del personaje                                                                |
| [5. Plan de trabajo](docs/05-plan.md)              | Fases, criterios de aceptación, riesgos y decisiones pendientes                                                     |

## Aviso

BioFloppy es material de estudio. No sirve para diagnosticar ni para tomar decisiones clínicas.
