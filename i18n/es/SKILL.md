---
name: gestalt-ui-review
description: Diseña, audita o perfecciona la interfaz de un sitio o una app cuando se pueden malinterpretar la agrupación, la prioridad o el siguiente paso, y cuando el resultado debe sentirse propio y cuidado en lugar de simplemente ordenado. Compara direcciones estructuralmente distintas y verifica la elegida en estados reales de la interfaz. No se aplica a cambios solo de backend ni a correcciones de una línea de texto.
---

# Revisión de interfaces con Gestalt

Diseña para lo que la persona debe percibir y hacer, no para cuántas reglas de diseño aplicas. Una maqueta puede agrupar todo correctamente y aun así resultar olvidable; aquí se revisan las dos cosas. Es un proceso de revisión e implementación, no el modelo Gestalt de Variant ni una reconstrucción de su funcionamiento interno.

## 1. Define el encargo visual

Indica el público objetivo, la pantalla y su estado actual, la próxima acción más importante y la información necesaria para decidir o actuar. Separa las restricciones reales (comportamiento, significado de los textos, seguridad, accesibilidad, dispositivo) del estilo negociable. Si ya hay interfaz, captura una referencia en el tamaño de ventana pertinente y anota qué observaste y qué supusiste. Si la pantalla cambia de estado, elige una secuencia real, no solo la pantalla inicial.

Fija un acuerdo de diseño ligero antes de explorar maquetas. Sigue el sistema existente y los componentes permitidos cuando los haya; si no, registra un conjunto pequeño de roles de tipografía, espaciado y color propios del producto. Comprueba el origen y el uso permitido de los recursos y los datos que respaldan las afirmaciones públicas. Usa la prueba de función y el ciclo de revisión tras renderizar de la guía; no prohíbas un motivo solo porque un modelo lo use a menudo, salvo las cuatro señales por defecto de la sección 4, que necesitan una razón propia de la pantalla para quedarse.

En un encargo visual relevante, busca referencias por tu cuenta antes de decidir la dirección: define una pregunta visual, busca un precedente cercano y otro que contraste, y abre las fuentes reales. Deja constancia según la guía y formula tu propia tesis de diseño antes de implementar. Si no puedes navegar, dilo y continúa con una dirección marcada como no verificada; los enlaces que te den o que vengan con la skill no demuestran una búsqueda propia.

## 2. Decide qué pertenece al mismo grupo

Aplica solo los principios que resuelven una confusión concreta:

- **Proximidad:** coloca juntos la etiqueta, el valor y su mensaje de error o ayuda, y separa más los grupos que no tienen relación. Una prueba útil: en escala de grises, ¿puedes dibujar los grupos previstos sin cambiar qué pertenece a dónde?
- **Semejanza:** usa la misma gramática visual para el mismo papel. Si dos controles igual de destacados tienen consecuencias opuestas, sepáralos con texto visible y jerarquía. Nunca dependas solo del tono.
- **Región común y conexión:** una superficie, un marco o un enlace hacen visible la pertenencia. Añade una región solo si el espaciado o la alineación son ambiguos. Un borde que encierra los elementos equivocados refuerza la agrupación equivocada.
- **Figura y fondo:** haz legible el contenido esencial para la tarea frente a su entorno. Reduce primero la decoración que compite, antes de subir el contraste o el tamaño de todo lo demás; no ocultes acciones críticas.
- **Buena continuación:** usa la alineación, el orden o un conector para que el paso siguiente se lea. Mantén el orden visual alineado con el del teclado y el de lectura, también cuando la maqueta se reorganiza.
- **Destino común:** un movimiento coordinado puede sugerir un estado compartido. Úsalo solo cuando ese estado sea real y útil, y que el movimiento no sea la única señal. En una interfaz de sensores u óptica en vivo, verifica aparte si la animación afecta al dispositivo, no solo a la persona.
- **Cierre:** un patrón incompleto también puede percibirse como un todo. Úsalo con moderación en símbolos o vistas previas reconocibles; no omitas etiquetas funcionales, estados ni instrucciones por un efecto visual.

Si las señales entran en conflicto, elige el resultado importante de la tarea: un estilo parecido no debe imponerse a un límite de grupo más claro, y la elegancia visual nunca gana a la operabilidad. No fuerces un único botón principal en un flujo que de verdad tiene dos opciones equivalentes.

## 3. Explora la estructura antes de programar

Para un cambio de diseño relevante, compara la referencia y al menos dos direcciones sensatas con **los mismos** contenidos y estados reales. Varía la estructura, no solo el color de acento, el radio, la tipografía o el espaciado. Si el encargo es acotado, compara un cambio puntual con la referencia. Para cada candidato, di qué pasa a verse más fácil, qué puede costar más descubrir y cómo se distingue la diferencia. Elige una dirección o quédate con la referencia; no mezcles todas las ideas por defecto.

Da a cada dirección una **tesis de diseño** distinta: una jerarquía editorial, un puesto de trabajo tipo instrumento, una superficie táctil u otra metáfora anclada en este producto. La tesis debe cambiar al menos tres de estos cinco: escala tipográfica, eje de composición, densidad, uso de imágenes y la interacción principal. La sección 4 enumera las tres tesis y las decisiones concretas que implica cada una.

### Comprobación obligatoria de divergencia estructural

Antes de renderizar cualquier dirección, rellena esta tabla. Si una fila queda igual en los dos lados, ese eje todavía no está diseñado: cámbialo o descarta la dirección.

| Eje | Dirección A | Dirección B |
| --- | --- | --- |
| Columnas en la primera pantalla | | |
| Dónde vive la acción principal (dentro del contenido, anclada al lado, barra fija, integrada en una frase) | | |
| Densidad sobre el pliegue (elementos o filas visibles) | | |
| Metáfora de interacción principal (pulsar, conmutar, arrastrar, desplazar, ninguna) | | |
| Modelo de contenedor (tarjetas, una sola superficie compartida, texto abierto con líneas) | | |

Después aplica la prueba de bloques en grises a 390 px y a ancho de escritorio: quita el color y luego los radios. El orden de lectura, los límites de grupo y la ubicación de la próxima acción deben seguir siendo distintos entre la pareja. Una pareja que solo recolorea, cambia la tipografía o redondea un mismo esqueleto falla y no es una segunda dirección. Anota si pasa o falla, y la única idea que conservas de la dirección descartada.

## 4. Oficio visual y dirección táctil

La agrupación decide dónde van las cosas; el oficio decide si merece la pena mirar el resultado. Elige una tesis para cada dirección y llévala a través de los cinco parámetros: mezclar dos produce el término medio seguro que se lee como genérico.

**Editorial.** Una columna medida, notas al margen, un solo salto tipográfico grande, filetes finos en lugar de cajas, baja densidad, color usado como tinta. La interacción es leer: anclas, notas al pie, evidencia que se despliega. Encaja en escritura, documentación, archivos y en todo lo que el texto sea el producto.

**Instrumento.** Una retícula estricta, etiquetas pequeñas en monoespaciada, controles embutidos del mismo material, datos densos, alineación dura, ningún redondeo decorativo. La interacción es operar: interruptores, controles segmentados, teclas, un dial que cambia de estado. Encaja en herramientas, paneles, vistas de comparación y en todo aquello en lo que el usuario trabaja *dentro*.

**Táctil-líquido.** Un fondo neutro cálido, un color material saturado, superficies suavemente extruidas, redondeos concéntricos, movimiento con muelle, controles que se hunden visiblemente. La interacción es tocar: pulsar, arrastrar, verter. Encaja en apps de consumo, incorporaciones y en todo lo que deba sentirse manipulado con la mano.

Sea cual sea la tesis, mantén estos mínimos:

- **Jerarquía de superficies sin ruido de bordes.** Separa las capas por tono y sombra, no con contornos de 1 px. Dos elevaciones bastan: alzada (`0 1px 2px rgba(60,40,20,.06)` más `0 24px 48px -32px rgba(60,40,20,.45)`) y hundida (`inset 0 1px 0 rgba(255,255,255,.6)`, `inset 0 14px 28px -24px rgba(60,40,20,.5)`). Tiñe las sombras de cálido; una sombra negra sobre un fondo cálido parece suciedad. Deja como mucho dos filetes por pantalla, y solo donde una tabla o un corte de sección lo necesite.
- **Geometría concéntrica.** Superficies grandes de 20–28 px, controles compactos de 12–16 px, pastillas seleccionables de 999 px. El radio de un hijo es el del padre menos el relleno entre ambos. Un escalón de redondeo por nivel de anidamiento; 8 px en todas partes es la señal de un sistema sin estilizar.
- **Contraste tipográfico.** El tamaño de display, al menos 2,5× el del cuerpo; tracking de −0,02 a −0,05 em por encima de 32 px, altura de línea del cuerpo 1,5–1,65, medida de 42–66 caracteres, monoespaciada reservada para etiquetas, números e identificadores. Dos tamaños que difieren menos de un 20 % suelen ser un error.
- **Color como material.** Un fondo que no sea `#fff` ni gris neutro, una tinta que no sea `#000`, un acento tomado de un material (arcilla, esmalte, mineral, tinta) en lugar del naranja por defecto de las interfaces. Un par semántico para atención y éxito, sin un tercer acento. Ningún degradado como única idea.
- **Si se puede pulsar, se nota al pulsar.** Todo lo que un dedo puede tocar parece alzado y se hunde al pulsarse: `scale(.97)` con 1 px hacia abajo y una sombra más ceñida, en 120–160 ms. El hover se alza 1–2 px en 180 ms. El movimiento usa un muelle o `cubic-bezier(.22,1,.36,1)` entre 180 y 260 ms; respeta `prefers-reduced-motion` y nunca animes algo que mueva el foco.
- **Ritmo de espaciado.** Una sola escala de cinco a siete pasos (4, 8, 12, 20, 32, 52). La proximidad solo se lee cuando los huecos entre grupos superan los de dentro, así que mantén esa proporción en 2:1 como mínimo.

### Regla contra la convergencia

Antes de entregar, enumera los valores por defecto que este encargo produciría sin ninguna decisión; en una landing suele ser: héroe partido con panel de demostración a la derecha, tres tarjetas de funciones, una llamada a la acción en pastilla con degradado, fondo crema con acento serif en cursiva y una fila de números sin fuente. Marca cuáles sobreviven sin cambios. Si sobreviven dos o más, la pantalla es una plantilla con palabras nuevas y la dirección necesita una decisión estructural de verdad desde la sección 3. Un valor por defecto solo se permite con una frase sobre el trabajo que hace aquí y que una alternativa más sobria no podría hacer; un ornamento deliberado que sostiene el tono del producto es una razón válida, y un control que de verdad es una pastilla también.

**Señales por defecto de la IA.** Cuatro patrones aparecen mucho más en pantallas hechas por IA que en las humanas. No entregues ninguno salvo que una frase nombre el trabajo que hace aquí y que una alternativa más sobria no podría hacer.

- **Etiqueta sobre el título (eyebrow).** Una línea pequeña en mayúsculas con mucho espaciado sobre un título, que repite lo que el título ya dice. En el conjunto de entrenamiento del detector de slop del benchmark Frontier Design de Contra Labs, el 93 % de las páginas de IA la usan en al menos la mitad de sus secciones, frente al 11 % de las humanas. Si la etiqueta lleva información real —una fecha, una categoría por la que se filtra, un estado actual—, intégrala en el título o ponla a tamaño de lectura.
- **Palabra en cursiva dentro del titular.** Una palabra o frase del titular principal en serif cursiva para dar énfasis. Ninguno de los diseños dorados humanos de ese benchmark lo hace. El énfasis sale del texto, el peso, el tamaño o un salto de línea.
- **Números de sección decorativos.** Prefijos `01, 02, 03` que visten secciones independientes como pasos o páginas. Ninguna página humana del benchmark los numera. Conserva un número solo cuando identifica un objeto, un orden o un estado reales.
- **Flechas en botones y enlaces.** `→` o `↗` al final de una acción. La flecha delata a la familia del modelo: una pone `→` en el 96 % de sus páginas frente al 46 % de las demás, y otra `↗` en el 94 % frente al 12 %. Usa `↗` solo en enlaces que de verdad abren otra pestaña, con una indicación accesible, y `→` solo cuando la dirección es la acción.

Fuente: [Contra Labs, Frontier Design](https://contralabs.com/research/frontier-design-benchmark) (noviembre de 2026).

Mantén exactamente un recurso visual distintivo por pantalla, derivado del objeto, el material o los datos del propio producto. Debe poder operarse o informar, no ser decoración superpuesta. Después juzga por separado oficio y usabilidad: ritmo tipográfico, alineación, contención y coherencia entre estados para el oficio; jerarquía, claridad de las acciones, accesibilidad y flujo de la tarea para la usabilidad. Un candidato visualmente emocionante que rompe una tarea crítica no gana: guarda su mejor idea para una revisión en lugar de entregar todo el borrador.

## 5. Verifica la dirección elegida

En trabajo visual relevante, ejecuta el [ciclo de revisión visual](references/visual-review.md) obligatorio: mira de verdad las pantallas de referencia, renderiza dos direcciones estructurales con contenido igualado, rechaza los cambios solo cosméticos, corrige y vuelve a renderizar. Si no puedes inspeccionar imágenes ni un navegador, marca la revisión visual como no verificada; el texto del código, las comprobaciones del DOM y generar capturas no cuentan. Antes de dar por terminada una revisión de diseño relevante o una limpieza de lo genérico, aplica la puerta de cierre de esa referencia. Una prueba funcional superada, un detector limpio o una captura guardada no bastan por sí solos para pasar la puerta visual.

- Prueba la tarea principal, el camino de volver o deshacer y los estados vacío, de carga, de error y de finalización que correspondan. Examina la página renderizada, no solo su código. Comprueba un ancho estrecho y texto ampliado; busca controles fijos que tapen contenido, trampas de ajuste o desplazamiento y pérdida de foco. Ejercita el teclado, un foco visible claro, señales no dependientes del color y movimiento reducido cuando proceda. Un anillo de foco del color del fondo sobre un pie oscuro es un anillo fallido.
- Haz una pregunta observable: «¿Qué acción parece la siguiente?», «¿A qué control pertenece este estado?», «¿Puedo completar la tarea sin saltarme la acción de recuperación?». Compara con contenido, estado y ventana igualados. Informa de lo observado por separado del juicio del revisor o de una prueba con usuarios propuesta. Si no han participado usuarios independientes, no llames a la comparación un estudio de usabilidad ni afirmes un beneficio medido.
- Conserva la identidad de producto, la accesibilidad y el comportamiento existentes salvo que el encargo pida cambiarlos. En interfaces ligadas a hardware, preserva la geometría y los tiempos de la señal funcional según corresponda e informa por separado de las comprobaciones visuales y en dispositivo real. No publiques ni edites un sitio existente solo por una auditoría de diseño.

Si sirve, entrega: problema de la referencia → dos direcciones y su compromiso → recomendación → comprobaciones y límites. Consulta el [ejemplo práctico y las fuentes](references/example.md) para una interfaz que depende de estados.

Para elegir referencias visuales basadas en fuentes, la visibilidad de las acciones y los traspasos de foco, usa la [guía de revisión](references/review-playbook.md). Deja la investigación externa como opcional en arreglos acotados y en trabajo sobre un sistema existente sin una pregunta visual abierta.

Una composición ordenada también puede sentirse genérica. Cuando el encargo es de criterio estético, usa la auditoría de salida genérica de la guía para revisar textos o motivos intercambiables, contenedores repetitivos y estados inacabados. Conserva el ornamento intencionado cuando supera a la alternativa más simple.
