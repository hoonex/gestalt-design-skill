# Manual de revisión

Úsalo al comparar conceptos, al tomar referencias visuales o al probar un cambio de interfaz. No es una lista de estilos que el modelo deba imitar.

## Compara en igualdad de condiciones

Congela la tarea, el comportamiento requerido, el contenido representativo, el viewport y el estado antes de comparar. Un brief razonable de rediseño sustancial nombra la siguiente decisión y el paso de recuperación. Compara las miniaturas juntas y luego inspecciona la interfaz completa; convierte a grises solo para probar si el tono lleva significado por sí solo. Conserva suficiente idioma y contenido originales para exponer problemas de salto de línea y densidad.

Para cada referencia, registra la consulta o ruta de descubrimiento, la URL abierta, lo que viste realmente y la decisión que cambió o no logró cambiar. Un fragmento de búsqueda o una lista de enlaces no es evidencia de inspección. Trae una relación, no una superficie: por ejemplo, toma cómo un control señala contención, no la maqueta de tarjetas, los colores y la tipografía de la fuente a la vez. Escribe dos conceptos estructurales en competencia y una idea original ligada al producto; elige y documenta el equilibrio antes de pedir a un agente de código que implemente. Revisa la implementación contra ese brief, no contra el parecido con la referencia.

## Establece un contrato de diseño

Antes de codificar, escribe la identidad del producto, la tarea y los estados clave, los componentes aprobados, un conjunto pequeño de roles de tipografía/espaciado/color y la evidencia que hay que comprobar. Haz cumplir comportamiento y accesibilidad como restricciones; trata las decisiones de gusto como hipótesis. Si el proyecto tiene sistema de diseño, inspecciona la versión instalada y la anatomía documentada de componentes, tokens y estados. Reutiliza lo que encaje; registra cualquier desviación deliberada. Si no, define reglas locales modestas en vez de importar un sistema ajeno. Deja la estructura libre para variar bajo las mismas reglas.

Usa recursos del proyecto, propios o con permiso verificado; registra origen y uso permitido de cada imagen, icono o fuente externos. No inventes rutas URL, logotipos, testimonios, cifras de usuarios ni precios. Omite afirmaciones sin respaldo. Usa datos de prueba claramente etiquetados en las demos, y presenta los valores ausentes o inválidos como un estado de no disponible con sentido, no como `NaN`, imagen rota o valor inventado.

## Mide la percepción, no la opinión

En este flujo, una decisión de diseño se justifica por una de cuatro cosas, y el informe debe decir cuál:

1. **Una medición en esta pantalla** — tiempo de búsqueda en una tarea de prototipo, longitud de una ruta de clics, la demora entre pulsación y respuesta que cronometraste, el recuento de regiones o énfasis, un contraste calculado desde los tokens.
2. **Una medición publicada sobre interfaces** — Brumby & Zhuang (CHI 2015) sobre el coste de agrupar, Burch et al. (VINCI 2025) sobre trayectorias de ratón, Zheng et al. (ICCE-Asia 2025) sobre señales Gestalt combinadas, Cockburn et al. (CHI 2015) sobre pico–final, Ma (Applied Sciences 2025) sobre superposición y jerarquía.
3. **Un hallazgo de laboratorio aplicado por inferencia** — Hick, Fitts, Miller/Cowan, von Restorff, Treisman, posición serial, Zeigarnik. Declara la inferencia: «Hick predice que esta lista cuesta una decisión por elemento; la aplico reduciendo la primera pantalla a cuatro opciones».
4. **Una convención** — objetivos de 44 px, feedback de 400 ms, contraste de 4,5:1 en el cuerpo, proporción de espaciado 2:1. Útil, pero es un suelo, no un descubrimiento.

Nunca dejes que (3) o (4) se escriban como (1). «Esto será un 28 % más rápido» es una afirmación sobre un estudio, no sobre tu página. Si necesitas un número de carga cognitiva en lugar de un argumento, usa un instrumento validado —escalas de valoración subjetiva, medidas de doble tarea o medidas fisiológicas— y nómbralo; la revisión de métodos de Darejeh, Marcus, Mohammadi y Sweller (2026, *Human Factors*) expone cuáles son defendibles para evaluar interfaces y qué puede y no puede mostrar cada uno.

## Decide si un elemento se gana su sitio

Pregunta qué comunica este elemento o qué aporta a la voz de este producto. ¿Quitarlo o reemplazarlo ocultaría una distinción, aplanaría la jerarquía o borraría una elección de marca deliberada? Si se queda, ¿crea una expectativa falsa? Inspecciona la comparación en contexto en vez de prohibir motivos por su nombre.

- Una flecha hacia arriba a la derecha puede distinguir enlaces que de verdad abren una pestaña nueva si se usa con coherencia y con una indicación accesible. La misma flecha en cada enlace interno crea ruido y puede sugerir un comportamiento que el enlace no tiene.
- Una píldora puede identificar el filtro activo en una barra densa. Píldoras repetidas en títulos sin relación sugieren controles o categorías que no existen. Una píldora o un serif decorativos pueden ganarse su sitio con una tesis visual propia del producto; la funcionalidad no es la única razón válida para conservar un elemento.
- Una tarjeta o un panel puede marcar un grupo real de elementos que comparten un significado. Una tarjeta alrededor de elementos sin significado compartido está medida como una ralentización de la búsqueda, así que dibuja el límite solo donde la pertenencia es verdadera.

## Cierra el bucle en el navegador

Renderiza antes y después en el mismo viewport, contenido y estado. Haz clic por la acción siguiente y el error/recuperación, en lugar de fiarte de la captura. Registra **pantalla + estado → problema visible → edición acotada → reejecución**. Por ejemplo: «A 390 px en el estado de error del checkout, el pie fijo tapa Retry; cambia solo el espaciado del pie en ese estado y vuelve a correr error, reintento y el estado de carga adyacente». Comprueba texto tapado por capas, recursos rotos, números inválidos, controles duplicados y estados incorrectos del sistema de diseño. Si no hay render, marca la comprobación visual como pendiente.

Inspiración de flujo (una demostración, no evidencia controlada) y ejemplos de licencias por proyecto: [Maker Evan, 5:56](https://www.youtube.com/watch?v=tah83BblNJU&t=356s) · [6:34](https://www.youtube.com/watch?v=tah83BblNJU&t=394s) · [SEED](https://github.com/daangn/seed-design) · [Montage](https://github.com/wanteddev/montage-web) · [Licencia del Figma UI Kit de Apps-in-Toss](https://developers-apps-in-toss.toss.im/design/prepare/figma-ui-license)

## Referencias visuales y tendencias

Cuando un brief pide una dirección contemporánea y puedes navegar, elige dos a cuatro referencias recientes observadas directamente que resuelvan problemas adyacentes. Registra la fuente y cuándo la viste. Nombra una elección transferible en composición, tipografía, ritmo o interacción, el beneficio buscado para el usuario y qué dejarías atrás. Compara una referencia actual con un patrón contrastante o duradero. No infieras popularidad de un par de ejemplos ni copies recursos o identidad visual de una marca. Si no puedes navegar, usa referencias dadas o etiqueta tus elecciones como hipótesis; no afirmes que son tendencias actuales.

## Verifica donde los diseños se rompen

- **Inactivo o vacío:** ¿Es obvia la siguiente acción? ¿Un campo vacío o inválido explica qué hacer? ¿Hay una figura, o tres compitiendo?
- **Ocupado:** ¿Se puede saber qué ocurre y cancelar si la tarea lo permite? Comprueba que la navegación que cambia de intención tenga un comportamiento explícito. Prueba si el control principal activo sigue a la vista con scroll y texto ampliado, o si hay una ruta operable clara hacia él. Confirma que el estado ocupado acusa la pulsación dentro del umbral de 400 ms en lugar de congelarse en silencio.
- **Completado o fallo:** Confirma qué ocurrió realmente y quién lo verificó. Prueba un reintento y una cancelación para que no aparezcan resultados obsoletos después. Trata los marcos de completado y de recuperación como el «final» de la curva pico–final: pesan más en la memoria que su parte de tiempo en pantalla.
- **Foco:** Recorre el teclado en orden visual. Si un control enfocado desaparece o se deshabilita, mueve explícitamente el foco a la siguiente acción o estado lógico. Verifica el foco visible, no solo que un clic funcione.
- **Hardware:** Prueba el comportamiento físico aparte de la interfaz renderizada. Una cámara simulada y una captura del navegador no aportan evidencia sobre el rendimiento óptico real.

Para cada hallazgo registra: **estado → evidencia visible → consecuencia → cambio sugerido**. Distingue observaciones medidas, juicios del revisor e hipótesis sin probar. Una puntuación de preferencia no sustituye la evidencia de comportamiento o accesibilidad.

## Audita la salida genérica de IA

Un diseño puede agrupar bien la información y aun así sentirse genérico. Audita cuatro dimensiones por separado:

1. **Composición:** Si cada sección se vuelve tarjeta, pregunta qué límite establece pertenencia real — y cuenta cuántas regiones lleva la pantalla. Compara el mismo contenido con espaciado, filetes o alineación.
2. **Especificidad:** Elimina o reescribe el texto que serviría a cualquier producto. Cada titular debe nombrar el objeto, la acción o el resultado que el usuario necesita. Prefiere un motivo visual ligado al dominio sobre varios adornos intercambiables.
3. **Oficio:** Inspecciona ritmo tipográfico, alineación, espaciado y contraste entre estados. Degradados, brillos, píldoras y movimiento decorativo no son automáticamente erróneos; conserva uno solo si su papel sobrevive a la comparación con una alternativa más simple. Pasa las cuatro marcas por defecto de SKILL.md §6 sobre la misma pantalla —etiqueta sobre el título, palabra en cursiva, prefijos `01, 02, 03`, `→` o `↗` al final— y quita cada una que no puedas justificar para esta pantalla en una frase.
4. **Acabado:** Audita estados vacío, ocupado, fallo y recuperación. Una captura por defecto atractiva no hace aceptable un error ausente o un control muerto.

Registra una edición concreta y una conservación deliberada. No optimices para un estilo supuestamente universal «hecho por humanos» ni uses recuentos de motivos como puntuación de calidad.

### Proyectos relacionados

[Impeccable](https://github.com/pbakaus/impeccable) ofrece un vocabulario de diseño más amplio y herramientas de crítica y auditoría. [Interface Craft](https://github.com/Barncore/interface-craft) explora direcciones alternativas. Son comparaciones útiles, no dependencias. Este manual usa un bucle de evidencia: compara estructura, encuentra un fallo de tarea, cambia lo mínimo que lo resuelve y vuelve a correr el mismo estado. Conserva una comparación fallida si explica la revisión.
