# Patrones de Diego Haz y Ariakit

Diego Haz construye [Ariakit](https://ariakit.com), una librería de componentes React sin estilos, y publica un detalle de interfaz cada vez, con su CSS y su aritmética: en [X](https://x.com/diegohaz), [Threads](https://www.threads.com/@diegohaz), [Instagram](https://www.instagram.com/ariakitjs), [CodePen](https://codepen.io/diegohaz) y [newsletter.ariakit.com](https://newsletter.ariakit.com). Ha anunciado una colección de instrucciones y recetas de código para estos patrones, reutilizable por agentes y accesible por MCP, así que una skill de solo prompts es la mitad débil de la idea. Este archivo reúne lo público, con sus números, y enlaza una receta ejecutable o una comprobación para cada punto.

Léelo como material, no como librería de componentes. Nada aquí es una dependencia y ningún patrón trae paleta: sus demos son superficies oscuras en `oklch()` que pertenecen a sus demos.

## Catálogo

| # | Patrón | El fallo que quita | El número que recordar | Receta o comprobación |
| --- | --- | --- | --- | --- |
| 1 | Relleno óptico | el mismo `padding` deja más aire sobre las letras que a los lados, porque la caja de línea es más alta que sus mayúsculas | suma `(1lh - 1cap) / 2` al relleno lateral | `recipes/optical-padding.css` |
| 2 | Extremos de píldora | un extremo redondo se lleva `r(1 − π/4) ≈ 0.21r` del espacio de la etiqueta y descentra un icono solo | relleno `+ curve`, margen del icono `− curve` | `recipes/optical-padding.css` |
| 3 | Icono junto a texto | `align-items: center` centra cajas, no tinta | icono de `1lh` cuadrado, `margin-inline: py − px` | `recipes/optical-padding.css` |
| 4 | Esquinas anidadas en tres pasos | el mismo radio en tarjeta y botón deja 4px en el borde y casi 6px en la esquina | `inner = outer − border − padding`, suelo en `outer/2`, retorno a `2×outer` | `recipes/nested-corners.css` |
| 5 | Polígono seguro | un submenú se cierra mientras el puntero va hacia él | cuatro esquinas, redibujado en cada movimiento, 50 ms de reposo | `recipes/safe-polygon.js` |
| 6 | Hueco de navegación | el espacio entre dos enlaces pertenece a la lista: el hover muere y el clic no hace nada | `::before` en cada elemento menos el primero, justo el hueco; medio hueco arriba y abajo, para que las filas partidas se toquen | `recipes/nav-hit-area.css` |
| 7 | Área de impacto del extremo redondo | fuera de la curva el puntero alcanza al padre | anillo con corte de hasta medio lado, solape de 0,5 px | `recipes/nav-hit-area.css` |
| 8 | Pestañas de carpeta | la pestaña activa y su panel se leen como dos cajas, no como una carpeta | un degradado radial del tamaño del radio por esquina inferior, suavizado 0,2 px | `recipes/folder-tabs.css` |
| 9 | Cierre destructivo | un botón de cerrar que aparece al pasar el puntero queda bajo el puntero que ya estaba ahí | siempre visible, `min-width` evita el salto de la etiqueta | `recipes/destructive-close.css` |
| 10 | Equilibrio del marco | una misma corrección aplicada dos veces al mismo efecto | espacio de extremo `(1 − π/4)·r²/R`, del hueco `0.8 × extremo − 0.15em` | más abajo |
| 11 | Intención de hover | al cruzar del disparador a su menú se dispara `mouseleave` y se cierra | desactivar eventos de puntero al acercarse, restaurar con intención | `recipes/safe-polygon.js` |
| 12 | Puntos en el borde | los menús anidados fallan en Safari cuando el puntero cae en el borde del polígono | un punto en el borde cuenta como dentro | `recipes/safe-polygon.js` |
| 13 | Tecla de teclado | un `<kbd>` dibujado con imágenes o CSS pesado no sigue al tamaño del texto | una variable `--face`, todo lo demás derivado | más abajo |

## La aritmética que conviene memorizar

**Relleno óptico.** La caja de línea mide `1lh`, sus mayúsculas `1cap`, y la banda vacía se reparte arriba y abajo, así que `0.5em` vertical es `0.5em + (1lh − 1cap)/2` de tinta. `--px: calc(var(--py) + (1lh - 1cap) / 2); padding: var(--py) var(--px);` hace que un solo `--py` gobierne los cuatro bordes. Un icono recibe `margin-inline: calc(var(--py) - var(--px))` porque es tinta hasta su propio borde. Motores: `lh` y `cap` desde Chrome/Edge 118, Firefox 120, Safari 17.2. El respaldo debe ser una declaración real antes del `calc()`, no un segundo valor de `--px`: la sustitución ocurre antes del análisis y una unidad no soportada en una propiedad personalizada descarta la declaración completa. `cap` sale de la primera fuente disponible, así que un cambio de fuente web mueve el espaciado un píxel.

**Extremos de píldora.** Para un extremo de radio `r`, el cuadrado mide `2r²` y el redondo `πr²/2`, de modo que la curva quita `2r² − πr²/2` repartido en la altura `2r`: `r(1 − π/4) ≈ 0.21r`. CSS tiene `pi` en `calc()`, así que la corrección es `calc((1lh + 2*var(--py)) / 2 * (1 - pi/4))`. Dale eso al texto como relleno y réstalo del icono, y una píldora solo con icono se vuelve un círculo.

**Esquinas anidadas.** Paso uno: `inner = outer − padding` (12 − 4 = 8), concéntrico, mismo centro, hueco igual en todo el contorno. Paso dos: incluye el borde, porque el radio exterior arranca en el borde exterior (12 − 1 − 4 = 7). Paso tres: la resta falla con rellenos amplios (4, 2, 0); no bajes de `outer/2` (6 aquí) y vuelve al radio propio del hijo, del todo cuando relleno + borde llega a `2 × outer`. `recipes/nested-corners.css` lo escribe con un `max()` y un smoothstep; los tres anclajes son suyos, la interpolación entre ellos es nuestra.

**Espacio de marco y ranura.** En [PR #8658](https://github.com/ariakit/ariakit/pull/8658) el marco aplica una corrección por efecto: el extremo redondo mueve el texto hacia dentro el área que cortan las esquinas, `(1 − π/4) · r² / R`, y el relleno lateral se queda en `md` con cualquier radio. Una ranura pegada al texto conserva al menos `0.8 ×` el espacio que el texto tiene en el extremo, menos `0.15em`. Medido en tinta, el extremo de texto de una insignia píldora tenía una mediana de 1,51× el espacio sobre las mayúsculas (1,84× antes), y un botón normal 1,08×. La lección general: mide la tinta, no las cajas, y corrige cada efecto una sola vez.

**Los 50 ms.** Deber et al. (CHI 2015) midieron cuándo se empieza a notar la latencia: unos 55 ms para arrastrar y 96 ms para tocar. Una espera de 50 ms dentro del área segura queda por debajo de ambas, así que el elemento bajo un puntero quieto responde sin que el menú parezca lento. El número no es magia: es la espera más larga que pasa desapercibida, y se gasta una vez, en una parada, no en cada movimiento.

**Áreas de impacto.** La banda del hueco es un pseudo-elemento por elemento después del primero. Fuera de un extremo redondo no basta: el puntero alcanza al padre. El anillo de [PR #8720](https://github.com/ariakit/ariakit/pull/8720) cubre la caja y un margen por lado, recorta la caja con `clip-path` (en una píldora hasta la mitad de cada lado), solapa la caja medio píxel para que no aparezca una costura al pulsar, deja el borde exterior del polígono un píxel fuera de la caja del pseudo-elemento porque los motores prueban el borde de una caja con más holgura que un clip path, intercambia los márgenes en línea en filas de derecha a izquierda y compensa la escala de la pulsación.

## Lo que no hay que copiar

- La paleta oscura en `oklch()` de las demos es su superficie, no un estilo de la casa.
- `1lh`/`1cap` y `pi` en `calc()` son recientes; mantén un respaldo real y di qué motores recibieron la versión medida.
- Un polígono seguro es solo para puntero. El foco de teclado y el tacto necesitan su propio manejo, y un menú de hover sigue siendo el control equivocado en una pantalla táctil.
- El suelo de radio no es una fórmula con dos decimales. Si las esquinas todavía se leen como pareja en `outer/2 + 1`, está bien.
