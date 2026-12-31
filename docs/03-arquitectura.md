# 3. Arquitectura tecnológica

Versiones consultadas en el registro de npm y en nodejs.org el 30 de diciembre de 2026.

## Vista general

```mermaid
flowchart TB
  subgraph Navegador
    UI[Interfaz<br/>Next.js y React]
    R[Render 3D<br/>React Three Fiber]
    SIM[Simulación<br/>TypeScript puro]
    L[Motor de aprendizaje<br/>FSRS y dominio]
    DB1[(IndexedDB<br/>progreso local)]
    UI --> R
    R -->|lee estado| SIM
    UI --> L
    SIM -->|eventos| L
    L --> DB1
  end
  C[Paquete de contenido<br/>validado al compilar] --> UI
  C --> SIM
  CDN[Modelos y texturas] --> R
  DB1 <-->|sincroniza si hay cuenta| S[(Supabase<br/>Postgres y Auth)]
```

Cuatro ideas sostienen el diseño:

1. **La simulación no sabe que existe la pantalla.** Las reglas del juego son TypeScript puro, sin React ni Three.js. Se prueban en milisegundos y se puede cambiar el render sin tocarlas.
2. **El contenido son datos, no código.** Añadir un microbio o un caso es añadir un archivo validado.
3. **Primero local, luego en la nube.** Se puede jugar sin cuenta y sin conexión estable. La cuenta solo sincroniza.
4. **El aprendizaje se guarda como eventos.** Se registra qué pasó y se calcula lo demás. Si mejora el algoritmo, se recalcula el historial.

## Tecnologías

| Capa             | Elección                              | Versión            | Licencia         |
| ---------------- | ------------------------------------- | ------------------ | ---------------- |
| Entorno          | Node.js LTS (24 o superior)           | 26.15              | MIT              |
| Lenguaje         | TypeScript en modo estricto           | 7.1                | Apache-2.0       |
| Aplicación       | Next.js con App Router                | 16.5               | MIT              |
| Interfaz         | React                                 | 19.3               | MIT              |
| Estilos          | Tailwind CSS                          | 4.3                | MIT              |
| 3D               | Three.js con React Three Fiber y Drei | 0.187 / 9.8 / 10.7 | MIT              |
| Postproceso      | @react-three/postprocessing           | 3.2                | MIT              |
| Estado           | Zustand                               | 5.1                | MIT              |
| Validación       | Zod                                   | 4.6                | MIT              |
| Repaso espaciado | ts-fsrs                               | 6.0                | MIT              |
| Base local       | Dexie (IndexedDB)                     | 4.4                | Apache-2.0       |
| Servidor         | Supabase (Postgres, Auth, RLS)        | cliente 2.121      | MIT              |
| Monorepo         | pnpm y Turborepo                      | 12.31 / 2.11       | MIT              |
| Calidad          | Biome, Vitest, Playwright             | 2.6 / 5.1 / 1.66   | MIT / Apache-2.0 |

React Three Fiber 9.8 admite React desde 19 hasta antes de 19.4, así que React se fija en 19.3.

Comprobado en la fase 0: Next.js 16.5 compila con TypeScript 7. Three.js se queda en 0.187 porque la biblioteca de postproceso aún no admite 0.188. Las animaciones de la interfaz se hacen con CSS, así que no hizo falta Motion. Falta comprobar que el hosting admita Node 26; el proyecto también funciona con Node 24.

## Decisiones y alternativas

### Three.js en vez de Phaser

[Phaser 4](https://github.com/phaserjs/phaser/releases) es estable y excelente para 2D. Se eligió Three.js por tres motivos:

- El mapa del cuerpo necesita 3D. Con Phaser habría que mantener dos motores.
- Phaser depende de dibujos hechos a mano. En Three.js las células, membranas y flagelos se generan con geometría y shaders, y se animan sin límite de cuadros.
- El aspecto de microscopía (luz de borde, profundidad de campo, partículas) es natural en 3D.

El costo es más exigencia gráfica. Se controla con el presupuesto de rendimiento de más abajo.

El juego se ve en 3D pero **se juega en un plano**. Así los controles son sencillos y funcionan con el dedo.

### WebGL 2 como base

Three.js ya ofrece un render WebGPU con respaldo en WebGL 2, pero no se encontró una guía oficial de 2026 para usarlo con React Three Fiber. Se empieza en WebGL 2, que funciona en más equipos, y se reevalúa después de la fase 2.

### Sin motor de física

A la escala de una bacteria no hay inercia, así que un motor de cuerpos rígidos resolvería un problema que no existe. Bastan velocidad directa, campos de flujo y colisiones entre círculos. Además, el conector de Rapier para React no se actualiza desde noviembre de 2025.

### Supabase en vez de un servidor propio

Incluye base de datos, autenticación y permisos por fila, y sigue siendo Postgres estándar: se puede migrar. El código accede a los datos a través de una interfaz propia, `ProgressRepository`, con una versión local y otra remota.

### Contenido en el repositorio en vez de un CMS

Cada cambio queda con autor, revisión e historial. Cuando haya docentes que editen sin usar Git, se añade un editor web sobre los mismos esquemas.

## Estructura del repositorio

```text
biofloppy/
├─ apps/
│  └─ web/                 Next.js: páginas, HUD, mapa, laboratorio, panel
│     ├─ e2e/              pruebas en navegador
│     ├─ public/modelos/   modelo 3D del cuerpo
│     └─ src/
│        ├─ app/           rutas
│        ├─ features/      curso, mapa, placa, mision, laboratorio, repaso, progreso
│        ├─ render/        escenas, shaders y personajes en R3F
│        └─ ui/            componentes y tokens de diseño
├─ packages/
│  ├─ sim/                 reglas del juego, sin dependencias de pantalla
│  ├─ learning/            FSRS, dominio y eventos
│  └─ content/             esquemas Zod, curso, microbios, casos, tarjetas, fuentes
├─ tools/
│  └─ modelos/             convierte los modelos anatómicos originales
├─ supabase/               fase 3: migraciones y pruebas de permisos
├─ docs/
└─ .github/workflows/      integración continua
```

Solo hay tres paquetes porque son las tres partes que deben funcionar sin interfaz. No se crearán más hasta que haya un segundo uso real.

## Simulación

- Paso fijo de 60 por segundo, independiente de los cuadros que dibuje la pantalla.
- Azar con semilla: la misma semilla y las mismas entradas dan siempre el mismo resultado. Permite pruebas exactas y, más adelante, verificar puntajes en el servidor.
- Contrato mínimo: `paso(estado, entradas) → { estado, eventos }`.
- Un piloto automático juega 60 niveles en las pruebas y comprueba que todos se pueden ganar. Es el mismo que muestra la demostración.

## Contenido

```ts
const Pregunta = z.object({
  id: z.string(),
  tema: z.enum(TEMAS),
  nivel: z.enum(["nivelacion", "fundamentos", "clinico"]),
  asm: z.array(z.number().int().min(1).max(29)),
  canal: z.enum(["juego", "laboratorio", "lectura"]),
  enunciado: z.string(),
  opciones: z
    .array(
      z.object({
        texto: z.string(),
        correcta: z.boolean(),
        porque: z.string(),
      }),
    )
    .min(2),
  fuentes: z.array(FuenteId).min(1),
  revision: z.discriminatedUnion("estado", [
    z.object({ estado: z.literal("borrador") }),
    z.object({
      estado: z.literal("aprobado"),
      revisor: z.string(),
      fecha: z.iso.date(),
    }),
  ]),
});
```

### El curso

Un módulo es un archivo de `packages/content/src/curso/`. Cada lección trae sus ideas, sus términos, su práctica y su tarjeta, así que añadir una no exige tocar la interfaz. La práctica es una unión discriminada: `clasificar`, `ordenar`, `emparejar`, `senalar` o `simulador`. Solo un simulador nuevo necesita un componente, en `features/curso/simuladores/`.

Las figuras se nombran desde el contenido y se dibujan en SVG con código. TypeScript no compila si falta una.

| Ruta               | Qué muestra                       |
| ------------------ | --------------------------------- |
| `/curso`           | Los ocho módulos y el avance      |
| `/curso/[leccion]` | Una lección, generada al compilar |
| `/curso/glosario`  | Todos los términos, con buscador  |

### Reglas que se comprueban solas

Las pruebas **fallan** si una pregunta no tiene fuente, si un recurso gráfico no declara licencia o si la licencia no está en la lista permitida. La página de créditos se genera a partir de esos mismos datos.

## Tema oscuro y claro

El oscuro es el predeterminado. La elección se guarda en el navegador y un guion mínimo la aplica antes de pintar, para que no haya destello. Los colores son variables CSS bajo `[data-tema]`: una zona puede fijar el suyo, y así las escenas y las ilustraciones quedan oscuras en ambos temas.

## Motor de aprendizaje

- **Con qué actividad:** `armarSesion` reparte los conceptos del día entre voltear, unir y ordenar. La opción múltiple aparece como mucho cada cinco.
- **Cuándo repasar:** FSRS-7 calcula para cada tarjeta la probabilidad de recordarla y programa el repaso.
- **Dominio de un tema:** probabilidad media de recuerdo de sus tarjetas, multiplicada por la fracción del tema ya vista. Una respuesta fallada vale cero hasta que se acierta. Es explicable y no se infla por jugar mucho.
- **Medición:** cada pregunta registra el canal donde se enseñó. Permite comparar lo aprendido jugando con lo aprendido leyendo.

## Datos en el servidor

```mermaid
erDiagram
  PERFIL ||--o{ EVENTO_APRENDIZAJE : genera
  PERFIL ||--o{ TARJETA : repasa
  PERFIL ||--o{ PARTIDA : juega
  PERFIL ||--o{ MIEMBRO : pertenece
  CURSO ||--o{ MIEMBRO : agrupa
  CURSO ||--o{ TAREA : asigna
  PERFIL {
    uuid id
    text alias
    text nivel
  }
  EVENTO_APRENDIZAJE {
    uuid id
    text pregunta_id
    bool acierto
    timestamptz ocurrido_en
  }
  TARJETA {
    text pregunta_id
    jsonb estado_fsrs
    timestamptz vence_en
  }
  PARTIDA {
    text mision_id
    bigint semilla
    int puntaje
  }
  CURSO {
    uuid id
    text codigo
  }
  MIEMBRO {
    text rol
  }
  TAREA {
    text mision_id
    timestamptz fecha_limite
  }
```

- Los eventos solo se añaden, nunca se editan. El navegador genera su identificador, así que reenviar uno tras perder la conexión no lo duplica.
- Cada tabla tiene permisos por fila: cada quien ve lo suyo y el docente ve a los miembros de su curso. Esos permisos tienen pruebas automáticas.

## Seguridad y privacidad

- El modo invitado no envía datos personales.
- La cuenta pide correo y alias. No pide nombre real, documento ni fecha de nacimiento.
- Exportar y borrar la cuenta desde el perfil.
- Ninguna clave privada en el navegador ni en el repositorio.
- Política de seguridad de contenido: solo se cargan archivos propios. Permite scripts en línea, que Next.js necesita en páginas estáticas; se cerrará con las cuentas. Sin rastreadores publicitarios.
- Las dependencias nuevas esperan unos días antes de adoptarse, para evitar versiones comprometidas.

## Rendimiento y accesibilidad

Metas propias. Medidas el 30 de diciembre de 2026 en un portátil con gráficos AMD integrados y servidor local; falta un Android real:

| Medida                            | Meta                        | Medido      |
| --------------------------------- | --------------------------- | ----------- |
| Portátil con gráficos integrados  | 60 cuadros por segundo      | De 56 a 66  |
| Android de gama media             | 30 o más                    | Sin medir   |
| JavaScript de la portada          | menos de 200 KB comprimidos | 146 KB      |
| JavaScript del 3D, cargado aparte | menos de 600 KB comprimidos | Unos 400 KB |
| Modelos del mapa                  | menos de 3 MB               | 345 KB      |

Hay tres niveles de calidad gráfica que se ajustan solos según el rendimiento medido.

El ruido de los tejidos se calcula una sola vez, al abrir la escena, y se guarda en dos texturas que se repiten (`render/texturas.ts`). Los shaders las leen en lugar de calcularlo en cada píxel. Los bordes se suavizan con FXAA: en una gráfica integrada AMD a 1440 × 860, el multimuestreo costaba unos 7 ms por cuadro y sin él la escena se mantiene cerca de 60 cuadros por segundo. Si el equipo no llega a 56, el juego dibuja menos píxeles y los amplía.

Accesibilidad con WCAG 2.2 nivel AA como referencia: todo se maneja con teclado, respeto a la preferencia de movimiento reducido, información nunca transmitida solo por color y modo estudio equivalente sin 3D. Una prueba automática (`pnpm e2e`) revisa todas las pantallas. Los controles reasignables quedan para la fase 2.

## Hosting y costos

| Etapa               | Servicios                                             | Costo mensual |
| ------------------- | ----------------------------------------------------- | ------------- |
| Desarrollo y piloto | Vercel Hobby, Supabase Free, R2 gratuito              | 0 USD         |
| Lanzamiento         | Vercel Pro (20 por usuario) y Supabase Pro (desde 25) | desde 45 USD  |

- Mientras no haya cuentas, la versión de prueba está en [GitHub Pages](https://santiagodxz.github.io/biofloppy/), gratis. Son los archivos de `pnpm build:pages`, subidos a la rama `gh-pages`. Pages no permite cabeceras propias, así que esa versión va sin la política de seguridad de contenido.
- [Vercel Hobby](https://vercel.com/legal/terms) solo permite uso personal o no comercial. Cobrar o monetizar exige pasar a Pro **antes**.
- [Supabase Free](https://supabase.com/pricing) incluye 500 MB y 50.000 usuarios activos al mes, pero **pausa el proyecto tras una semana sin actividad**.
- [Cloudflare R2](https://developers.cloudflare.com/r2/pricing/) no cobra por descargas. Por ahora no hace falta: el único modelo pesa 345 KB y se sirve con la aplicación.

## Cómo crece

| Si pasa esto             | Se hace esto                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------ |
| Más regiones y microbios | Archivos nuevos en `packages/content`. Cada región se descarga solo al entrar        |
| Más usuarios             | El juego corre en el navegador; el servidor solo recibe lotes de eventos             |
| Docentes que editan      | Editor web sobre los mismos esquemas                                                 |
| Otro idioma              | El contenido ya está separado del código; faltaría separar los textos de la interfaz |
| Aplicación móvil         | Instalable como PWA; luego, empaquetado para tiendas                                 |
| Tablas de clasificación  | Repetición de la partida en el servidor con la misma simulación                      |
