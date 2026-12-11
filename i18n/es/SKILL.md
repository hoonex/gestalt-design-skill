---
name: gestalt-ui-review
description: Diseña, audita o refina la interfaz de un sitio o una app cuando el usuario puede leer mal qué va junto, qué importa primero o qué hacer después, y cuando el resultado debe sentirse propio y cuidado en lugar de genéricamente ordenado. Parte de la evidencia sobre agrupación perceptiva y carga cognitiva, compara direcciones estructuralmente distintas y verifica el diseño elegido en estados reales de la interfaz. No sirve para cambios solo de backend ni para arreglar una línea de texto.
---

# Revisión de UI Gestalt

Diseña para lo que una persona percibe y hace, no para cuántas reglas se aplican. La agrupación, la relación figura–fondo y la saliencia se resuelven en unos cientos de milisegundos, antes de que nadie lea una palabra: una pantalla se ve primero como imagen y se lee después como documento. Por eso un límite equivocado no es una cuestión de gusto: cuesta un tiempo de búsqueda que ningún pulido devuelve. Y una composición puede agrupar todo bien y aun así resultar olvidable, así que aquí se revisan las dos cosas.

Cada principio de abajo lleva tres cosas: cómo funciona, qué predice y qué puedes contar o comprobar en la pantalla real. Las cifras de estudios controlados van citadas; los umbrales que son solo convención se marcan como convención. El tamaño de efecto de un artículo es evidencia sobre su muestra, nunca una medición de tu pantalla. Esto es un flujo de revisión e implementación, no el modelo Gestalt de Variant ni una reconstrucción de su interior.

## 1. Fijar el brief visual

Escribe el usuario objetivo, la pantalla y su estado actual, la siguiente acción más importante y la información necesaria para decidir o actuar. Después escribe, en palabras del usuario, la única mala lectura que esta pantalla evita: «¿este descuento vale para los dos artículos?», «¿cuál de estos dos botones guarda?». Cada decisión posterior responde a esa frase o se elimina. Separa las restricciones reales (comportamiento, semántica del texto, seguridad, accesibilidad, dispositivo) de lo que es estilo negociable. En una interfaz existente, captura una base en el viewport relevante y distingue lo observado de lo supuesto. Si la página cambia de estado, elige una secuencia real, no solo la primera pantalla.

Antes de explorar maquetas, fija un contrato de diseño ligero. Si el proyecto tiene sistema y componentes permitidos, síguelos; si no, registra un conjunto pequeño y propio de roles de tipografía, espaciado y color semántico. Comprueba la procedencia y el uso permitido de los recursos y la evidencia detrás de las afirmaciones públicas. Usa la prueba de función y el bucle de revisión renderizada del manual; no prohíbas un motivo solo porque un modelo lo use mucho, salvo los valores por defecto de la sección 6, que necesitan una razón específica de esta pantalla para quedarse.

En un diseño visual sustancial, busca referencias tú mismo antes de fijar una dirección: define una pregunta visual, busca un precedente cercano y otro que contraste, y abre las fuentes reales. Usa el registro de exploración del manual y forma tu propia tesis de diseño antes de implementar. Si no puedes navegar, dilo y continúa con una dirección marcada como no verificada; los enlaces que te dan o que vienen con la habilidad no demuestran descubrimiento propio.

### Extraer tres cosas, no un nombre

Una dirección que cita una referencia y luego entrega la misma pantalla que todas las demás no ha usado la referencia: ha vestido su propio valor por defecto. Extrae exactamente tres cosas de la fuente que abriste, porque tres son las que sobreviven al viaje hasta el código:

| Extracción | Qué anotar | Cómo suena en números |
| --- | --- | --- |
| Proporción tipográfica | el tamaño de display frente al del cuerpo, y dónde ocurre el salto | «84 px sobre 17 px, 4,9×, el salto colocado entre la afirmación y su única línea de prueba» |
| Esqueleto | cómo se parte la primera pantalla, qué lado lleva el peso, hasta dónde llega el trabajo | «división 7:5 en 1120 px de 1280, la columna izquierda se detiene al 62 % de altura, la superficie de trabajo llega al borde derecho» |
| Una técnica viva | el movimiento, la luz o el material que hace que la pantalla parezca hecha de algo, y la propiedad que lo produce | «la placa va 40 ms por detrás de su propia sombra al hacer scroll, así que se lee levantada del suelo» |

Escribe las tres filas en `DESIGN.md` junto a la página, con la URL, la fecha en que la abriste y el viewport, y lleva cada fila a una línea de código: la proporción como un par de `clamp()`, la división como `grid-template-columns`, la técnica como la propiedad que de verdad mueve o ilumina. Una fila que nunca llega a la hoja de estilos es una nota sobre el sitio de otro; la extracción ocurrió cuando el código le debe su forma. Bajo el orquestador de la sección 9, esas mismas tres filas van en `DESIGN_PLAN.md`. Si las filas no se pueden rellenar con fuentes que abriste, tienes un moodboard y la dirección aún no está especificada.

Para saber dónde mirar, el [directorio de referencias](references/reference-directory.md) reúne sesenta sitios comprobados y ordenados por situación, con su alcance gratuito.

### Los recursos se buscan, no se arrastran

Un set de iconos fijo, un paquete de ilustraciones de stock o una biblioteca de componentes que cada build alcanza es cómo productos distintos terminan pareciendo la misma plantilla. Trata cada icono, imagen, fuente y referencia de movimiento como material para esta pantalla:

- **Un servicio o marca existente.** Extrae lo que realmente usa antes de dibujar nada: abre el sitio en vivo, toma los SVG y las imágenes de producto, y lee los tokens de color y la tipografía de la hoja de estilos o del paquete del sistema de diseño. Usa esos archivos en vez de redibujar. Guarda licencia y fuente de cada uno. Un logo redibujado, un icono genérico recoloreado o un color de marca aproximado es un defecto que quien revisa ve antes que cualquier problema de maquetación.
- **Un producto nuevo.** Busca fuentes de iconos, ilustraciones, fotos y movimiento con licencia abierta que encajen con el dominio —un estudio geológico no usa los mismos glifos que una app de chat— y registra la consulta, la fuente, la licencia y por qué esa. Esa búsqueda ocurre por proyecto; el set de la vez anterior no es un punto de partida porque siga en la carpeta.
- **Ninguno de los dos.** Dibuja las pocas marcas que la pantalla necesita de verdad, o lleva el significado en tipografía y geometría en vez de iconos, y di cuál. Un set pequeño hecho para esta pantalla supera a uno grande prestado de otro sitio.

Comprobación: si no puedes nombrar de dónde vino un recurso, vino de una costumbre. Si dos productos en los que trabajaste visten la misma familia de iconos, a uno no se le miró.

## 2. Agrupar va antes que decorar

### 2.1 Quién gana primero

Nadie lee una maqueta y luego la agrupa: la agrupación llega con el primer vistazo. Las señales no pesan igual y, cuando dos se contradicen, gana la más fuerte aunque el autor quisiera otra cosa.

| Señal | Fuerza | Qué hace | Qué cuesta cuando falla |
| --- | --- | --- | --- |
| Conectividad uniforme | máxima | un contorno continuo, un fondo común o un conector forman una unidad | une elementos sin relación y ningún espacio lo deshace |
| Región común | muy alta | un límite que encierra define la pertenencia | un borde falso engaña más que uno ausente |
| Proximidad | alta | un hueco mayor separa grupos | es ambigua si el hueco interno varía menos de 2:1 |
| Similitud | media | misma forma, peso, color o tamaño implica mismo rol | inventa una familia entre controles sin relación |
| Continuidad y alineación | media | un eje o borde compartido implica secuencia | impone una retícula sin significado |
| Destino común | según el caso | el movimiento coordinado implica estado compartido | sugiere un estado que no se comparte |
| Cierre | baja | el ojo completa un todo implícito | esconde una etiqueta o un estado |

La conectividad y la región común actúan temprano y pueden imponerse a la proximidad y a la similitud (Palmer y Rock, 1994; Palmer, 1992): una caja que encierra agrupa su contenido aunque el espaciado o el color digan otra cosa. Así que sube desde la herramienta más débil que arregle la mala lectura: primero espacio, luego alineación, luego un conector, luego una región; el color es el último recurso y nunca funciona solo. Un borde no es un separador neutro: es la afirmación de agrupación más ruidosa de la pantalla.

### 2.2 Una región es una afirmación de significado, y una falsa está medida

Brumby y Zhuang (CHI 2015, N=36) pidieron encontrar palabras en menús de 36 elementos, variando el orden semántico y la agrupación visual:

- Los menús ordenados por significado se buscaron en 3,34 s frente a 4,23 s con los mismos elementos al azar: un 21 % más rápido antes de tocar ningún estilo.
- Con agrupación visual, los grupos semánticos grandes tardaron 3,04 s frente a 3,62 s de los pequeños: otro 16 %.
- En menús desordenados, la agrupación visual hizo la búsqueda **más lenta**: 4,51 s frente a 3,95 s sin cajas (p = ,03).

De ahí sale la regla: una tarjeta o un panel se gana su borde solo cuando lo que contiene comparte un significado que el usuario ya tiene, y pocos grupos grandes con sentido ganan a muchos pequeños. «Cada sección es una tarjeta» no es orden neutro: afirma pertenencias que son falsas, con un coste medido de alrededor de un séptimo del tiempo de búsqueda. Cuenta las regiones de una pantalla. Si dos contiguas podrían fusionarse sin crear una mala lectura, fusiónalas, y deja el espacio donde el significado ya es evidente.

### 2.3 Principio por principio: mecanismo, regla, comprobación

- **Proximidad.** Lo cercano se lee como una cosa; es la herramienta de agrupación más barata y menos invasiva. Mantén el hueco entre grupos al menos el doble del hueco interno, y etiqueta, valor, ayuda y error dentro del mismo hueco. Comprobación: en escala de grises, borra mentalmente todos los bordes. ¿Sigues pudiendo dibujar los grupos buscados? Si no, el espacio no está trabajando.
- **Similitud.** Una gramática visual compartida (forma, peso, tamaño, posición) dice «mismo rol», no «misma importancia». Nunca cargues significado solo con el tono: cerca del 8 % de los hombres tiene una deficiencia rojo–verde. Comprobación: el mismo componente en dos roles distintos, o dos roles vestidos con el mismo componente, es un defecto aunque se vea tranquilo.
- **Región común.** Úsala cuando espacio y alineación de verdad no puedan sostener el límite, o cuando la región sea operable (una fila seleccionable, un panel arrastrable). Un límite es una afirmación; los límites anidados multiplican afirmaciones, así que deja dos niveles como máximo.
- **Conectividad uniforme.** Una línea, un fondo compartido o un conector unen más de lo que un hueco separa. Úsalos para atar un control a su propia etiqueta o a su propio estado, y nunca para atar un valor a la fila equivocada.
- **Figura–fondo.** Una figura por vista, y debe ser el objeto de la tarea. Sube el contraste de ese objeto y baja todo lo que compite antes de agrandar nada. El texto de cuerpo necesita al menos 4,5:1 contra su fondo (WCAG 2.2 AA); un control deshabilitado que no lo cumple es un defecto de usabilidad disfrazado de estado.
- **Continuidad y alineación.** Un eje compartido se lee como secuencia, así que el orden visual debe ser el del DOM y el del tabulador, también tras el reflujo. El error de un campo pertenece al eje de ese campo, no a un aviso global.
- **Destino común.** El movimiento es una señal fuerte y barata de «esto cambia junto». Úsala solo cuando sea cierto y acompáñala de una señal que no sea movimiento. En una interfaz con sensor en vivo u óptica, comprueba aparte si la animación afecta al dispositivo, no solo a la persona.
- **Cierre.** Una forma incompleta puede percibirse entera: útil en iconos reconocibles y vistas previas, peligrosa en etiquetas, estados e instrucciones, que el ojo completará con gusto y mal.
- **Prägnanz.** El ojo prefiere la lectura más simple, así que una ruptura deliberada de la retícula o de la simetría se lee como significativa. Eso la vuelve una herramienta: úsala una vez, donde el significado sea real.

### 2.4 La jerarquía tiene una geometría medible

Ma (2025, Applied Sciences, N=57) varió tamaño y distancia en formas superpuestas, tangentes y separadas. La superposición produjo la jerarquía percibida más fuerte; tangentes y separadas no diferían de forma significativa a igual tamaño; en elementos separados fue la diferencia de tamaño la que restauró la jerarquía. Así que para decir «B pertenece a A», superpón o anida; para decir «B es otro nivel, no un hijo», separa y cambia el tamaño. Dos elementos lado a lado con el mismo tamaño se leen como pares, por mucho que el texto insista en lo contrario.

Los principios también se acumulan. Zheng et al. (2025, IEEE ICCE-Asia, N=60, seguimiento ocular) aplicaron similitud, proximidad y cierre juntos y midieron un 28 % menos de tiempo de búsqueda de información y un 35 % más de precisión que en las interfaces más débiles. Burch et al. (2025, VINCI, N=17) hallaron que las interfaces que respetan proximidad, similitud, región común y figura–fondo producen trayectorias de ratón y tiempos de tarea más cortos; con 17 participantes, léelo como dirección, no como tamaño de efecto. Aplicar bien un principio es el principio; una pantalla que rompe uno mientras respeta los demás sigue leyéndose como ruido.

### 2.5 Cuando las señales chocan

Por defecto gana la señal más fuerte, pero decide la tarea. La similitud no debe imponerse a un límite de grupo más claro, la elegancia no se impone a la operabilidad y el orden decorativo no se impone al orden de lectura. No fuerces una única acción principal en un flujo que de verdad tiene dos opciones equivalentes: eso es una jerarquía falsa, y hace más lentas las dos.

## 3. Las leyes que fijan tiempo, atención y memoria

La agrupación decide qué va junto. Estas leyes deciden cuánto tarda el paso siguiente y qué queda después.

| Ley | Qué predice | Regla de diseño | Cómo comprobarlo |
| --- | --- | --- | --- |
| Búsqueda de rasgo y de conjunción (Treisman y Gelade, 1980) | un objetivo único en un rasgo se encuentra en paralelo; uno que solo se distingue por una combinación se busca en serie, elemento a elemento | haz único en una dimensión lo que el usuario debe encontrar: una forma rellena entre contornos, no un círculo de color entre cuadrados de color | desenfoca las etiquetas: ¿sigue localizable de un vistazo? |
| Hick–Hyman (Hick 1952; Hyman 1953) | el tiempo de decisión crece con log₂ de opciones equiprobables y discriminables; cada duplicación añade un incremento casi constante | 5±2 opciones reales en la primera pantalla; el resto va a una segunda decisión en vez de encogerlo todo | cuenta los controles del primer viewport que responden a «¿y ahora qué?» |
| Fitts (1954) | el tiempo de movimiento crece con la relación distancia/tamaño, log₂(2D/W) | objetivos principales de al menos 44×44 CSS px (24×24 es el mínimo de WCAG 2.2, 44–48 la convención de plataforma); lo que se usa junto, cerca; lo destructivo, fuera del camino principal | alcanza la acción principal con el pulgar en 390 px; mide la separación del par que la gente compara |
| Miller y Cowan | la amplitud es de unos 7±2, pero el foco de atención limitado retiene unos 4 bloques (3–5) | agrupa en 3–5 grupos con sentido por vista; agrupa solo por un significado que el usuario ya tenga | cuenta grupos, no elementos; ¿puedes nombrar cada grupo en dos palabras? |
| Von Restorff (1933) | en un conjunto homogéneo se recuerda mejor el único elemento distinto | como mucho 1–2 énfasis por vista; si tres cosas gritan, nada queda aislado | entrecierra los ojos un segundo: ¿qué única cosa ves? Si son dos, elige |
| Posición serial | se recuerdan mejor el primero y el último de una secuencia; el medio se pierde | pon la acción segura por defecto y la salida en los extremos de una lista o navegación | elige un elemento del medio: ¿se encuentra en menos de dos segundos? |
| Pico–final (Cockburn, Quinn y Gutwin, CHI 2015) | la experiencia recordada sigue al pico y al final juntos; cambiar solo uno no cambió la preferencia en su estudio, y todas las series exigían el mismo esfuerzo total | diseña el marco de finalización y el de recuperación de error con el mismo cuidado que el inicial | captura la última pantalla del flujo y su peor estado; ¿publicarías cada una sola? |
| Zeigarnik (1927) | las tareas interrumpidas e inacabadas se quedan en la mente | muestra lo que falta, no solo lo hecho; que el progreso sea honesto | ¿el flujo dice «3 de 5» o solo dibuja una barra? |
| Umbral de Doherty (Doherty y Kelis, 1982) | una respuesta por debajo de unos 400 ms mantiene atención y flujo; 0,1 s se lee como instantáneo, 1 s mantiene el hilo, 10 s lo pierde (Nielsen, 1993) | acusa cada pulsación al instante con un estado pulsado; pasado 1 s, muestra progreso y una forma de cancelar | pulsa el control más lento y mide cuánto tarda en parecer pulsado |
| Estética–usabilidad (Kurosu y Kashimura, 1995; Tractinsky, 1997) | las interfaces atractivas se valoran como más usables de lo que son | trata la belleza como una máscara sobre defectos: verifica el éxito de la tarea aparte y no lo deduzcas del acabado | pide a alguien que ve la pantalla por primera vez que complete la tarea, no que puntúe el aspecto |
| Carga cognitiva (Sweller; efecto de atención dividida) | la carga extraña viene de separar lo que debe integrarse o de duplicar en redundancia | mantén etiqueta, unidad y error sobre el control que describen; elimina leyendas repetidas; mide la carga con instrumentos validados (Darejeh, Marcus, Mohammadi y Sweller, 2026, Human Factors) en vez de suponerla | ¿hay en pantalla una segunda copia de otra cosa de la pantalla? |

**Qué está medido y qué es inferencia.** Aquí se mezclan cuatro tipos de evidencia de fuerza distinta. Medido en interfaces reales: el coste de agrupar de Brumby y Zhuang, las trayectorias de Burch, la ganancia combinada de Zheng, el pico–final de Cockburn, la jerarquía por superposición de Ma. Medido en laboratorios de psicología con material que no es una interfaz: Hick, Fitts, Miller y Cowan, von Restorff, Treisman, posición serial, Zeigarnik. Convención práctica, no hallazgo: objetivos de 44 px, el umbral de 400 ms, el contraste de 4,5:1. Inferencia de diseño a partir de un hallazgo de laboratorio: mostrar un conteo de progreso porque lo inacabado se queda en la mente. Di sobre cuál te apoyas al justificar una decisión, y no asciendas una inferencia a medición.

## 4. Explorar la estructura antes de codificar

En un cambio material, compara una base y al menos dos direcciones sensatas con el **mismo** contenido y estado reales. Varía la estructura, no solo el color de acento, el radio, la tipografía o el espaciado. Si la tarea es estrecha, compara un cambio puntual contra la base. Para cada candidato, di qué se ve más fácil, qué puede volverse más difícil de descubrir y cómo distinguirlo. Elige una dirección o quédate con la base; no combines todas las ideas por defecto.

Da a cada dirección una **tesis de diseño** distinta: jerarquía editorial, espacio de trabajo tipo instrumento, superficie táctil u otra metáfora arraigada en este producto. La tesis debe cambiar al menos tres de: escala tipográfica, eje de composición, densidad, uso de imágenes y la interacción principal. La sección 5 enumera las tres tesis y las decisiones concretas de cada una.

### Comprobación obligatoria de divergencia estructural

Antes de renderizar cualquier dirección, rellena esta tabla. Si una fila es idéntica en los dos lados, ese eje aún no está diseñado: cámbialo o descarta la dirección. Cada eje es además una ley de la sección 3 disfrazada, así que cambiarlo cambia tiempo de decisión, alcance o forma recordada.

| Eje | Dirección A | Dirección B | Ley que mueve |
| --- | --- | --- | --- |
| Columnas en el primer viewport | | | Hick, agrupación en bloques |
| Dónde vive la acción principal (dentro del contenido, acoplada al lado, barra fija, en línea en una frase) | | | Fitts |
| Densidad sobre el pliegue (elementos o filas visibles) | | | Cowan, búsqueda de rasgo |
| Metáfora de interacción principal (pulsar, conmutar, arrastrar, desplazar, ninguna) | | | flujo, pico–final |
| Modelo de contenedor (tarjetas, una superficie compartida, texto abierto con reglas) | | | región común |

Después haz la prueba de bloques en escala de grises a 390 px y a ancho de escritorio: quita el color y luego el radio. El orden de lectura, los límites de grupo y la ubicación de la acción siguiente deben seguir difiriendo entre el par. Un par que solo recolorea, retipa o redondea de otro modo un mismo esqueleto falla y no es una segunda dirección. Registra el pase, el fallo y la única idea que conservas de la dirección rechazada.

### Ritmo de bandas

Un par puede pasar esa tabla y aun así salir con un defecto que ambos comparten: cada sección empieza en el mismo borde izquierdo, con la misma densidad, en una columna, así que la página se lee como una lista de bloques y no como una secuencia de ideas. Fija el ritmo antes de renderizar dibujando la página como bandas —una fila por sección con la posición de su titular, su número de columnas y su densidad— y dándole a cada banda la composición que su trabajo pide:

| Qué hace la sección | Composición | Por qué esta |
| --- | --- | --- |
| dice una cosa y termina (un lanzamiento, un resultado único, el marco de cierre) | centrada, medida estrecha | la simetría se lee como llegada; el ojo recibe un objeto |
| es donde el usuario trabaja (una tabla, un mapa, un tablero en vivo, una herramienta de comparación) | mesa de trabajo a todo el ancho, bordes usados | el espacio de trabajo se gana el ancho, y los márgenes lo apretarían |
| enumera iguales (funciones, especificaciones, un catálogo, una línea de productos) | retícula de tres o cuatro columnas | similitud y recuento, leídos en paralelo |
| enfrenta dos cosas, o pone una sobre su evidencia (antes/después, texto junto a prueba, detalle junto a su contexto) | división asimétrica, 1:2 o 2:1 | peso desigual hecho visible; el par se fija de un vistazo |
| da aire entre bandas fuertes (una nota, una instrucción, un aviso) | una columna, márgenes amplios, densidad baja | el descanso también es composición |

Después lee el boceto en busca de monotonía: si tres bandas seguidas comparten posición del titular, número de columnas y densidad, al menos una hace un trabajo que su composición niega. La alternancia por sí misma es el otro fallo: centro, izquierda, centro, izquierda sin razón es un patrón, no un ritmo; cada cambio tiene que responder a lo que hace la sección. Una dirección puede mantener una columna a propósito, una lectura editorial lo hace, pero entonces la variación tiene que pasar a la medida, la densidad y el filete entre bandas, y aun así tiene que verse. Revisa el mapa de bandas a 900 y 430 px, donde una división colapsa y una retícula pierde una columna: el ritmo tiene que sobrevivir al reflujo, no solo al escritorio.

El aire es una proporción, no lo que sobra. Una banda que llena su altura de borde a borde se lee apretada por bien agrupada que esté, y una página que rellena todas sus bandas con el mismo margen se lee uniformemente acolchada. Fija el reparto antes de los píxeles: una banda que dice una sola cosa se queda cerca de 8:2 o 7:3 de contenido frente a aire, una superficie de trabajo gana 9:1, y una banda que es una nota de descanso es casi todo aire. El reparto que falla es el par: 6:4 en todas las bandas es la densidad de una página que nadie decidió. Lee la proporción en el render banda por banda y comprueba que el aire esté donde la composición lo necesita: bajo un titular, no encima.

### Gravedad de lectura: Z, F y las esquinas en barbecho

El ojo entra donde empieza la lectura y sale donde termina —arriba a la izquierda dentro, abajo a la derecha fuera— y la diagonal entre ambos lleva la primera pasada. El diagrama de Gutenberg llama a esas dos esquinas área óptica primaria y área terminal, y a las dos que la diagonal se salta, arriba a la derecha y abajo a la izquierda, esquinas en barbecho. Viene de la maquetación de periódicos y es una convención tipográfica, no una medición: el seguimiento ocular en páginas reales muestra saltos, retrocesos y gente que va directa a lo que vino. Léela como el camino que fija la estructura de una pantalla cuando nada más tira, y como la razón por la que lo que se coloca fuera de él tiene que ganarse su sitio. Lo que sí predice se puede comprobar en el render.

Dos patrones, según cuánto hay que leer:

- **Z** para una pantalla con un mensaje y una acción: la marca o la primera afirmación arriba a la izquierda, lo segundo que merece saberse arriba a la derecha, la diagonal cruzando el centro y la acción con la que termina la lectura abajo a la derecha. Cada esquina sostiene un elemento; el centro de la diagonal es el único sitio donde no poner un bloque que compita. Un registro, un lanzamiento, un resultado único, un estado vacío y una confirmación son pantallas Z.
- **F** para una pantalla de texto, lista o feed: dos pasadas horizontales arriba —el titular y luego la primera línea de sustancia— y después un barrido vertical por el borde izquierdo que solo sigue los comienzos de línea. Por eso la columna izquierda lleva los titulares, las etiquetas y lo que distingue una fila de la siguiente, y una fila tiene que ser legible desde sus primeros 40 caracteres. Una tabla con las etiquetas de fila a la derecha, una lista de tarjetas con títulos centrados o una columna de precios que arranca la vista del nombre al que pertenece gastan el camino de barrido más fuerte en nada.

Los dos hablan de la primera pantalla; pasada ella, el ritmo de bandas de arriba es la estructura más fuerte. Refleja cualquiera de los dos en escrituras de derecha a izquierda, y revísalo donde un breakpoint colapsa dos columnas en una: una pantalla Z a 1280 se vuelve una columna a 390, donde el orden es la única distinción que queda, así que el elemento que estaba abajo a la derecha sigue el último en el DOM y en el orden de tabulación.

Comprobación: entrecierra los ojos ante la primera pantalla y sigue la diagonal. ¿Cruza el elemento que hay que encontrar primero y termina en la acción? Luego tapa el cuerpo de texto de una pantalla F y lee solo su borde izquierdo: ¿dicen los titulares por sí solos qué es la página? Un elemento en una esquina en barbecho no es un error cuando está pensado para no competir —un cambio de idioma, una nota legal, una insignia de estado, una segunda salida—; lo es cuando sostiene la única llamada a la acción, o el precio.

## 5. Oficio visual y dirección táctil

La agrupación decide dónde va cada cosa; el oficio decide si el resultado merece mirarse. Elige una tesis por dirección y llévala por los cinco parámetros: mezclar dos produce el punto medio seguro que se lee como genérico.

**Editorial.** Una columna medida, notas al margen, un salto tipográfico grande, filetes en vez de cajas, densidad baja, color usado como tinta. La interacción es leer: anclas, notas, evidencia desplegable. Sirve para escritura, documentación, archivos, todo donde el texto es el producto.

**Instrumento.** Retícula estricta, etiquetas mono pequeñas, controles del mismo material en relieve, datos densos, alineación dura, sin redondeos decorativos. La interacción es operar: interruptores, controles segmentados, teclas, un dial que cambia de estado. Sirve para herramientas, paneles, vistas comparativas, todo donde el usuario trabaja *dentro*.

**Táctil-líquido.** Un fondo neutro cálido, un color de material saturado, superficies suavemente extruidas, redondeo concéntrico, movimiento con muelle, controles que se hunden de forma visible. La interacción es tocar: pulsar, arrastrar, verter. Sirve para apps de consumo, incorporaciones, todo lo que debe sentirse en la mano.

Sea cual sea la tesis, respeta estos suelos. Cada uno es un mecanismo perceptivo, no una preferencia de estilo:

- **Jerarquía de superficies sin ruido de bordes.** Separa capas por tono y sombra, no con contornos de 1 px: un borde es una afirmación de región común, mientras el tono es profundidad sin pertenencia. Dos elevaciones bastan: elevada (`0 1px 2px rgba(60,40,20,.06)` más `0 24px 48px -32px rgba(60,40,20,.45)`) y hundida (`inset 0 1px 0 rgba(255,255,255,.6)`, `inset 0 14px 28px -24px rgba(60,40,20,.5)`). Tinta las sombras en cálido; una sombra negra sobre un fondo cálido se lee como suciedad. Como mucho dos filetes por pantalla, y solo donde una tabla o un corte de sección los necesite.
- **Geometría concéntrica.** Superficies grandes 20–28 px, controles compactos 12–16 px, píldoras seleccionables 999 px. El radio hijo es el del padre menos el relleno entre ambos, para que las curvas se lean como un borde continuo (buena continuación) y no como dos arcos que compiten. Un paso de redondeo por nivel de anidación; 8 px en todo es la marca de un sistema sin definir.
- **Contraste tipográfico.** Display al menos 2,5× el cuerpo, tracking −0,02 a −0,05 em por encima de 32 px, interlineado de cuerpo 1,5–1,65, medida de 42–66 caracteres, mono reservada a etiquetas, números e identificadores. Dos tamaños que difieren menos del 20 % no se leen ni como un nivel nuevo ni como la misma línea: suelen ser un error.
- **Color como material.** Un fondo que no sea `#fff` ni gris neutro, una tinta que no sea `#000`, un acento tomado de un material (arcilla, esmalte, mineral, tinta) y no del naranja por defecto de las interfaces. Un par semántico para atención y éxito, sin un tercer acento. Un solo acento es también el efecto de aislamiento en el plano del color: acentúa todo y nada destaca.
- **Pulsable significa pulsable.** Lo que un dedo puede tocar parece elevado y se hunde al pulsar: `scale(.97)` con 1 px abajo y sombra más cerrada, 120–160 ms, lo bastante rápido para acusar la pulsación dentro del umbral de 400 ms. El hover sube 1–2 px en 180 ms. El movimiento usa un muelle o `cubic-bezier(.22,1,.36,1)` entre 180 y 260 ms; respeta `prefers-reduced-motion` y nunca animes algo que mueve el foco.
- **Ritmo de espaciado.** Una escala de cinco a siete pasos (4, 8, 12, 20, 32, 52). La proximidad solo se lee cuando el hueco entre grupos supera el interno, así que mantén esa proporción en 2:1 o más; la escala es el instrumento que hace visible la proporción.

### La contención no es la insipidez

Quitar el slop no hace la pantalla; solo evita que sea una plantilla. Una página que retira el ornamento sin poner tensión en su lugar se lee como un primer borrador — fondo casi negro, tres líneas finas, una columna alineada a la izquierda, ningún objeto — y falla por la misma razón que una rejilla de tres tarjetas: nadie decidió nada. La contención es la ausencia de ruido, no la ausencia de contraste. Deja fuera el ruido y pon la tensión donde el ojo aterriza primero.

Tres tensiones, todas medidas en la primera pantalla, ninguna una opción de estilo:

| Tensión | Qué construir | Cómo leerla en el render |
| --- | --- | --- |
| Escala tipográfica extrema | donde la primera pantalla lleva un solo mensaje, un display a 4× el cuerpo o más, con el salto componiendo en vez de descansar un título sobre un párrafo | tamaño mayor ÷ tamaño del cuerpo (`audit.mjs --render` lo informa como displayRatio); por debajo de 2,5× es un tamaño con dos pesos |
| Asimetría y densidad | una banda cerca de 8:2 contenido-aire, una superficie de trabajo cerca de 9:1, una división de 1:2 o 2:1 que sigue siendo desigual a 390 px, una región densa junto a una silenciosa | los dos anchos de columna como proporción, elementos por banda, si la proporción sobrevive al breakpoint |
| Un medio vivo | una superficie que responde: luz desde una dirección real, grano que se desplaza con el scroll, una sombra que se alarga cuando el objeto se levanta, un muelle que sobrepasa dos o tres píxeles | nombra la propiedad que cambia y su motor: puntero, scroll, tiempo o datos |

Un formulario, un recibo o un documento también se ganan la tercera — grano de papel, tinta que se acumula en un borde presionado, un campo que se asienta en vez de saltar. «Nada se mueve porque el tema es serio» solo se permite como una frase escrita en `DESIGN.md` que diga qué hace la quietud por este tema, y entonces las otras dos tensiones sostienen solas la primera pantalla. Ninguna de las tres compra una excepción de contraste, foco o tamaño de objetivo: la tensión es composición, y una barandilla no se dobla por composición.

### Proporción de color: 60–30–10, y el acento por debajo de un décimo

El color se lee como área antes que como tono, así que cuánto ocupa cada uno importa más que con cuál combina. La regla, tomada de la impresión y la decoración de interiores, es 60–30–10: alrededor del 60 % un neutro dominante o fondo, 30 % un tono de apoyo, 10 % el acento. Un 70–25–5 más quieto es la misma regla para una pantalla que debe sentirse contenida y no viva. Ambas son convenciones. Lo que no es convención es el mecanismo detrás —la fuerza del acento es su escasez, el efecto de aislamiento de la sección 3— y una página lo pierde sin que nada parezca roto.

En UI las bandas se leen contra el área pintada, no contra el número de elementos.

| Banda | Proporción | Qué va ahí | Qué falla cuando se desplaza |
| --- | --- | --- | --- |
| Fondo | 60–70 % | el fondo de la página, las superficies mayores, el texto corrido | por debajo de ~55 % no queda descanso y todos los bloques compiten |
| Apoyo | 25–30 % | tarjetas, raíles, cabeceras, texto secundario, rellenos teñidos | cuatro o cinco tonos de apoyo es una paleta que nadie eligió |
| Acento | 2–10 % del color de la página, menos del 1 % como superficie | lo único que hay que hacer, más los pocos sitios donde el tono se repite con razón: el estado activo, una serie de un gráfico, una ilustración, la regla que marca una sección | por encima de ~12 % el acento es un segundo fondo y deja de señalar |

La proporción de superficie y la de color son números distintos, y en esa grieta se aplica mal la regla. Un botón primario de 120×40 en una ventana de 1440×900 es el 0,4 % de la pantalla; el acento de una UI es sobre todo tipografía, una regla, un icono y un control, y juntos son unos pocos por ciento de lo que el ojo lee como color. Así que la mitad útil es el techo —un acento que cubre un décimo de la página no es un acento— y el suelo solo se aplica donde el color es la composición: una pantalla de datos, un gráfico, una superficie de marca, una ilustración. Una página cuyo único acento es un botón primario cumple la regla, no la rompe. `scripts/measure.js` informa la proporción de superficie del documento entero; no la estimes desde la hoja de estilos, donde un botón es 100 % acento.

Elige el esquema por el trabajo, no por el gusto.

| Esquema | Qué hace | Para qué | Qué vigilar |
| --- | --- | --- | --- |
| Complementario | tonos opuestos, máxima separación a igual luminosidad | un acento fuerte sobre un fondo quieto, una alerta que no se puede perder | solo a escala de acento: dos complementarios grandes vibran y cansan la vista, y el texto pequeño falla el contraste antes en cualquiera de los dos |
| Monocromático | un tono variado en luminosidad y croma | pantallas densas en datos, gráficos, lectura larga, un sistema que debe crecer a muchos componentes | la jerarquía descansa solo en la luminosidad: revísala en gris y mantén 4,5:1 en el cuerpo |
| Análogo | tonos vecinos | superficies de producto tranquilas, cálidas, coherentes | figura y fondo derivan juntos; sepáralos por luminosidad, no por tono |
| Tríada | tres tonos equidistantes | pantallas juguetonas, infantiles, editorialmente ruidosas | uno de los tres es el acento y los otros dos viven dentro del 30 %; tres a la fuerza del acento es un carnaval |

El tono nunca lleva el significado solo (sección 2.3), y ninguna proporción de esta sección pesa más que el contraste: un acento del 5 % que sostiene texto sigue necesitando 4,5:1 contra lo que tiene detrás. En un tema oscuro las bandas se mantienen, pero el acento necesita más croma y algo más de área para leerse con el mismo peso, y un fondo teñido unos grados hacia el tono del acento es lo que mantiene coherente una pareja oscura.

### Un mecanismo por el que se recuerda la página

Una lista de información con un `<input>` corriente bajo cada fila es un esquema vestido de hoja de estilos: nada en ella enseña al lector algo que el texto no dijera ya. Antes de la maqueta, nombra la única cosa que esta página hace y ninguna plantilla podría, construida con el material del propio tema:

| La página trata de | Un mecanismo de su material |
| --- | --- |
| sonido | la entrada se oye antes de confirmarse: el valor suena como un tono y el campo muestra su propia forma de onda |
| profundidad, geología, archivo | el scroll es la excavación: cada banda se mueve a su ritmo y la costura de la capa de arriba queda visible en el borde superior |
| luz, óptica, pantallas | el puntero es la fuente de luz: las superficies se iluminan desde donde descansa, y un control presionado conserva su sombra en esa dirección |
| peso, carga, dinero | el total es el objeto: arrastrarlo lo reparte en filas, y las filas se deforman bajo lo que cargan |
| texto, expedientes, ley | el margen es el mecanismo: una cláusula abierta en su sitio estrecha la medida en vez de tapar la página |

Tres condiciones lo sujetan. Es **operable o informativo** — el rasgo único de una búsqueda de rasgo, no un adorno pintado encima; **sobrevive sin puntero**, con teclado y tacto alcanzando el mismo estado y el movimiento reducido mostrando ese estado en lugar de quitarlo; y **corre sobre el contenido real**, no sobre un array de demo que se derrumba en el primer estado vacío. Uno por página: un segundo mecanismo compite con el primero y el lector no se queda con ninguno. Se escribe en `DESIGN.md` antes del código, con una frase sobre qué cambia para el usuario: «quien liquida ve moverse el total mientras reparte, así que una fila mal tecleada aparece antes de enviar». Si el brief de verdad no tiene nada de donde hacer un mecanismo, esa frase tiene que decirlo; una página sobre mapas, dinero, tiempo, sonido, luz, texto o cuerpos casi siempre tiene uno.

### El movimiento es estado, no decoración

Un estado que aparece sin transición se lee como una recarga de página, y una entrada en cada banda se lee como una plantilla de stock. Las transiciones van donde algo que el usuario hizo o la app descubrió pasa a verse, y su tiempo sigue al acontecimiento:

- **Un cambio** (pestaña, filtro, paso, segmento, acordeón) entra con el panel nuevo desde el lado al que pertenece, 180–260 ms, mientras el viejo sale con el mismo movimiento. Deja el scroll y el foco donde estaban. Un fundido donde correspondía un deslizamiento esconde de qué dirección vino el contenido.
- **Una medida** (progreso, subida, un total que corre) interpola el valor que tiene de verdad. Una barra que salta al 60 % y se detiene es una decoración del progreso, y un indicador que pasa de 1 s necesita una palabra de estado.
- **Una consecuencia con partes** (una compuerta que abre, un cierre que suelta, un cajón que se despliega) las ordena por causalidad, cada parte dentro de la banda de 180–260 ms de arriba, 300–500 ms en total. Es el pico de la pantalla, así que es el único sitio donde valen los cien milissegundos extra.
- **Un rechazo** (código equivocado, envío bloqueado) responde una vez, por debajo de 400 ms, con una marca que permanece. Un campo que sigue temblando es una animación, no un estado de error.
- **Una entrada** es una por página como mucho, sobre el objeto del que trata la página, y nunca una que mantenga contenido invisible hasta que se desplace. Un fundido en cada sección es el mismo gesto repetido, y retrasa justo lo que debía leerse primero.

Anima `transform` y `opacity`; deja `height`, `width`, `top` y `margin` fuera de las rutas de interacción. Con `prefers-reduced-motion: reduce` cada transición pasa a ser un cambio de estado instantáneo que sigue mostrando el estado final: nunca un estado ausente, y nunca la misma decoración en un bucle más rápido. Luego comprueba: nombra cada transición que el usuario no provocó y dale una frase o quítala, y pulsa la acción principal y los dos cambios de estado que están a su lado para ver si algo se mueve.

## 6. Puerta de cierre: convergencia y marcas por defecto

Todo lo que un modelo añade por ser modelo se revisa aquí, una sola vez, contra la pantalla renderizada.

### Regla anticonvergencia

Antes de publicar, enumera los valores por defecto que este brief produciría sin ninguna decisión: en una landing suelen ser héroe partido con panel de demo a la derecha, tres tarjetas de funciones, botón píldora con degradado, fondo crema con acento serif en cursiva y una fila de números sin fuente. Marca cuáles sobreviven sin cambios. Si sobreviven dos o más, la pantalla es una plantilla con otras palabras y la dirección necesita una decisión estructural real de la sección 4. Un valor por defecto que sobrevive solo se permite con una frase sobre el trabajo que hace aquí y que una alternativa más sobria no podría hacer; un adorno deliberado que lleva el tono del producto es una razón válida, y también lo es un control que de verdad es una píldora.

### La paleta viene del producto, no de los ejemplos

Las diez direcciones de [references/example.md](references/example.md) y el sitio de este repositorio son diez respuestas, no la paleta de la skill. El papel crema, la tinta negra y el acento arcilla pertenecen a ese único producto. No los reutilices —ni la paleta de un solo ejemplo— salvo que el material, la luz o la marca de este producto den la misma razón. Fija fondo, tinta, acento y contraste de nuevo para cada pantalla: una terminal de trading nocturna, un formulario de clínica a mediodía y un muestrario de imprenta no comparten superficie. Si el resultado se puede confundir con uno de los ejemplos, cambia el fondo, la densidad o el eje de composición.

### Las cuatro marcas por defecto

Estas cuatro aparecen mucho más en pantallas hechas por modelos que en las humanas. No publiques ninguna sin una frase que nombre el trabajo que hace aquí y que una alternativa más sobria no podría hacer.

- **Etiqueta sobre el título (eyebrow).** Una línea pequeña en mayúsculas y con tracking amplio sobre un encabezado, que repite lo que el encabezado ya dice. En el conjunto de entrenamiento slop del benchmark Frontier Design de Contra Labs, el 93 % de las páginas de IA la usan en al menos la mitad de sus secciones, frente al 11 % de las humanas. Si la etiqueta lleva información real —una fecha, una categoría filtrable, un estado en vivo—, intégrala en el título o ponla a tamaño de lectura.
- **Palabra en cursiva en el titular.** Una palabra o frase del titular principal en serif cursiva para enfatizar. Ninguno de los diseños dorados humanos de ese benchmark lo hace. Consigue el énfasis con las palabras, el peso, el tamaño o un salto de línea.
- **Números de sección decorativos.** Prefijos `01, 02, 03` que disfrazan secciones independientes de pasos o páginas. Ninguna página humana del benchmark los numera. Deja un número solo donde identifique un objeto, un orden o un estado reales.
- **Flechas en botones y enlaces.** `→` o `↗` añadidos a una acción. La flecha delata a la familia del modelo: una pone `→` en el 96 % de sus páginas frente al 46 % de las demás, otra `↗` en el 94 % frente al 12 %. Deja `↗` solo en enlaces que de verdad abren una pestaña nueva, con una señal accesible, y `→` solo donde la dirección sea la acción.

Fuente: [Contra Labs, Frontier Design](https://contralabs.com/research/frontier-design-benchmark) (noviembre de 2026).

### Auditoría de salida genérica

Una composición ordenada puede seguir siendo intercambiable. En un brief de gusto, revisa cuatro dimensiones por separado: **composición** (si cada sección se vuelve tarjeta, pregunta qué límite es pertenencia real), **especificidad** (reescribe cualquier texto que serviría a otro producto; un motivo de este dominio vale más que varios florituras), **oficio** (ritmo tipográfico, alineación, espaciado y contraste entre estados; pasa las cuatro marcas anteriores sobre la misma pantalla) y **acabado** (estados vacío, ocupado, error y recuperación). Registra una edición concreta y una conservación deliberada, incluido el adorno que gana a la alternativa simple.

Deja exactamente un dispositivo visual distintivo por pantalla, derivado de un objeto, material o dato del propio producto: el mecanismo de la sección 5 cuando la página se gana uno, y una señal de superficie — una línea, una textura, una banda de color — solo cuando no. En cualquier caso debe ser operable o informativo: el rasgo único de una búsqueda de rasgo, no decoración encima. Luego juzga oficio y usabilidad por separado: ritmo tipográfico, alineación, contención y consistencia entre estados para el oficio; jerarquía, claridad de la acción, accesibilidad y flujo de tarea para la usabilidad. Un candidato visualmente emocionante que rompe una tarea crítica no gana: guarda su única idea fuerte para una revisión en vez de publicar el borrador entero.

## 7. Verificar la dirección elegida

En trabajo visual sustancial, ejecuta el [bucle de revisión visual](references/visual-review.md): mira las pantallas de referencia, renderiza dos direcciones estructurales con contenido comparable, rechaza cambios solo cosméticos, corrige y vuelve a renderizar. Si no puedes inspeccionar imágenes o un navegador, marca la revisión visual como no verificada; el texto fuente, las comprobaciones del DOM y la creación de capturas no cuentan. Antes de dar por terminado un rediseño sustancial o una limpieza de slop, aplica la puerta de cierre de ese documento. Un pase funcional, un detector limpio o una captura guardada no superan por sí solos la puerta visual.

Mide, no afirmes. Pasa estas comprobaciones baratas por la pantalla renderizada y anota el resultado: **primer vistazo** (¿en qué único objeto aterriza el ojo?), **entrecierro** (¿qué grupos sobreviven?), **grises** (¿quedan los límites buscados sin color?), **conteo** (regiones, énfasis, acentos en competencia, opciones del primer viewport) y **tiempo** (¿cuánto tarda el control más lento en parecer pulsado?).

- Prueba la tarea central, el camino de vuelta o deshacer y los estados vacío, de carga, de error y de completado. Inspecciona la página renderizada, no solo su código. Revisa un ancho estrecho y texto ampliado: controles fijos que tapan contenido, trampas de salto o scroll y foco perdido. Ejercita el teclado, un foco visible claro, señales que no dependan del color y movimiento reducido cuando aplique. Un anillo de foco del color del fondo sobre un pie oscuro es un anillo fallido.
- Haz una pregunta observable: «¿Qué acción parece la siguiente?», «¿A qué control pertenece este estado?», «¿Puedo terminar sin perder la acción de recuperación?». Compara con contenido, estado y viewport iguales. Reporta lo observado aparte del juicio del revisor o de una prueba de usuario propuesta. Si no participaron usuarios independientes, no llames a la comparación un estudio de usabilidad ni afirmes una mejora medida para el usuario: un estudio citado es evidencia sobre su muestra, no sobre esta pantalla.
- Conserva la identidad, la accesibilidad y el comportamiento existentes salvo que la petición pida cambiarlos. En interfaces acopladas al hardware, conserva la geometría y el tiempo de la señal funcional, y reporta por separado las comprobaciones visuales y las de dispositivo real. No publiques ni edites un sitio existente solo por una auditoría de diseño.
- **Pasa la auditoría propia antes de informar.** 1440 y 390 px son dos puntos, no el rango: renderiza también 900, 768 y 430 px, donde las divisiones colapsan, las barras fijas muerden y una retícula pierde una columna. Recorta y amplía al 2× los controles pequeños (icono, etiqueta de pestaña, chip, anillo de foco, estado pulsado), y compara los valores de fondo y tinta de cada candidato: tres pantallas que se asientan en el mismo crema tomaron la paleta de los ejemplos, no del producto. Corrige lo que encuentre la pasada, vuelve a renderizar los mismos estados e informa después; el primer render es un borrador.

Si sirve, devuelve: problema de la base → dos direcciones y su equilibrio → recomendación → comprobaciones y límites. Consulta las [direcciones de referencia y fuentes](references/example.md) para diez direcciones y los estudios citados.

Para elegir referencias visuales con fuente, la visibilidad de las acciones y los traspasos de foco, usa el [manual de revisión](references/review-playbook.md). En arreglos estrechos y trabajo sobre sistemas existentes sin una pregunta visual abierta, la investigación externa es opcional.

## 8. Precisión en los bordes: medir el detalle

Una pantalla puede agrupar bien y aun así verse descuidada en los bordes, donde un error de 1–2 px se lee como desaliño que nadie sabe nombrar. Las correcciones siguientes son aritmética, no gusto; [references/ariakit-patterns.md](references/ariakit-patterns.md) reúne las fuentes, las derivaciones y lo que no conviene copiar.

- **Tinta uniforme, no relleno uniforme.** La caja de línea mide `1lh` y sus mayúsculas `1cap`, así que un relleno igual deja más aire sobre las letras que a sus lados. Usa `--px: calc(var(--py) + (1lh - 1cap) / 2)` y `padding: var(--py) var(--px)`; un icono lleva `margin-inline: calc(var(--py) - var(--px))` porque es tinta hasta su propio borde. Deja una declaración de relleno normal fuera del bloque `@supports`.
- **Los extremos redondos se llevan espacio.** Cada extremo de una píldora quita `r(1 − π/4) ≈ 0.21r`. Suma eso al relleno lateral del texto y réstalo del icono, o la etiqueta se pega a la curva y el icono se descentra; una píldora solo con icono pasa a ser un círculo.
- **Anida los radios en un mismo centro.** `inner = outer − border − padding` (12 − 1 − 4 = 7). Por debajo de `outer/2` deja de restar y vuelve al radio propio del hijo, del todo en `2 × outer`. Un mismo radio en todas las cajas delata un sistema sin estilar; un radio distinto por nivel, uno medido.
- **Áreas de impacto sobre el vacío.** Con `gap`, el espacio entre dos controles pertenece a la lista: allí muere el hover y el clic no hace nada. Da a cada elemento menos el primero una banda `::before` del ancho exacto del hueco y cubre el exterior de los extremos redondos. Un control destructivo nunca aparece solo al pasar el puntero: surge bajo el puntero que ya estaba ahí.
- **Intención de hover.** Un submenú se cierra mientras el puntero va hacia él. Dibuja la forma del puntero a las cuatro esquinas del panel, redibújala en cada movimiento y deja que el elemento bajo un puntero quieto responda a los 50 ms (el retardo se nota desde unos 55 ms; Deber et al., CHI 2015). Un triángulo falla cuando un disparador ancho abre el panel debajo.
- **Formas que el CSS sostiene.** La curva exterior de una pestaña de carpeta es un degradado radial del tamaño del radio por esquina inferior, con `:has()` cuadrando el panel donde está la primera pestaña: sin SVG, sin elementos extra, sin JavaScript.

Ejecuta la auditoría antes de informar. `node scripts/audit.mjs <página>` lee el archivo y sus hojas locales, `--render` mide la página maquetada y `--report` fusiona un informe de `scripts/measure.js` hecho en cualquier navegador (ambos archivos están dos niveles por encima de esta carpeta). Un resultado limpio es evidencia sobre las comprobaciones que hizo y nada más: no sustituye la puerta visual de la sección 7, y un render que la auditoría no vio sigue sin verificar.

## 9. Orquestador multiagente

Cuando el trabajo es una página entera o el armazón de una app, cuando varias secciones deben sostener un ritmo y cuando hay más de un constructor o modelo, divídelo en cuatro etapas y tres puertas que entregan archivos, no impresiones. Pedir a un modelo que decida el diseño, especifique sus bordes, le ponga movimiento y se juzgue en la misma pasada produce la media contra la que luchan las secciones anteriores: héroe partido, tres tarjetas, un acento, todas las bandas en el mismo borde izquierdo, un fundido en todo y un titular que serviría para cualquier producto.

**El suelo no es un uniforme.** Mantén separadas las dos intensidades, porque mezclarlas es lo que hace que un trabajo disciplinado se parezca a todos los demás. Las barandillas duras se cuentan en la puerta A y no admiten excepción salvo una frase escrita: las cuatro marcas por defecto, un Slop Score por debajo del 5 %, contraste de cuerpo 4.5:1, un anillo de foco visible, sin desplazamiento horizontal a 360, objetivos de 24 px al menos, sin transición sobre propiedades de maqueta, estado final con movimiento reducido, orden DOM igual al visual. Todo lo demás es territorio creativo que juzga la puerta B y nunca limita: estructura, razón y saltos de tipografía, fondo y material, textura, coreografía del movimiento, densidad, el dispositivo firma, la voz del texto. Una barandilla mantiene la página usable; nunca decide cómo se ve, y «pasa el lint» no es una razón de diseño. Un movimiento creativo nunca compra una excepción. Si dos páginas comparten fondo, familia tipográfica y esqueleto de la primera pantalla, eso es convergencia, no consistencia.

**Slop Score.** Un número para cuánto de la página es genérico, en la escala que publican los detectores de slop: pasa por debajo del 5 %. Puntuación = Σ pesos ÷ (3 × secciones) × 100. Etiqueta sobre el titular, cursiva, número decorativo y flecha pesan 1; un titular del léxico genérico, 2; texto de plantilla como «Everything you need» o «Built for modern teams», 2; una rejilla de tres columnas idéntica repetida, 3; el mismo relleno y radio en cada superficie, 2; una mancha de degradado o un héroe violeta como dispositivo principal, 3; texto de relleno, familias de iconos de stock, tres bandas idénticas seguidas y movimiento decorativo, 1–2. Prohibido salvo uso literal del dominio: empower, seamless, next-generation, revolutionize, unlock, elevate, supercharge, cutting-edge, game-changing, effortless, «the future of X», «X, reimagined». Una frase que pudiera estar en la página de un competidor es una señal por sí sola.

1. **El explorador de referencias** lee `design/REFERENCE_LOG.md` y escribe `REFERENCE_SCOUT.md`: tres a cinco referencias abiertas de verdad, al menos dos nuevas para el registro y de dos directorios distintos (galerías de aterrizaje, notas de movimiento e interacción, flujos de producto reales, especificaciones de componentes), cada una con rejilla, densidad, tipografía, material, interacción, movimiento, tres palabras del dominio, un mecanismo a adoptar y uno a rechazar, y lo que todas comparten. Sin maqueta, sin dirección, sin código. Nunca cites un sitio que no abriste.
2. **El director de arte** escribe `DESIGN_PLAN.md` y no escribe código: tres direcciones con la tabla de cinco ejes de §4 y un movimiento arriesgado cada una, el intercambio y la elección, las tres extracciones de §1, el mapa de bandas, tokens con suelos, cada estado, un detalle firma y su mecanismo, un léxico de ocho a doce palabras del dominio con cinco frases genéricas prohibidas, el presupuesto de repetición de maqueta —una rejilla uniforme como mucho, ninguna composición de banda repetida, al menos una superficie de interfaz real—, las jugadas prohibidas y la auditoría de convergencia y slop con su puntuación prevista. Declara intención, no tiempos.
3. **El responsable de especificación y el de movimiento corren en paralelo** y entregan juntos: `CONTRACT.md` con el bloque de tokens, armazón, primitivas, puntos de ruptura y aritmética de bordes; `MOTION.md` con cada evento, su coreografía, su personalidad nombrada y su estado final de movimiento reducido, dueño de todo el código de movimiento. Ninguno cambia composición ni texto. El contrato se congela cuando ambos han entregado.
4. **Constructores**, dos a cuatro, construyen primero una sección piloto, la auditan y luego se reparten un grupo de secciones cada uno contra los tres documentos. Ninguno añade color, radio, tamaño, dependencia, keyframe ni línea de texto, y el texto sale solo del léxico.
5. **Tres puertas**, en este orden: **A** números y slop (`scripts/audit.mjs` a 360 y 1280, Slop Score bajo 5 % con sus señales), **C** uso real (teclado, tacto, zoom al 200 %, estados, movimiento reducido), **B** percepción (primera mirada, entrecerrar los ojos, grises, tensión, firma, movimiento arriesgado, superficie real, texto, propósito del movimiento, convergencia, distinción). Solo pasa si pasan las tres, y la puerta B devuelve una página que solo está limpia.

Cada rol aplica este documento con menos libertad, así que los artefactos hablan el mismo idioma: §4 para las direcciones, §5 para el oficio, §6 para las marcas y la convergencia, §7 para el render, §8 para la aritmética de bordes. Pon los artefactos en el proyecto junto a la página, no en la carpeta de la skill.

Prompt para arrancar, para un arnés multiagente o para un solo agente en pasadas separadas con contexto limpio:

```text
Ejecuta una construcción de página con el orquestador Gestalt (SKILL.md sección 9, references/orchestrator.md).
Objetivo: <página>. Encargo: <qué debe hacer, para quién, el único malentendido>. Anchos: 360 y 1280. Slop Score por debajo del 5 %.
1. Explorador de referencias: lee design/REFERENCE_LOG.md y escribe REFERENCE_SCOUT.md con tres a cinco referencias abiertas, dos nuevas; sin maqueta, sin código.
2. Director de arte: DESIGN_PLAN.md con tres direcciones, la tabla de cinco ejes, un movimiento arriesgado por dirección, las tres extracciones, mapa de bandas, tokens, estados, un detalle firma y su mecanismo, léxico y presupuesto de repetición de maqueta; sin código de implementación.
3. Responsable de especificación y responsable de movimiento en paralelo: CONTRACT.md y el armazón; MOTION.md con cada evento y su estado final de movimiento reducido.
4. Constructores: sección piloto auditada y luego dos a cuatro constructores por grupo de secciones; sin tokens ni movimiento nuevos, texto solo del léxico.
5. Puertas: A números y slop a 360 y 1280, C uso real con teclado y tacto, B percepción sobre los dos renders. Las tres pasan o la página vuelve.
Informa las referencias, la elección y su intercambio, los resultados de las tres puertas, el Slop Score, lo abierto y lo que no pudiste verificar.
```

Lee [references/orchestrator.md](references/orchestrator.md) para las reglas de anticonvergencia, la tabla de señales de slop, las plantillas de artefactos, el encargo del constructor, los criterios de salida de cada puerta y los modos de fallo. Una etapa que empieza antes de que exista el artefacto anterior es el problema de una sola pasada con más pasos y no ayuda; con un solo modelo, la separación sigue funcionando cuando cada etapa arranca solo del artefacto. Los sesenta sitios, con su alcance gratuito y recetas por situación, están en [references/reference-directory.md](references/reference-directory.md).
