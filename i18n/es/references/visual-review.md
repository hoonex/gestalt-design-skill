# Ciclo de revisión visual

1. Mira la página renderizada, una captura atribuible o un fotograma. Registra URL, captura o instante, estado, observación y decisión. El texto, el DOM y una captura no abierta no son evidencia visual.

2. Rellena primero la tabla de cinco ejes de SKILL.md §3 (columnas, ubicación de la acción, densidad sobre el pliegue, metáfora de interacción, modelo de contenedor). Después, para un rediseño amplio, renderiza una base y dos estructuras con los mismos datos, estados y anchos móvil/escritorio. Compara orden, grupos y acción principal con miniaturas neutras o diagramas. Si quitar color, tipografía y radios deja la misma composición, rehace la estructura; un eje compartido es un eje sin diseñar y esa pareja queda como fallida.

3. Mira las imágenes y opera la tarea y la recuperación. Anota estado, problema visible, cambio y nueva prueba en el mismo estado y los adyacentes. Define antes qué acción debe quedar visible; si hay un problema, no lo des por resuelto sin revisar el nuevo render.

   **Si una imagen sirve de control, prueba las zonas que dibuja.** En el ancho mínimo admitido, usa el tacto o el puntero sobre la marca y su etiqueta, y prueba cerca de un borde o entre elementos vecinos. Comprueba qué objeto cambia. Pasar con el teclado o con un clic automático en el centro no valida el tacto. Si el gráfico no se puede operar de forma fiable, conserva una alternativa de texto o un control con un nombre claro.

4. Indica aprobado, fallido o no verificado por separado para fuentes, estructura y comportamiento. Explica la diferencia y su coste.

## Identidad del producto

En un encargo abierto, cambia solo el nombre y el titular de la primera pantalla por los de un producto no relacionado. Si la composición, el texto y el recurso visual siguen funcionando sin cambios sustanciales, no des por mejorado el diseño solo porque funciona o las dos opciones se ven distintas. Compara una alternativa centrada en un objeto, una acción o un estado real del producto. Mantén el mismo estado y registra una decisión que no pueda trasladarse sin cambios y su contrapartida. No prohíbas motivos por defecto.

No te limites a dos componentes del mismo sistema de diseño. Busca referencias con gramáticas visuales distintas y documenta qué idea descartaste y por qué.

## Cierre de la revisión visual

**Antes de implementar:** Decide qué relación o elemento necesitas estudiar. Observa una pantalla que resuelva ese problema y otra con un lenguaje visual contrastado. Registra qué adoptas o rechazas y por qué. Si dos estructuras acaban en el mismo cliché, cambia la composición, no solo el acento.

**Tras renderizar:** Aplica los mínimos de SKILL.md §4 (dos elevaciones como máximo, presupuesto de un filete, radios concéntricos, un solo acento de material, un pulsado que se hunde) y señala el elemento o patrón en la imagen, al mismo ancho y estado. Pregunta qué función cumple y qué pasaría al quitarlo. Si el patrón tapa la tarea o domina una pantalla intercambiable entre productos, es bloqueante. Una alerta no equivale a una prohibición; justifica las excepciones con lo que se ve.

Después pasa por la imagen los cuatro patrones por defecto de SKILL.md §4 —etiqueta que repite el título, palabra en cursiva en el titular, números `01, 02, 03` decorativos, `→`/`↗` en botones y enlaces—: señala cada uno que aparezca y di en una frase qué hace en esta pantalla, o quítalo. Un número queda solo si identifica un objeto, un orden o un estado reales; `↗` solo en enlaces que abren otra pestaña. Si al quitarlos mejora la densidad pero la pantalla sigue siendo intercambiable, rehaz la jerarquía en torno a la tarea real y vuelve a probar los controles movidos.

**Primera lectura:** Da la captura sin etiquetas a alguien que no haya visto el encargo. Pregunta para qué sirve, qué haría después y qué afecta esa acción. Sin revisión independiente, indícalo como autoevaluación. No prueba preferencias. Comprueba también el resultado y la recuperación de una acción real.

**Cierre:** Registra `ancho/estado → evidencia → conservar o corregir → resultado observado`. Corrige bloqueos y vuelve a ver ese estado y los contiguos. Da resultados separados de función y diseño: **aprobado, fallido o no verificado**. Sin acceso, no verificado; con un bloqueo pendiente, fallido. La detección automática es auxiliar.
