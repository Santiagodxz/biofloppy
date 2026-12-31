# 2. Diseño del juego

> Los datos biológicos de este documento son un borrador. Cada uno necesita una referencia y el visto bueno de un docente antes de publicarse.

## Concepto

**Floppy** es una bacteria comensal ficticia: un bacilo con flagelos largos y algo torpes. No es un patógeno. Vive en el intestino y trabaja para el laboratorio como sonda.

En cada región del cuerpo, Floppy **encarna** a un microorganismo real y adopta su forma, su movimiento y sus factores de virulencia. Quien juega aprende qué hace especial a ese microbio porque tiene que usarlo para sobrevivir.

Al terminar el recorrido, la perspectiva se invierte. Llega una muestra al laboratorio y quien juega pasa a ser el profesional que debe identificar al microbio que acaba de encarnar, o a uno parecido.

## El curso: primero, las bases

Antes del mapa hay un curso para quien no sabe nada del área. Es la entrada de la plataforma, pero **no cierra el mapa**: quien ya domina las bases puede ir directo al cuerpo, y la ficha del estómago en el mapa recomienda las lecciones que le ayudan.

| Módulo                        | Lecciones | De qué trata                                                        |
| ----------------------------- | --------- | ------------------------------------------------------------------- |
| 1. El mundo microbiano        | 4         | Qué es un microbio, su tamaño, dónde vive y quién lo estudia        |
| 2. La célula                  | 4         | Con núcleo y sin él, partes, tipos de pared y formas                |
| 3. Cómo viven y crecen        | 4         | Alimento, división, temperatura y resistencia                       |
| 4. Virus, hongos y parásitos  | 3         | Los otros grupos y cómo se buscan                                   |
| 5. Infección y defensas       | 3         | Transmisión, inmunidad, vacunas y antibióticos                      |
| 6. Trabajar en el laboratorio | 3         | Bioseguridad, esterilización y microscopio                          |
| 7. Descubrir un microbio      | 4         | Gram, cultivo, identificación y antibiograma                        |
| 8. Bioanálisis                | 5         | Muestra, sangre, otros líquidos, grupos y confianza en un resultado |

Cada lección sigue el mismo camino:

1. **Ideas.** De una en una, con un dibujo y frases cortas. Las palabras nuevas se definen ahí mismo y pasan al glosario.
2. **Práctica.** Se hace algo con las manos: clasificar, ordenar, unir, señalar o usar un simulador (microscopio, tinción, incubadora, centrífuga, antibiograma). Lo correcto se queda y lo incorrecto vuelve.
3. **Tarjeta.** Una por lección, que entra al repaso.

Las lecciones se pueden abrir en cualquier orden. El curso solo sugiere la siguiente.

## Ciclo de una misión

```mermaid
flowchart LR
  A[Caso clínico] --> B[Recorrido<br/>eres el microbio]
  B --> C[Toma de muestra]
  C --> D[Laboratorio<br/>eres el profesional]
  D --> E[Informe]
  E --> F[Retroalimentación<br/>con fuentes]
  F --> G[Repaso espaciado]
  G -.->|días después| G
  F --> H[Nueva zona del mapa]
```

1. **Caso clínico.** Un paciente, un motivo de consulta y una pregunta. Menos de un minuto.
2. **Recorrido.** De 1 a 3 minutos en el tejido. Los obstáculos son las defensas del cuerpo.
3. **Toma de muestra.** Elegir la muestra, el recipiente y el transporte correctos. Un error aquí daña los resultados siguientes, como en la vida real.
4. **Laboratorio.** Elegir las pruebas e interpretarlas. Cada prueba cuesta tiempo y reactivos, así que no sirve pedirlas todas.
5. **Informe.** Redactar el resultado con lo que se puede afirmar y lo que no.
6. **Retroalimentación.** Qué acertaste, qué no y por qué, con la fuente.
7. **Repaso.** Lo que fallaste vuelve en los días siguientes.

### Niveles de una misión

Una misión se divide en niveles cortos. Antes de cada uno, una pantalla dice qué hay que lograr, cómo se pasa y con qué tener cuidado. Durante la partida, un consejo cambia según la situación y una flecha señala hacia dónde ir. Al superarlo se ganan tarjetas y se abre el siguiente. La misma ruta se ve en el mapa y en la página de la misión.

| Nivel del estómago | Se pasa cuando                                     | Tarjetas |
| ------------------ | -------------------------------------------------- | -------- |
| 0. Placa de Petri  | Nadas, notas que no hay inercia y hallas la fuente | 3        |
| 1. El lago ácido   | Llegas a la capa de moco                           | 2        |
| 2. El moco         | Cruzas el gel hasta el epitelio                    | 4        |
| 3. El epitelio     | Te anclas a tres receptores Lewis b                | 2        |
| 4. El laboratorio  | Firmas el informe                                  | 16       |

### Tarjetas en lugar de cuestionarios

Lo aprendido se guarda en tarjetas ilustradas. El frente pregunta con un dibujo; el reverso muestra el dibujo resuelto, la explicación y la fuente. Se repasan volteándolas y diciendo si se recordaban, uniendo parejas y ordenando procesos. La opción múltiple es la excepción: como mucho una por cada cinco conceptos, y solo para comprobar lo que la persona dice que ya sabe.

En el laboratorio se actúa: tomar la biopsia, mover los días de espera, ordenar la reacción, teñir, enfocar y armar el informe. Un error explica por qué lo es y deja corregir.

### La conexión entre las dos mitades

Cada factor usado en el recorrido deja una pista para el laboratorio:

| En el recorrido                              | En el laboratorio                       |
| -------------------------------------------- | --------------------------------------- |
| La ureasa neutraliza el ácido a tu alrededor | La prueba de ureasa es positiva         |
| La cápsula evita que te fagociten            | Halo en tinta china o reacción capsular |
| La coagulasa te rodea de fibrina             | La prueba de coagulasa es positiva      |
| Fermentas lactosa para ganar energía         | Colonias rosadas en agar MacConkey      |

## Mapa del cuerpo

El mapa es un cuerpo en 3D que se puede girar. Las regiones se conectan por rutas biológicas: tubo digestivo, vías respiratorias, sangre y linfa.

| N.º | Región                    | Microbio                                                 | Mecánica central                                              | Laboratorio                                    | Materias                        |
| --- | ------------------------- | -------------------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------- | ------------------------------- |
| 0   | Placa de Petri (tutorial) | Floppy                                                   | Nadar sin inercia, alternar carrera y giro, seguir gradientes | Microscopio y tinción de Gram                  | Biología celular, bacteriología |
| 1   | **Estómago**              | _Helicobacter pylori_                                    | Gastar urea para neutralizar ácido y abrir paso en el moco    | Ureasa rápida, Gram, histología                | Bacteriología                   |
| 2   | Piel y heridas            | _Staphylococcus aureus_                                  | No nada: se divide en racimos y levanta barreras de fibrina   | Catalasa, coagulasa, hemólisis, antibiograma   | Bacteriología                   |
| 3   | Vías urinarias            | _Escherichia coli_ uropatógena                           | Anclarse con fimbrias mientras la orina arrastra              | Urocultivo, recuento, uroanálisis              | Bacteriología, uroanálisis      |
| 4   | Intestino                 | _Salmonella_, _Giardia_                                  | Competir por nutrientes e intercambiar plásmidos              | Coprocultivo, TSI, coproparasitológico         | Bacteriología, parasitología    |
| 5   | Pulmón                    | _Streptococcus pneumoniae_, _Mycobacterium tuberculosis_ | Resistir el barrido de los cilios y a los macrófagos          | Optoquina, solubilidad en bilis, Ziehl-Neelsen | Bacteriología                   |
| 6   | Sangre                    | _Plasmodium falciparum_                                  | Entrar en eritrocitos para esconderse del bazo                | Frotis y gota gruesa, hemograma, diferencial   | Hematología, parasitología      |
| 7   | Ganglio linfático         | Cambio de bando: diriges la defensa                      | Estrategia: elegir qué células y anticuerpos activar          | ELISA, aglutinación, grupos sanguíneos         | Inmunología, inmunohematología  |
| 8   | Hígado                    | Virus de la hepatitis B                                  | Completar el ciclo de replicación usando la célula            | Marcadores serológicos, transaminasas          | Virología, química clínica      |
| 9   | Sistema nervioso          | _Neisseria meningitidis_, _Cryptococcus neoformans_      | Cruzar la barrera hematoencefálica                            | Citoquímico de LCR, Gram, tinta china          | Bacteriología, micología        |

Se empieza por el **estómago**: un solo organismo, la conexión más clara entre mecánica y prueba, y un laboratorio corto. Sirve para comprobar si la idea funciona antes de construir el resto.

## Movimiento

A escala microscópica el agua se comporta como un líquido muy viscoso. Floppy se detiene en cuanto deja de nadar. Para avanzar alterna **carreras** rectas con **giros** que lo reorientan, y puede oler el gradiente de un nutriente para decidir cuándo girar.

Los microbios inmóviles se juegan distinto: el estafilococo avanza dividiéndose y el neumococo se deja llevar por el flujo.

## Progresión

| Sistema         | Qué es                                                                 | Para qué sirve                                     |
| --------------- | ---------------------------------------------------------------------- | -------------------------------------------------- |
| **Tarjetas**    | Conceptos ganados en el curso, en los niveles o desde el modo estudio  | Material de repaso                                 |
| **Cepario**     | Colección de microbios encarnados, con ficha técnica                   | Material de consulta y meta de colección           |
| **Plásmidos**   | Mejoras que se obtienen por conjugación, transformación o transducción | El árbol de habilidades enseña genética bacteriana |
| **Experiencia** | Puntos por jugar                                                       | Motivación                                         |
| **Dominio**     | Estimación de lo que recuerdas de cada tema                            | Medida real de aprendizaje                         |

Experiencia y dominio se muestran **separados**. Jugar mucho sube la experiencia; solo recordar sube el dominio.

Sin vidas que se agoten, sin castigo por no entrar un día y sin compras. Hay rachas semanales, no diarias.

## Niveles académicos

| Nivel       | Para quién                    | Contenido                                              |
| ----------- | ----------------------------- | ------------------------------------------------------ |
| Nivelación  | Quien va a empezar la carrera | Célula, microscopía, química básica, bioseguridad      |
| Fundamentos | Primeros semestres            | Estructura, metabolismo, genética, tinciones           |
| Clínico     | Semestres profesionales       | Identificación, antibiograma, casos con varias pruebas |

Una misma región se rejuega en los tres niveles con casos y pruebas diferentes.

## Modos

- **Curso**: las bases, en lecciones cortas con práctica.
- **Aventura**: el mapa y las misiones.
- **Laboratorio libre**: practicar cualquier técnica sin historia.
- **Repaso diario**: de 5 a 10 minutos con lo que toca repasar.
- **Examen**: preguntas mezcladas, con tiempo y sin ayudas.
- **Estudio**: el mismo contenido en texto e imágenes, sin 3D. Es también la alternativa accesible.

## Tipos de reto

Tinción paso a paso, identificación al microscopio, clave dicotómica, lectura de medios y pruebas bioquímicas, medición de halos, conteo de colonias, diferencial leucocitario, interpretación de marcadores serológicos, control de calidad con gráficas de Levey-Jennings, detección de errores preanalíticos y redacción de informe.

## Reglas del contenido

1. Cada pregunta y cada ficha lleva al menos una fuente.
2. Cada pregunta explica por qué las opciones incorrectas lo son.
3. Nada pasa a "publicado" sin revisión de una persona con formación en el área.
4. Los puntos de corte de antibiogramas indican norma, versión y año.
5. Los casos son ficticios. No se usan datos de pacientes reales.
6. No se incluyen protocolos para aumentar la virulencia ni para producir agentes peligrosos.
