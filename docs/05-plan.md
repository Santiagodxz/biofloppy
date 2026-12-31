# 5. Plan de trabajo

Las fases van en orden de riesgo: primero lo que puede hacer fracasar la idea. Cada una termina en algo que se puede abrir y probar.

```mermaid
flowchart LR
  F0[0. Cimientos] --> F1[1. Misión estómago]
  F1 --> P{¿Funciona<br/>la idea?}
  P -->|sí| F2[2. Laboratorio completo]
  P -->|no| F1
  F2 --> F3[3. Cuentas]
  F3 --> F4[4. Más regiones]
  F4 --> F5[5. Docentes]
  F5 --> F6[6. Lanzamiento]
```

## Fase 0. Cimientos

- Instalar Node.js LTS y crear el monorepo.
- Tokens de diseño, tipografías y componentes básicos.
- Integración continua: tipos, estilo, pruebas y validación de contenido.
- Comprobar las compatibilidades pendientes de la arquitectura.

**Lista cuando:** el proyecto arranca con un comando, la integración continua pasa en GitHub y los commits aparecen a nombre de Santiagodxz sin coautores.

## Fase 1. Misión estómago

La experiencia completa, en pequeño y con calidad final:

- Portada.
- Mapa 3D del cuerpo con el estómago activo. El atlas 3D elegido no lista un estómago ni un esófago, así que se modelan con código. La silueta sale de la piel del atlas, suavizada para que sea neutra.
- Zoom del cuerpo a la célula.
- Tutorial en la placa de Petri.
- Recorrido con _Helicobacter pylori_ y la mecánica de la ureasa.
- Laboratorio corto: muestra, ureasa rápida y tinción de Gram.
- Retroalimentación y repaso espaciado con unas 20 preguntas.
- Progreso guardado en el navegador, sin cuenta.

**Lista cuando:**

- Se completa de principio a fin con teclado, con ratón y con el dedo.
- Cumple las metas de rendimiento en un portátil y en un Android reales.
- Cinco estudiantes la juegan sin ayuda y, al terminar, al menos cuatro explican por qué la ureasa permite sobrevivir y cómo se detecta.

Si ese último punto falla, se corrige la mecánica antes de seguir.

**Estado al 30 de diciembre de 2026:** construida. Se completa con teclado y se probaron los controles con ratón y táctiles en un navegador. Cumple la meta de rendimiento en un portátil.

**Ampliación del 31 de diciembre de 2026:** niveles explicados con ruta, consejo y flecha; 27 tarjetas ilustradas; laboratorio con actividades manuales en lugar de opciones; y gráficos nuevos en las cuatro escenas.

**Curso de introducción, 31 de diciembre de 2026:** 8 módulos y 30 lecciones desde cero, cada una con práctica y tarjeta; glosario de 139 términos; 57 tarjetas en total; tema oscuro por defecto con cambio a claro.

Faltan tres cosas que necesitan personas y equipos reales:

- Probarla en un Android de gama media.
- Observar a cinco estudiantes jugándola sin ayuda.
- Que una persona docente revise el contenido. Hasta entonces, todas las pantallas lo muestran como borrador.

## Fase 2. Laboratorio completo

- Microscopio con enfoque, aumentos e imágenes reales con licencia.
- Tinciones paso a paso, medios de cultivo, pruebas bioquímicas y antibiograma.
- Regiones: piel y vías urinarias.
- Cepario y laboratorio libre.

**Lista cuando:** un docente resuelve un caso completo y confirma que el orden y los resultados son correctos.

## Fase 3. Cuentas y progreso

- Registro, sincronización entre dispositivos y migración del progreso de invitado.
- Panel de dominio por materia.
- Exportar y borrar los datos.

**Lista cuando:** pasan las pruebas de permisos, y jugar sin conexión y reconectar no pierde ni duplica nada.

## Fase 4. Más regiones

Orden: intestino, sangre, pulmón, ganglio, hígado, sistema nervioso. Cubren parasitología, hematología, inmunología, virología, química clínica y micología. Cada región se publica por separado cuando su contenido está aprobado.

## Fase 5. Docentes

- Cursos con código de acceso, tareas y avance del grupo.
- Modo examen.
- Editor de contenido para revisores.

## Fase 6. Lanzamiento

- Auditoría de accesibilidad, seguridad y rendimiento.
- Instalable como aplicación.
- Política de datos revisada.
- Piloto con un curso real: examen antes y después, comparando lo aprendido por canal.

## Riesgos

| Riesgo                                                    | Cómo se controla                                                               |
| --------------------------------------------------------- | ------------------------------------------------------------------------------ |
| **Errores científicos.** El más grave: enseñar algo falso | Fuente obligatoria y aprobación de un docente. Sin eso, no se publica          |
| Que sea bonito pero no enseñe                             | La fase 1 se evalúa por lo que se aprende, no por cómo se ve                   |
| Que sea un examen disfrazado                              | La mecánica usa el concepto; se repasa con tarjetas y casi sin opción múltiple |
| Rendimiento en equipos modestos                           | Metas desde la fase 1, calidad ajustable y modo estudio                        |
| Licencias                                                 | Lista de licencias permitidas y verificación automática                        |
| Alcance demasiado grande                                  | Una región terminada antes de empezar la siguiente                             |
| Datos de menores                                          | Modo invitado y datos mínimos                                                  |

## Cómo se trabaja

- Rama `main` siempre funcional. Cada cambio va en su rama y entra por pull request.
- Commits a nombre de Santiagodxz, sin coautores automáticos.
- Una tarea está terminada cuando pasa las pruebas y se vio funcionando en el navegador.

## Decisiones pendientes

| Decisión                             | Cuándo hace falta                  | Qué se asume mientras tanto                                     |
| ------------------------------------ | ---------------------------------- | --------------------------------------------------------------- |
| Quién revisa el contenido científico | Antes de publicar la fase 1        | Todo queda como borrador                                        |
| Si habrá uso comercial               | Antes del lanzamiento              | Que sí: solo se usan licencias que lo permitan                  |
| Licencia del repositorio             | Cuando se quieran aportes externos | Derechos reservados. El código es visible, pero no reutilizable |
| Plan de estudios de referencia       | Fase 2                             | Las materias comunes de los cuatro planes leídos                |
