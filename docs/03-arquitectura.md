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
  CDN[Modelos y texturas<br/>Cloudflare R2] --> R
  DB1 <-->|sincroniza si hay cuenta| S[(Supabase<br/>Postgres y Auth)]
```

Cuatro ideas sostienen el diseño:

1. **La simulación no sabe que existe la pantalla.** Las reglas del juego son TypeScript puro, sin React ni Three.js. Se prueban en milisegundos y se puede cambiar el render sin tocarlas.
2. **El contenido son datos, no código.** Añadir un microbio o un caso es añadir un archivo validado.
3. **Primero local, luego en la nube.** Se puede jugar sin cuenta y sin conexión estable. La cuenta solo sincroniza.
4. **El aprendizaje se guarda como eventos.** Se registra qué pasó y se calcula lo demás. Si mejora el algoritmo, se recalcula el historial.

## Tecnologías

| Capa | Elección | Versión | Licencia |
|---|---|---|---|
| Entorno | Node.js LTS | 26.15 | MIT |
| Lenguaje | TypeScript en modo estricto | 7.1 | Apache-2.0 |
| Aplicación | Next.js con App Router | 16.5 | MIT |
| Interfaz | React | 19.3 | MIT |
| Estilos | Tailwind CSS | 4.3 | MIT |
| Animación de interfaz | Motion | 15.0 | MIT |
| 3D | Three.js con React Three Fiber y Drei | 0.188 / 9.8 / 10.7 | MIT |
| Postproceso | @react-three/postprocessing | 3.2 | MIT |
| Estado | Zustand | 5.1 | MIT |
| Validación | Zod | 4.6 | MIT |
| Repaso espaciado | ts-fsrs | 6.0 | MIT |
| Base local | Dexie (IndexedDB) | 4.4 | Apache-2.0 |
| Servidor | Supabase (Postgres, Auth, RLS) | cliente 2.121 | MIT |
| Monorepo | pnpm y Turborepo | 12.31 / 2.11 | MIT |
| Calidad | Biome, Vitest, Playwright | 2.6 / 5.1 / 1.66 | MIT / Apache-2.0 |

React Three Fiber 9.8 admite React desde 19 hasta antes de 19.4, así que React se fija en 19.3.

Por comprobar en la fase 0: que Next.js 16.5 compile bien con TypeScript 7 (su documentación solo pide 5.1 o superior) y que el hosting admita Node 26. Si algo falla, se baja a la versión anterior estable.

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
│     └─ src/
│        ├─ app/           rutas
│        ├─ features/      mapa, mision, laboratorio, repaso, panel
│        ├─ render/        escenas, shaders y personajes en R3F
│        └─ ui/            componentes y tokens de diseño
├─ packages/
│  ├─ sim/                 reglas del juego, sin dependencias de pantalla
│  ├─ learning/            FSRS, dominio y eventos
│  └─ content/             esquemas Zod, microbios, casos, preguntas, fuentes
├─ supabase/               migraciones y pruebas de permisos
├─ docs/
└─ .github/workflows/      integración continua
```

Solo hay tres paquetes porque son las tres partes que deben funcionar sin interfaz. No se crearán más hasta que haya un segundo uso real.

## Simulación

- Paso fijo de 60 por segundo, independiente de los cuadros que dibuje la pantalla.
- Azar con semilla: la misma semilla y las mismas entradas dan siempre el mismo resultado. Permite pruebas exactas y, más adelante, verificar puntajes en el servidor.
- Contrato mínimo: `step(estado, entradas) → { estado, eventos }`.
- Las fuerzas del nivel (flujo, acidez, células inmunes) se leen del contenido.

## Contenido

```ts
const Pregunta = z.object({
  id: z.string(),
  tema: z.enum(TEMAS),
  nivel: z.enum(["nivelacion", "fundamentos", "clinico"]),
  asm: z.array(z.number().int().min(1).max(29)),
  canal: z.enum(["juego", "laboratorio", "lectura"]),
  enunciado: z.string(),
  opciones: z.array(z.object({
    texto: z.string(),
    correcta: z.boolean(),
    porque: z.string(),
  })).min(2),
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

La compilación de producción **falla** si una pregunta publicada no tiene fuente, si un recurso gráfico no declara licencia o si la licencia no está en la lista permitida. La página de créditos se genera a partir de esos mismos datos.

## Motor de aprendizaje

- **Cuándo repasar:** FSRS calcula para cada tarjeta la probabilidad de recordarla y programa el repaso.
- **Dominio de un tema:** probabilidad media de recuerdo de sus tarjetas, multiplicada por la fracción del tema ya vista. Es explicable y no se infla por jugar mucho.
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
- Política de seguridad de contenido estricta. Sin rastreadores publicitarios.
- Las dependencias nuevas esperan unos días antes de adoptarse, para evitar versiones comprometidas.

## Rendimiento y accesibilidad

Metas propias, por comprobar en equipos reales:

| Medida | Meta |
|---|---|
| Portátil con gráficos integrados | 60 cuadros por segundo |
| Android de gama media | 30 o más |
| JavaScript de la portada | menos de 200 KB comprimidos |
| JavaScript del juego, cargado aparte | menos de 600 KB comprimidos |
| Modelos del mapa | menos de 3 MB |
| Partículas en móvil | 3.000 como punto de partida |

Hay tres niveles de calidad gráfica que se ajustan solos según el rendimiento medido.

Accesibilidad con WCAG 2.2 nivel AA como referencia: todo se maneja con teclado, controles reasignables, respeto a la preferencia de movimiento reducido, información nunca transmitida solo por color y modo estudio equivalente sin 3D.

## Hosting y costos

| Etapa | Servicios | Costo mensual |
|---|---|---|
| Desarrollo y piloto | Vercel Hobby, Supabase Free, R2 gratuito | 0 USD |
| Lanzamiento | Vercel Pro (20 por usuario) y Supabase Pro (desde 25) | desde 45 USD |

- [Vercel Hobby](https://vercel.com/legal/terms) solo permite uso personal o no comercial. Cobrar o monetizar exige pasar a Pro **antes**.
- [Supabase Free](https://supabase.com/pricing) incluye 500 MB y 50.000 usuarios activos al mes, pero **pausa el proyecto tras una semana sin actividad**.
- [Cloudflare R2](https://developers.cloudflare.com/r2/pricing/) no cobra por descargas, que es lo que más pesa en un juego con modelos 3D.

## Cómo crece

| Si pasa esto | Se hace esto |
|---|---|
| Más regiones y microbios | Archivos nuevos en `packages/content`. Cada región se descarga solo al entrar |
| Más usuarios | El juego corre en el navegador; el servidor solo recibe lotes de eventos |
| Docentes que editan | Editor web sobre los mismos esquemas |
| Otro idioma | Los textos ya están separados del código desde el primer día |
| Aplicación móvil | Instalable como PWA; luego, empaquetado para tiendas |
| Tablas de clasificación | Repetición de la partida en el servidor con la misma simulación |
