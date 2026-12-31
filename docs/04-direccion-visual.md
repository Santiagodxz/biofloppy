# 4. Dirección visual

## Idea: microscopía viva

El mundo se ve como una muestra bajo el microscopio de fluorescencia: fondo casi negro, membranas translúcidas con luz en el borde y profundidad de campo muy corta. Las ilustraciones y las escenas 3D son esa ventana al microscopio.

Toda la plataforma es oscura por defecto. Un botón del encabezado la cambia a clara, como un portaobjetos con mucho espacio, y la elección se recuerda. Las escenas y las ilustraciones quedan oscuras en los dos temas: el microscopio no cambia porque se encienda la luz de la sala.

Se descartó el estilo habitual de aplicaciones educativas (formas infladas, colores de juguete, tipografía infantil) porque el público es universitario.

## Paleta: los colores de las tinciones

Cada color viene de un reactivo real y significa siempre lo mismo.

| Reactivo           | Papel en la interfaz                   | Sobre oscuro | Sobre claro |
| ------------------ | -------------------------------------- | ------------ | ----------- |
| Cristal violeta    | Marca, acción principal, Gram positivo | `#A78BFA`    | `#5B21B6`   |
| Safranina          | Peligro, error, Gram negativo          | `#FF6B9A`    | `#B8174F`   |
| Lugol              | Atención, recompensa                   | `#F5B04C`    | `#8A5200`   |
| Verde de malaquita | Acierto, dominio                       | `#34D3A6`    | `#0B6B52`   |
| Azul de metileno   | Información, enlaces                   | `#5BB8F5`    | `#0B5C94`   |

| Neutros          | Oscuro    | Claro     |
| ---------------- | --------- | --------- |
| Fondo            | `#0B0714` | `#FAF8FD` |
| Panel            | `#171026` | `#FFFFFF` |
| Texto            | `#F3EEFB` | `#1C1230` |
| Texto secundario | `#B3A6CC` | `#5D5175` |

Todas las combinaciones de texto con fondo y panel se calcularon y superan 6:1. El mínimo exigido es 4,5:1.

La safranina cumple dos papeles, error y Gram negativo. Para que no se confundan, los errores llevan siempre ícono y texto, y los resultados de Gram siempre su etiqueta.

## Tipografía

| Uso             | Fuente                     | Motivo                                                  |
| --------------- | -------------------------- | ------------------------------------------------------- |
| Títulos         | Bricolage Grotesque        | Carácter propio sin perder seriedad                     |
| Texto           | Atkinson Hyperlegible Next | Diseñada para máxima legibilidad y **con cursiva real** |
| Datos y valores | Atkinson Hyperlegible Mono | Distingue bien 0/O y 1/l en resultados                  |

La cursiva no es un detalle: los nombres de especies se escriben en cursiva (_Escherichia coli_). Space Grotesk se descartó por no tenerla. Un nombre científico en un título usa la fuente de texto.

Tamaño base de 16 px, interlineado de 1,5 y líneas de 65 caracteres como máximo.

## Floppy

- Bacilo violeta translúcido con el nucleoide visible dentro.
- Flagelos largos que reaccionan con retraso al movimiento: de ahí su torpeza y su nombre.
- Dos ojos sencillos. Expresa con la forma del cuerpo, no con texto.
- Al encarnar otro microbio cambia forma, color de Gram y movimiento, pero conserva los ojos.

Se construye con geometría y shaders, sin imágenes dibujadas. Eso permite deformarlo, dividirlo y cambiarle la superficie en tiempo real.

## El mundo

| Región           | Ambiente                                                        |
| ---------------- | --------------------------------------------------------------- |
| Estómago         | Pliegues húmedos, ácido ámbar, moco en capas, epitelio en corte |
| Piel             | Escamas gigantes, fibras de colágeno, luz cálida                |
| Vías urinarias   | Corriente constante, paredes plegadas                           |
| Intestino        | Bosque de vellosidades, mucha vida alrededor                    |
| Pulmón           | Alvéolos como cúpulas, cilios en oleada                         |
| Sangre           | Río de eritrocitos en rojo profundo                             |
| Ganglio          | Arquitectura ordenada, luz verde azulada                        |
| Hígado           | Hexágonos repetidos, tonos cobrizos                             |
| Sistema nervioso | Azul muy oscuro, destellos eléctricos                           |

### El estómago por dentro

- **Lago:** pliegues gástricos con relieve real, rayos de luz y redes de luz que se mueven.
- **Moco:** fibras de mucina en tres profundidades. La ureasa las aparta y deja un borde brillante donde el gel se deshace.
- **Epitelio:** un corte histológico, con células columnares, núcleo en la base, mucina en el ápice y capilares.
- **Moléculas:** urea y glucosa como modelos moleculares, con sus colores habituales. Los receptores usan los símbolos SNFG de los azúcares; la fucosa es un triángulo rojo con la punta hacia arriba.
- **Escala:** donde aparece una barra de medida, los tamaños la respetan.

## Movimiento

- Un único momento espectacular por pantalla. El principal es el **zoom desde el cuerpo hasta la célula**, que une el mapa con la misión.
- La interfaz responde rápido y sin rebotes. El rebote queda para lo orgánico.
- Con movimiento reducido, el zoom se convierte en un fundido y se apagan balanceo y partículas.

## Tarjetas

Proporción 5:7 y color según la materia. El dibujo va siempre sobre fondo oscuro; el texto sigue el tema elegido. Las que faltan muestran su dibujo desenfocado y la lección o el nivel que las da.

## Figuras del curso

Las dibuja el código, en SVG, con las mismas piezas de las tarjetas: bacterias, tubos, frascos, placas y células. Reglas:

- Una idea por figura, con las etiquetas junto a lo que nombran.
- Cada materia tiene su resplandor de fondo. Los reactivos conservan su color real.
- Donde hay una barra de medida, los tamaños la respetan. Si no, la figura es un esquema.

## Reglas de interfaz

1. Íconos en SVG de una sola familia. Sin emojis.
2. Áreas táctiles de 44 × 44 px como mínimo.
3. Foco de teclado siempre visible.
4. Durante el recorrido se muestran como máximo cuatro datos: energía, amenaza, objetivo y habilidad.
5. Gráficos del panel con etiquetas directas y tabla equivalente.
6. Las micrografías reales nunca se recolorean y siempre muestran aumento, tinción y crédito.
