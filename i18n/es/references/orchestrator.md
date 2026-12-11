# Orquestador multiagente

Cuatro etapas y tres puertas. El flujo de un solo agente de SKILL.md pide a un modelo que decida el diseño, especifique sus bordes, le ponga movimiento y se juzgue en la misma pasada; bajo esa carga vuelve a la media de su entrenamiento: héroe partido, tres tarjetas, un acento, todas las bandas en el mismo borde izquierdo, un fundido en todo y un titular que serviría para cualquier producto. Separar percepción, especificación, movimiento y juicio mantiene cada uno afilado y deja la decisión tomada antes de que exista marcado alguno.

Usa este modo cuando el objetivo sea una página entera o el armazón de una aplicación, cuando varias secciones deban sostener un ritmo y cuando haya dos o más constructores o modelos. Para un componente, un arreglo de texto estrecho o una pantalla que nadie puede renderizar, la vía de un solo agente es más barata, y la puerta A no se pasa sin un render: no empieces por aquí.

## El suelo no es un uniforme

Las disciplinas de SKILL.md son una lista con dos intensidades, y mezclarlas es lo que hace que un trabajo disciplinado se parezca a todos los demás trabajos disciplinados. Sepáralas antes que nada.

| Barandilla dura (puerta A, sin excepción) | Territorio creativo (puerta B, se juzga, nunca se limita) |
| --- | --- |
| Las cuatro marcas por defecto, salvo que DESIGN_PLAN.md lleve la frase que las gana | Estructura: número de columnas, asimetría, orden de bandas, centrado o a sangre, cuántas bandas |
| Slop Score por debajo del 5 % (abajo), con el léxico y las reglas de repetición de maqueta | Tipografía: la razón de escala, la amplitud de un salto, el tracking, una segunda familia si el producto la sostiene |
| Texto de cuerpo ≥ 4.5:1, texto grande ≥ 3:1 | Fondo, material y acento: oscuro o claro, saturado o callado, grano, esmalte, papel |
| Un anillo de foco visible en cada elemento interactivo | Textura: bordes o ninguno, profundidad de sombra, degradados, ilustración, fotografía |
| Sin desplazamiento horizontal a 360, ningún elemento pasado el borde derecho | Movimiento: coreografía, carácter del tiempo, muelle o easing, comportamiento al desplazar |
| Objetivos ≥ 24 px, 44 px cuando el pulgar es la entrada | Densidad: de una frase a una mesa de trabajo de doce filas |
| Sin transiciones sobre propiedades de maqueta | El dispositivo firma, la voz del texto, lo único que un visitante recuerda |
| `prefers-reduced-motion` muestra el estado final | Una superficie de interfaz real: tabla, gráfico, formulario o tablero con datos reales |

Lee la tabla como suelo y campo, no como correa larga y correa corta:

- Una barandilla mantiene la página usable. Nunca decide cómo se ve, y nunca es razón para una elección sosa o conocida. «Pasa el lint» no es una razón de diseño.
- Un movimiento creativo nunca compra una excepción a una barandilla. Dos puertas distintas los comprueban, y la página solo pasa cuando pasan ambas.
- Una barandilla dura tiene exactamente una salida: una frase en DESIGN_PLAN.md que nombre el trabajo que el patrón hace en esta pantalla, solo para las cuatro marcas y la convención de 44 px. Contraste, foco, desplazamiento horizontal, el suelo de 24 px y el Slop Score no la tienen.
- Si dos páginas del mismo agente comparten fondo, familia tipográfica y esqueleto de la primera pantalla, eso es convergencia, no consistencia. La consistencia dentro de un producto es un requisito; un estilo de casa entre productos sin relación es el defecto que el registro de referencias existe para atrapar.
- Una dirección sin movimiento arriesgado es una dirección segura, y las seguras convergen. La puerta B devuelve una página que solo está limpia; la puerta A nunca lo hace.

### Slop Score

Un número para cuánto de la página es genérico, en la escala que publican los detectores de slop: la página pasa **por debajo del 5 %**, y el número forma parte de la puerta A, no del gusto.

**Slop Score = Σ pesos de señal ÷ (3 × secciones) × 100.** Las secciones son las bandas del mapa de bandas. Tres puntos de slop por sección es la capacidad; una página de ocho secciones lleva 24 puntos y pasa por debajo de 1,2.

| Señal | Se cuenta como | Peso |
| --- | --- | --- |
| Etiqueta sobre el titular, palabra en cursiva, número decorativo `01/02/03`, flecha en un botón o enlace | cada aparición | 1 |
| Un titular o etiqueta del léxico genérico (abajo) | cada aparición | 2 |
| Texto de función de plantilla: «Everything you need», «Built for modern teams», «Take it to the next level» | cada aparición | 2 |
| Rejillas de tres columnas idénticas, una tras otra | cada repetición después de la primera | 3 |
| Un mismo relleno y un mismo radio en cada superficie, fuera de la escala de tokens | cada familia de superficie | 2 |
| Mancha de degradado, panel de cristal o héroe violeta y azul como dispositivo principal | cada uno | 3 |
| Una familia de iconos de stock representando cada concepto | cada sección que depende de ella | 1 |
| Texto de relleno: «Learn more» sin objeto, «Get started» sin nada que empezar, lorem | cada aparición | 1 |
| Tres bandas seguidas con la misma posición de titular, número de columnas y densidad | cada repetición | 2 |
| Movimiento decorativo: una entrada en cada banda, una animación en bucle | cada uno | 1 |

Ejemplo: ocho secciones, capacidad 24. Una flecha suelta en un enlace secundario da 4,2 % y pasa; una flecha más un héroe de cliché da 8,3 % y falla. El benchmark del que viene este objetivo informa 3 % para una página construida así frente a 30 % para una pasada por defecto de un modelo, y un detector que ve la página solo puede contar lo que hay en ella: el número se informa con sus señales, nunca como una cifra suelta.

**El léxico genérico.** Prohibido en cualquier titular, entradilla, etiqueta o botón, salvo que el dominio del producto use la palabra literalmente: empower, seamless, next-generation, revolutionize, unlock, elevate, supercharge, cutting-edge, game-changing, effortless, best-in-class, «everything you need», «built for modern teams», «the future of X», «X, reimagined», «take it to the next level». La lista es un suelo, no el campo entero: cualquier frase que pudiera pegarse sin cambios en la página de un competidor pesa 2 por sí sola.

## Los roles

| Etapa | Rol | Escribe | Es dueño de | No debe |
| --- | --- | --- | --- | --- |
| 1 | Explorador de referencias | `REFERENCE_SCOUT.md` | qué hay en otras pantallas, en números | proponer una maqueta, nombrar una dirección, escribir código |
| 2 | Director de arte | `DESIGN_PLAN.md` | agrupación, jerarquía, tesis, paleta, tipografía, léxico del texto, ritmo de bandas, estados, firma, riesgo creativo | escribir código de implementación, fijar tiempos de movimiento, hacer aritmética CSS |
| 3 | Responsable de especificación | `CONTRACT.md`, tokens, armazón | tokens como código, aritmética de bordes, puntos de ruptura, nombres de clase, semántica, fixture | cambiar la composición, inventar movimiento, escribir texto |
| 3 | Responsable de movimiento (en paralelo) | `MOTION.md`, todo el código de movimiento | transiciones, desplazamiento, muelles, intención de hover, microinteracciones, movimiento reducido | cambiar maqueta, tokens, tamaños o texto |
| 4 | Constructores, dos a cuatro | archivos de sección y su CSS | implementar el plan dentro del contrato y la especificación de movimiento | añadir un token, color, tamaño, radio, dependencia, keyframe o línea de texto |
| A | Puerta de geometría | `QA_REPORT.md` § A | recuentos: marcas, Slop Score, contraste, objetivos, desbordamiento, deriva | juzgar el gusto, rediseñar, aceptar un bloqueo |
| B | Puerta de percepción | `QA_REPORT.md` § B | primera mirada, distinción, firma, riesgo, convergencia | bajar una barandilla o una señal de Slop, pedir un retoque de color en lugar de una decisión |
| C | Puerta de uso real | `QA_REPORT.md` § C | teclado, tacto, zoom, estados, recuperación, movimiento reducido | juzgar el oficio visual |

La etapa 3 tiene dos dueños que corren en paralelo y entregan dos documentos; el contrato se congela cuando ambos han entregado, y solo entonces empiezan los constructores. Cada etapa termina con su artefacto en disco. Pon los artefactos en el proyecto, junto a la página (`design/`), no en la carpeta de la skill.

## Etapa 1 — Explorador de referencias

Solo lectura, con navegación. Su trabajo es extraer, no elegir.

1. **Escribe primero la pregunta visual**, desde el único malentendido del encargo: «¿cómo ve una persona de un vistazo que esta hoja es una liquidación y no un informe mensual?». Un explorador sin la pregunta junta un moodboard.
2. **Lee el registro de referencias** en `design/REFERENCE_LOG.md` antes de abrir nada (ver las reglas de anticonvergencia).
3. **Reúne de tres a cinco referencias.** Al menos una vecina —el mismo trabajo en otro producto—, al menos una lejana, de otro dominio cuya composición sospechas, y al menos dos nuevas para el registro.
4. **Extrae números, no adjetivos.**

   | Registro | Qué responde |
   | --- | --- |
   | columnas y ancho máximo a 1280 | rejilla |
   | filas o elementos visibles a 900 px de alto, alto de fila | densidad |
   | razón display / cuerpo, interlineado, medida en caracteres | tipografía |
   | valores de fondo, tinta y acento, contraste del cuerpo | material |
   | los verbos que ofrece la pantalla (pulsar, cambiar, arrastrar, desplazar, ninguno) | interacción |
   | una transición vista de verdad, con su duración y qué la disparó | movimiento |
   | tres palabras que usa el texto de esa pantalla y que una página genérica no usaría | vocabulario |
   | un mecanismo que merece adoptarse, una cosa que rechazar | juicio |

   «Densa» no es una medición. «Doce filas de 44 px visibles a 900» sí lo es.
5. **Nombra lo que todas comparten.** Esa parte común es la convergencia que el director debe romper, y nombrarla en la etapa 2 sale más barato que descubrirla tras construir.
6. **Sin dirección, sin boceto de maqueta, sin código.** Un explorador que recomienda un héroe ya hizo mal el trabajo del director.

### Dónde mirar

Abre el sitio fuente, no la tarjeta de la galería. La tarjeta es una miniatura sin hover, sin estados y sin maqueta móvil, elegida por un curador para otro fin que el de este encargo.

| Propósito | Abrir | Qué tomar |
| --- | --- | --- |
| Páginas de aterrizaje, producto y marketing | godly.website · land-book.com · lapa.ninja · minimal.gallery · siteinspire.com | orden de bandas, composición del héroe, cuánto texto lleva una banda |
| Editorial, tipografía, historias de datos | fontsinuse.com · typewolf.com · pudding.cool | emparejamiento de tipos, medida, cómo una lectura larga sostiene la atención |
| Oficio de movimiento e interacción | motionsites.ai · tympanus.net/codrops · rauno.me/craft · emilkowal.ski | qué se mueve, cuándo, cuánto; intención de hover; respuesta al pulsar |
| Interfaces y flujos de producto reales | mobbin.com · component.gallery · ui.land | estados reales, pantallas vacías y de error, formas de navegación |
| Sistemas y especificaciones de componentes | ariakit.com · vercel.com/design · polaris.shopify.com · atlassian.design | aritmética de bordes, comportamiento de teclado, estructura de tokens |
| Herramientas, paneles, pantallas con muchos datos | observablehq.com · dos o tres competidores reales de este producto | densidad, gramática de tablas y gráficos, dónde van los filtros |

El directorio completo — sesenta lugares abiertos y comprobados el 9 y el 10 de diciembre de 2026, con alcance gratuito, recetas por situación y ocho reglas para que una copia no suene a IA — está en [reference-directory.md](reference-directory.md). Empieza por su tabla de treinta segundos.

Tres advertencias, porque un directorio está sesgado por diseño:

- **Dos directorios, una fuente.** Una referencia cuenta una vez, y al menos dos deben venir de directorios distintos. Las galerías se sobreponderan: godly y land-book hacia el mismo porfolio minimalista, mobbin hacia el mismo armazón SaaS.
- **Nunca cites un sitio que no abriste en esta sesión.** Un sitio recordado es la media del modelo con una URL puesta.
- **Las galerías muestran el estado terminado.** Lo que vale la pena llevarse es normalmente la maqueta o el mecanismo, no la paleta; tomar la paleta de una galería es cómo tres proyectos acaban en color crema.

### Reglas de anticonvergencia

El registro es pequeño a propósito: una fila por página publicada, solo se añade:

```markdown
# Registro de referencias
| Fecha | Proyecto | Fondo / tinta / acento | Familia tipográfica | Esqueleto de la primera pantalla | Referencias abiertas |
| 2026-12-09 | Liquidación Hanroll | #fffdf8 / #1a1813 / #a63d25 | Instrument Sans + Mono | una columna, mesa de trabajo debajo | rauno.me/craft, mobbin.com, ... |
```

- **NC-1, referencias nuevas.** Lee las últimas tres filas antes de recoger. Al menos dos de las referencias que abras no pueden aparecer en ninguna.
- **NC-2, una página distinta.** La familia de fondo y acento, la familia tipográfica y el esqueleto de la primera pantalla deben diferir de la fila anterior en al menos dos de los tres. Si no, DESIGN_PLAN.md lleva la frase que gana la repetición —mismo sistema de marca, misma familia de producto— o cambia la dirección.
- **NC-3, el trío por defecto.** Un fondo casi negro con degradado violeta y azul, un cromo clonado de Linear/Stripe/Vercel y crema con tipo negro y un acento arcilla están prohibidos como punto de partida. Una herramienta para desarrolladores puede parecerse legítimamente al segundo; una panadería no. Prohibido significa que no puede ser la primera dirección, y como mucho una de tres con una frase.
- **NC-4, una familia por proyecto.** Como mucho una referencia por empresa o sistema de diseño, para que un proyecto no se vuelva una visita guiada por los componentes de un proveedor.

### El archivo

```markdown
# Explorador de referencias
Pregunta visual: <una frase, del malentendido>
Comprobación del registro: últimas filas leídas el <fecha>; referencias nuevas: <nombres>

## Abiertas
| # | Fuente (URL) | Abierta | Viewport / estado | Directorio | Rejilla | Densidad | Tipografía | Material | Interacción | Movimiento | Vocabulario | Adoptar | Rechazar |
| 1 | | | | | | | | | | | | | |
| 2 | | | | | | | | | | | | | |
| 3 | | | | | | | | | | | | | |

## Lo que comparten
<la composición, el fondo o el dispositivo en que todas aterrizaron; la convergencia a romper>

## Vocabulario oído en las fuentes
<cinco a diez palabras que este dominio usa y una página genérica nunca usaría>

## Sin verificar
<la referencia que no se pudo abrir y qué se usó en su lugar>
```

Salida: tres o más abiertas, cada una con un número y un mecanismo nombrado; la pregunta; la línea de lo compartido; la comprobación del registro; la lista de vocabulario. Sin navegación, dilo y detente: un plan hecho de sitios recordados es la media del modelo, que es el fallo que este modo existe para evitar.

## Etapa 2 — Director de arte

El director no escribe código de implementación: ni componente, ni archivo de tokens, ni «un boceto rápido en HTML». En el momento en que puede escribir el marcado empieza a diseñar para el marcado que puede escribir, y la dirección se derrumba hacia la media que ya conoce. Tampoco fija tiempos de movimiento ni aritmética CSS: declara intención, y la etapa 3 convierte intención en números.

Lee `REFERENCE_SCOUT.md`, el encargo y el sistema de diseño existente del proyecto. Nada más.

### Qué debe contener el plan

1. **El malentendido y la única acción.** Una frase cada uno. Las decisiones posteriores lo responden o se cortan.
2. **Síntesis de referencias.** Lo que comparten, y lo único que esta dirección no compartirá con ninguna de ellas — más las tres extracciones de SKILL.md §1, proporción tipográfica, esqueleto y técnica viva, cada una con la referencia de la que vino y el artefacto donde aterriza (la tabla de tokens, el mapa de bandas, `MOTION.md`).
3. **Tres direcciones, una tesis cada una** —editorial, instrumento, táctil-líquido, o una metáfora de este producto— y la tabla de cinco ejes de SKILL.md §4 rellenada para las tres:

   | Eje | A | B | C |
   | --- | --- | --- | --- |
   | Columnas en el primer viewport | | | |
   | Dónde vive la acción principal | | | |
   | Densidad sobre el pliegue | | | |
   | Metáfora de interacción principal | | | |
   | Modelo de contenedor | | | |

   Dos direcciones cualesquiera difieren en al menos tres ejes. Una pareja que solo recolorea, recambia tipos o redondea un esqueleto es una dirección escrita dos veces.
4. **Un movimiento arriesgado por dirección**, con la razón por la que este producto lo sostiene: una rejilla rota, un salto de tamaño inusual, un material que nadie usa en esta categoría, una banda que rechaza el orden esperado. Una dirección sin movimiento arriesgado es segura, y las seguras convergen.
5. **El intercambio por dirección**: qué se ve más fácil, qué se descubre peor y cómo lo notaría quien mira.
6. **La elección**, con la razón, y la idea que se conserva de cada dirección rechazada.
7. **El mapa de bandas**: una fila por sección, en orden.

   | # | Sección | Trabajo | Posición del titular | Columnas a 1280 | Columnas a 360 | Densidad | Composición | Intención de movimiento | Firma o ninguna |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

   Tres filas seguidas con la misma posición de titular, número de columnas y densidad significan que una hace un trabajo que su composición niega, y cada repetición suma un punto de Slop.
8. **Tokens**, con valor y suelo. La puerta A verifica los suelos; los valores son la decisión creativa del director.

   | Token | Valor | Suelo |
   | --- | --- | --- |
   | fondo, tinta, tinta-2, tinta-3 | | cuerpo ≥ 4.5:1 sobre el fondo |
   | acento, atención, éxito | | acento en ≤ 2 superficies saturadas por vista |
   | escala tipográfica (cinco a siete pasos, razón display / cuerpo) | | display ≥ 2.5 × cuerpo |
   | interlineado, medida | | 1.5–1.65, 42–66 caracteres |
   | escala de espacio (cinco a siete pasos) | | hueco entre grupos ≥ 2 × hueco interno |
   | radios por nivel | | inner = outer − padding − border |
   | elevación (como mucho dos) | | elevada, hundida |
   | personalidad del movimiento (palabras, no milisegundos) | | nombrada, no «suave» |
9. **Estados**: todos los de la pantalla —vacío, cargando, error, envío bloqueado, éxito, pulsado, foco visible, deshabilitado, movimiento reducido—. Qué cambia visualmente y en qué orden. Los tiempos son del responsable de movimiento.
10. **El detalle firma, y su mecanismo**: exactamente uno, tomado del objeto, material o dato de este producto, con la frase de por qué es operable o informativo. Donde la página se gana el mecanismo de SKILL.md §5, ese mecanismo es la firma y la frase dice qué cambia para el usuario; una señal de superficie es el recurso, no el valor por defecto.
11. **El texto.** Tres partes, y ninguna sección sale sin ellas:
    - Un **léxico de ocho a doce palabras** que este dominio usa de verdad, tomadas del vocabulario del explorador, los documentos del producto, páginas de competidores, regulación o la gente que hace el trabajo. «Cierre de caja», «registro de brechas», «ronda de despeje», «rotación de portadas».
    - **Cinco frases genéricas prohibidas** en esta página, más allá de la lista anterior: las que este encargo cogería solo.
    - **La voz en una frase** —quién habla a quién y en qué registro— y de dónde viene cada palabra de cada titular. Un titular que no se rastrea al léxico, al encargo o a los datos del producto se reescribe antes de congelar el plan.
12. **El presupuesto de repetición de maqueta.** Como mucho una rejilla de tarjetas uniforme por página; dos bandas seguidas no comparten composición; una rejilla cuyas tarjetas no difieren en estado, número o acción pasa a tabla, lista o tablero; relleno y radios vienen de la escala y anidan, nunca un valor en cada superficie; y **al menos una superficie de interfaz real** —tabla, gráfico, formulario, editor, mapa, recibo o calendario con datos reales— en lugar de una ilustración de ella. Al menos una banda es deliberadamente asimétrica, con su razón.
13. **No objetivos y jugadas prohibidas para los constructores**: las cuatro marcas salvo que la frase esté aquí, ningún color fuera de la tabla de tokens, ningún radio nuevo, ninguna dependencia nueva, ningún texto inventado, ningún titular del léxico genérico.
14. **La auditoría de convergencia y slop.** Enumera los valores por defecto que este encargo produciría solo (SKILL.md §6), marca cuáles sobreviven con la frase que las gana y predice el Slop Score del plan con las señales que evita a propósito y la que conserva.

### Reglas

- Los tokens son especificación, no implementación. `--ground: #f4efe6` en una tabla es un valor; `:root { --ground: … }` en un bloque de código es trabajo del responsable de especificación.
- Una dirección puede ser la base actual. Dos no.
- El plan se congela cuando empieza la construcción. Un cambio es una enmienda al final del archivo, escrita por el director con razón y fecha, nunca una edición silenciosa en la rama de un constructor.
- Si la dirección elegida necesita un componente que no existe, describe su comportamiento y sus estados; no lo escribas.

Salida: un constructor que nunca vio las referencias puede implementar cualquier sección solo con el plan, y cada titular del plan se rastrea al léxico. Pruébalo: pega el plan en un agente nuevo y pídele que reformule la primera pantalla en cinco frases. Si describe otra pantalla, el plan está poco especificado, no el constructor.

## Etapa 3 — Responsable de especificación y responsable de movimiento

Dos dueños, una etapa, en paralelo después de congelar el plan. Entregan juntos; el contrato no se congela hasta que ambos han entregado.

### Responsable de especificación: sistemas y aritmética de bordes

Es dueño de todo lo que debe ser igual en cada sección y de cada valor que es aritmética y no gusto.

- **`CONTRACT.md`**: la tabla de tokens como variables, la escala de espacio y radios, los puntos de ruptura (360, 430, 768, 900, 1280), el nombrado de clases, el fixture de contenido y un párrafo sobre lo que recibe un constructor.
- **El bloque de tokens y el armazón**: variables `:root`, tipografía base, rejilla, contenedores, enlace de salto, landmarks, niveles de titular, definición del anillo de foco y las primitivas compartidas (botón, campo, superficie, filete).
- **La aritmética de bordes**, aplicada en el armazón y documentada por archivo: relleno óptico con `1lh`/`1cap`, radios concéntricos, áreas de impacto sobre huecos, elevación, divisorias. Recetas: `recipes/optical-padding.css`, `recipes/nested-corners.css`, `recipes/nav-hit-area.css`, `recipes/folder-tabs.css`, `recipes/destructive-close.css`, `recipes/safe-polygon.js`.
- **La ranura de tokens de movimiento**: los nombres que rellenará el responsable de movimiento (`--dur-1`, `--ease-spring`, `--hover-settle`), no sus valores.

Es dueño de: los tokens como código, el contraste medido de cada par de tokens, el anidado de radios, los tamaños de objetivo del armazón, el comportamiento de los puntos de ruptura de la maqueta compartida, la estructura semántica y el anillo de foco.

No debe: cambiar el mapa de bandas ni la composición, elegir tiempos de movimiento, escribir contenido de sección ni añadir un color que el director no fijó. Un valor que el plan no dio es una petición de enmienda al director, no una decisión callada.

### Responsable de movimiento: movimiento e interacción

El movimiento repartido entre cuatro constructores produce cuatro fundidos; un dueño produce coreografía. Este rol es dueño de cada transición, keyframe, efecto ligado al desplazamiento, muelle e intención de hover de la página, y de nada más.

**`MOTION.md`**:

| Evento | Qué se mueve | De / a | Duración | Easing | Qué no debe moverse | Movimiento reducido |
| --- | --- | --- | --- | --- | --- | --- |
| cambio de pestaña o filtro | el panel | entra desde el lado donde vive | 180–260 ms | | posición de desplazamiento, foco | cambio instantáneo, mismo estado final |
| una pulsación | el control | escala .97, 1 px abajo | 120–160 ms | | cualquier otra cosa | sin escala, sigue siendo estado |
| una compuerta que se abre | sus piezas, en orden causal | | 300–500 ms en total | | la página detrás | todas las piezas a la vez |
| un rechazo | el campo y su mensaje | | menos de 400 ms | | la maqueta alrededor | aparece el mensaje, sin temblor |
| entrada de página | el único objeto del que trata la página | | 180–260 ms | | contenido bajo el pliegue | sin entrada |

Además:

- **Una personalidad nombrada** —mecánica amortiguada, pesada, fluida, editorial tajante— y la frase de por qué este producto se mueve así. «Suave» no es una personalidad.
- **Intención de hover**: el polígono seguro de `recipes/safe-polygon.js`, 50 ms de reposo antes de que responda un panel de hover, y ningún control destructivo revelado solo al pasar el puntero.
- **Desplazamiento**: qué está ligado al scroll y la garantía de que nada queda invisible hasta desplazarse.
- **La rama `prefers-reduced-motion`**, por evento, mostrando el estado final en lugar de borrar el estado.

No debe: cambiar maqueta, tokens, tamaños, texto ni añadir movimiento que el mapa de bandas no pidió. Sin transición en `height`, `width`, `top`, `margin` ni `left`. Nunca animar el foco.

### Salida de la etapa

`node scripts/audit.mjs` sobre el armazón está limpio en el nivel estático; cada par de tokens cumple su suelo con la razón medida escrita en `CONTRACT.md`; el armazón se renderiza a 360 y 1280 sin desbordar; cada transición del armazón corresponde a una fila de `MOTION.md`; la rama de movimiento reducido renderiza cada estado.

## Etapa 4 — Constructores en paralelo

El contrato y la especificación de movimiento se congelan antes de que nadie construya, porque el trabajo en paralelo multiplica lo que el contrato deja abierto.

1. **Sección piloto.** Construye en solitario la sección más arriesgada —la banda de la que el plan está menos seguro— y corre la auditoría estática más un render a 360 y 1280. Un plan que falla en el piloto falla barato aquí y caro después de que cuatro constructores lo hayan seguido.
2. **Reparte a dos o cuatro constructores**, un grupo de secciones cada uno, con el mismo encargo relleno:

   ```text
   Construyes <grupo de secciones> de <página>. Lee DESIGN_PLAN.md, CONTRACT.md y MOTION.md; los tres están cerrados.
   Usa el bloque de tokens y las primitivas tal como están.
   Implementa estos estados, todos: <lista>.
   Aplica las filas de movimiento que nombran tus secciones por clase o atributo de datos; no escribas un keyframe.
   Escribe solo estos archivos: <rutas>.
   No añadas color, radio, tamaño de letra, sombra, dependencia, transición ni línea de texto.
   El texto viene del léxico de DESIGN_PLAN.md; ningún titular del léxico genérico.
   Mantén el orden DOM igual al orden visual y el anillo de foco visible.
   Antes de entregar corre `node scripts/audit.mjs <tu archivo>` y arregla tus propios bloqueos.
   Informa: archivos tocados, estados implementados, recuento de auditoría, lo que los tres documentos no respondieron.
   ```

3. **El mismo contenido en todas partes.** Un fixture con el texto, los números y los estados reales para cada constructor. Una sección que solo queda bien con lorem todavía no está construida.
4. **Fusiona en un orden**, el responsable de especificación: ningún hex fuera del bloque de tokens, ninguna clase duplicada o en conflicto, ninguna transición fuera de `MOTION.md`, ninguna rejilla uniforme dos veces seguidas, y las bandas siguen alternando como dice el mapa. Cuatro secciones correctas por separado aún pueden leerse como cuatro páginas grapadas.

Salida: todas las secciones integradas, `grep` de hex fuera del bloque de tokens vacío y la auditoría estática de cada constructor limpia.

## Las tres puertas

Las puertas están separadas porque pueden contradecirse, y la página solo pasa cuando pasan las tres. Ejecútalas en este orden: números, uso real y percepción al final sobre la página asentada.

```sh
node scripts/audit.mjs dist/index.html                      # pasada estática, sin dependencias
node scripts/audit.mjs dist/index.html --render --viewport 360x800
node scripts/audit.mjs dist/index.html --render --viewport 1280x900
```

Sin Playwright, o sin Node en el entorno: ejecuta `scripts/measure.js` como expresión en ese navegador a los dos anchos, guarda cada resultado y fusiónalo con `--report qa/measured-360.json`.

### Puerta A — geometría, números y slop

| Comprobación | Pasa |
| --- | --- |
| Bloqueos de `audit.mjs` | 0 |
| Slop Score | por debajo del 5 %, calculado con la tabla de señales e informado con ellas |
| Léxico genérico en el render | 0 apariciones, salvo que el dominio use la palabra literalmente y el plan lo diga |
| Rejillas uniformes y composiciones de banda repetidas | contadas, dentro del presupuesto del plan |
| Las cuatro marcas por defecto | 0, salvo que DESIGN_PLAN.md lleve la frase que las gana |
| Contraste del texto | 0 elementos por debajo de 4.5:1; texto grande por debajo de 3:1 también falla |
| Objetivos menores de 24 px | 0 |
| Desplazamiento horizontal a 360 | `document.scrollingElement.scrollWidth ≤ innerWidth + 1`, ningún elemento cruzando el borde derecho |
| Deriva de paleta | valores hex distintos ≤ número de tokens del plan |
| Radios | no un mismo radio en cada caja; los pares anidados comparten centro |
| Movimiento | sin transición en propiedades de maqueta; rama `prefers-reduced-motion` que muestra el estado final |
| Foco | visible en cada elemento interactivo |
| Control solo en hover | 0 controles destructivos o de cierre que aparezcan solo al pasar el puntero |
| Estados | vacío, error, carga y pulsado ejercitados en el render, no solo en el marcado |

### Puerta B — percepción y creatividad

| Comprobación | Pasa |
| --- | --- |
| Primera mirada | un objeto, y es el objeto de la tarea |
| Entrecerrar los ojos | los grupos previstos sobreviven al desenfoque |
| Escala de grises | los límites previstos permanecen sin color |
| Recuento | regiones, énfasis, acentos en competencia y opciones del primer viewport nombrados y dentro del plan |
| Firma | un dispositivo, presente, operable o informativo, no decoración |
| Tensión | las tres de SKILL.md §5 son medibles en el render: display a 4× el cuerpo donde la pantalla lleva un solo mensaje, una banda 8:2 contra una superficie 9:1 que sigue desigual tras el reflujo, un medio vivo con su motor nombrado |
| Movimiento arriesgado | el elegido en la etapa 2 se ve en la página construida, no se ha amortiguado |
| Superficie real | la superficie de interfaz del plan lleva datos reales y es operable, no una ilustración |
| Texto | se lee como este dominio; una frase que pudiera estar en la página de un competidor es una señal |
| Propósito del movimiento | cada transición nombra un evento del usuario o un descubrimiento; nada decorativo se repite por banda |
| Convergencia | no se lee como la página del proyecto anterior: fondo, tipo y esqueleto difieren, o la frase está en el plan |
| Distinción | preguntado «qué es este producto», alguien que lo ve por primera vez responde con este producto, no con su categoría |
| Variantes de plantilla | un fondo oscuro con acento neón, una tarjeta translúcida de cifras a la derecha o una caja esqueleto gris en lugar de contenido falla a primera vista, diga lo que diga la puntuación de slop |

La puerta B no baja una barandilla para hacer la página más interesante ni pide un retoque de color donde el problema es la composición. Su veredicto es pasa, falla o sin verificar, con una observación concreta por fila; «se ve bien» no es un veredicto.

**Una variante no es una excepción.** El fondo oscuro con acento neón, la tarjeta translúcida de cifras a la derecha y la caja esqueleto gris (run 1 / run 2, dos barras grises idénticas donde debería haber contenido) son la misma plantilla con otra ropa. Una página que lleve cualquiera de ellas falla la puerta B aunque la puerta A informe de un 0 % de slop, y el veredicto nombra la variante. Ninguna puntuación la compensa.

### Puerta C — uso real, móvil y teclado

| Comprobación | Pasa |
| --- | --- |
| Orden de tabulación | sigue el orden del DOM, alcanza cada control, sin trampa |
| Foco | visible en cada parada, no recortado por `overflow: hidden`, no perdido tras un cambio de estado |
| Tacto a 360 | acción principal al alcance del pulgar, objetivos ≥ 44 px cuando el pulgar es la entrada, sin vecinos que se pulsen por error |
| Zoom | texto al 200 % y página al 200 % no pierden contenido ni controles |
| Estados | vacío, error, carga y éxito operables solo con teclado; recuperación alcanzable |
| Movimiento reducido | la preferencia se respeta y cada estado sigue mostrándose |
| Paridad de entrada | nada exige hover o un puntero preciso sin equivalente de teclado o tacto |

### El bucle

1. Reúne los hallazgos de las tres puertas en una lista ordenada por gravedad, cada uno con el elemento y la puerta que lo encontró.
2. Arregla: los de A y C van al constructor dueño del archivo; un hallazgo que necesita otro token, banda o personalidad de movimiento va al director como enmienda; un fallo estructural de B vuelve a la etapa 2, no a un retoque de color.
3. Vuelve a correr los mismos comandos a los mismos anchos, vuelve a renderizar, mira las dos imágenes y repite las comprobaciones perceptivas y el Slop Score. Una pasada caduca con la siguiente edición.
4. Tres rondas sobre el mismo hallazgo y va al informe como abierto, con lo que se intentó. Un bloqueo nunca se cierra bajando un umbral, añadiendo una excepción o borrando el elemento que falla, y el Slop Score no se cierra quitando una señal de la tabla. Si un objetivo mide 20 px porque el plan dijo 20 px, el plan está mal.

### `QA_REPORT.md`

```markdown
# Informe de puertas
Página: <ruta>   Commit: <sha>
## A · números
| Ronda | Comando | Viewport | Slop | Bloqueos | Marcas | Contraste | < 24 px | Desborde |
| 1 | audit estático | | | | | | | |
| 2 | audit --render | 360x800 | | | | | | |
| 3 | audit --render | 1280x900 | | | | | | |

Señales de slop: <señal, elemento, peso> · Puntuación: <%> · Aciertos de léxico: <n>

## B · percepción
Primera mirada: <objeto> · Entrecerrar: <grupos> · Grises: <límites>
Recuento: <regiones, énfasis, acentos, opciones> · Firma: <dispositivo, ¿operable?>
Movimiento arriesgado: <presente o amortiguado> · Superficie real: <qué y dónde> · Texto: <dominio o genérico>
Convergencia: <difiere, o la frase> · Distinción: <la respuesta de quien lo ve por primera vez>
Veredicto: pasa / falla / sin verificar

## C · uso real
Tabulación: <resultado> · Foco: <resultado> · Tacto a 360: <resultado> · Zoom: <resultado>
Estados con teclado: <resultado> · Movimiento reducido: <resultado> · Paridad de entrada: <resultado>

## Arreglado
<hallazgo, puerta, elemento, cambio, estado revisado>

## Abierto
<hallazgo, qué se intentó, por qué sigue abierto>

## Sin verificar
<anchos y estados que ninguna puerta renderizó, y qué haría falta>
```

Las puertas cuentan y comparan; ninguna sustituye mirar. Una puerta A limpia con un render sin abrir, o una puerta B firmada con una captura que nadie vio, están sin verificar, y decir otra cosa es el único fallo que este modo no puede arreglar después.

## El prompt

Pega esto con el objetivo y el encargo. Corre en un arnés multiagente como cuatro etapas delegadas y tres pasadas de revisión, y en un solo agente como pasadas separadas conservando los artefactos.

```text
Ejecuta una construcción de página con el orquestador Gestalt.
Lee primero skills/gestalt-ui-review/SKILL.md y skills/gestalt-ui-review/references/orchestrator.md. Sigue las cuatro etapas en orden y después las tres puertas. No mezcles etapas ni puertas, y no empieces una etapa antes de que exista en disco el artefacto anterior.

Objetivo: <página, ruta o archivo>
Encargo: <qué debe hacer la pantalla, para quién, el único malentendido>
Anchos: 360 y 1280. Objetivo de Slop Score: por debajo del 5 %.

Etapa 1 — Explorador de referencias. Lee design/REFERENCE_LOG.md y escribe REFERENCE_SCOUT.md: la pregunta visual, tres a cinco referencias que abriste de verdad (al menos dos nuevas para el registro, al menos dos directorios), cada una con rejilla, densidad, tipografía, material, interacción, movimiento, tres palabras del dominio y un mecanismo a adoptar y uno a rechazar, y lo que todas comparten. No propongas maqueta ni escribas código.

Etapa 2 — Director de arte. Lee REFERENCE_SCOUT.md, el encargo y el sistema existente, nada más. Escribe DESIGN_PLAN.md con tres direcciones, la tabla de cinco ejes, un movimiento arriesgado por dirección, el intercambio y la elección, el mapa de bandas, la tabla de tokens con suelos, cada estado, un detalle firma, el léxico del texto con sus cinco frases prohibidas, el presupuesto de repetición de maqueta, las jugadas prohibidas y la auditoría de convergencia y slop. No escribas código de implementación, no fijes tiempos de movimiento, no hagas aritmética CSS.

Etapa 3 — Responsable de especificación y responsable de movimiento en paralelo. CONTRACT.md, el bloque de tokens, el armazón y las primitivas con la aritmética de bordes de recipes/ y el contraste medido de cada par de tokens; MOTION.md para cada evento, dueño de toda transición, efecto de desplazamiento e intención de hover, con su estado final de movimiento reducido. Congela ambos juntos.

Etapa 4 — Constructores. Construye la sección piloto y audítala, luego reparte a como mucho cuatro constructores, un grupo de secciones cada uno, leyendo los tres documentos. El texto solo del léxico. Integra en orden de página y comprueba hex fuera del bloque de tokens.

Puerta A — números y slop: auditoría estática y luego --render a 360x800 y 1280x900, hasta cero bloqueos, Slop Score por debajo del 5 %, cero aciertos de léxico genérico, cero marcas sin frase, cero fallos de contraste, cero objetivos menores de 24 px, sin desplazamiento horizontal, sin transición de propiedades de maqueta.
Puerta C — uso real: orden de tabulación y foco, tacto a 360, zoom al 200 %, estados con teclado, movimiento reducido, paridad de entrada.
Puerta B — percepción: primera mirada, entrecerrar los ojos, grises, recuento, tensión, firma, movimiento arriesgado, superficie real, texto, propósito del movimiento, convergencia contra el registro, distinción. Mira los dos renders.

Escribe QA_REPORT.md con las tres secciones y las señales del Slop Score, añade la fila publicada a design/REFERENCE_LOG.md e informa: las referencias y qué cambiaron, las tres direcciones y por qué ganó una, los resultados de las puertas, el Slop Score, lo abierto, lo que no pudiste verificar. Nunca escribas «verificado» sobre algo que no renderizaste.
```

Dos añadidos que importan más de lo que parecen:

- **Contexto limpio entre etapas.** En un solo agente, borra la transcripción de la etapa antes de la siguiente y conserva solo el artefacto. Un constructor que recuerda el razonamiento del director empieza a volver a decidirlo.
- **Un dueño por archivo.** Dos constructores editando una hoja de estilos se fusionan en un tercer diseño que ninguno planeó, y la puerta A informa de fallos que nadie escribió.

## Cuando un rol no puede correr

| Situación | Qué hacer |
| --- | --- |
| Sin navegación para la etapa 1 | Detente y dilo. Un explorador de memoria es la media del modelo con citas, y NC-1 no es verificable. |
| Sin render para la puerta A | Marca la puerta sin verificar, no entregues nada como «pasado» e informa de lo que falta. |
| Un solo modelo | Corre las cuatro etapas y las tres puertas como pasadas separadas con contexto limpio y conserva los artefactos. La separación, no el número de modelos, es el mecanismo. |
| Un sistema de diseño existente | El plan cita sus tokens y el responsable de especificación los mapea; las puertas revisan la página, no el sistema. |
| Sin presupuesto de movimiento | Escribe `MOTION.md` igualmente, con cada evento mapeado a «cambio instantáneo de estado», y dilo en el informe. Un movimiento sin mapear es peor que ninguno. |
| Un arreglo estrecho | Salta el modo. SKILL.md §1 y §7 bastan; cuatro artefactos para un botón son coste sin retorno. |

## Lo que esto no afirma

La separación es una estructura que funciona, no un efecto medido: aquí no hay ningún estudio que compare la salida de varias etapas con una sola pasada sobre el mismo encargo. Lo que puede afirmarse es lo que los artefactos hacen comprobable: las referencias se abrieron y se registraron, las direcciones difieren en ejes nombrados, los tokens tienen una fuente, cada transición corresponde a un evento, el texto se rastrea a un léxico, y el último render se contó a dos anchos y se miró. Todo lo demás es un juicio que alguien tiene que hacer mirando, y el informe debe decirlo.
