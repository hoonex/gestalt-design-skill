# Ejemplo práctico: Luma Link

**Alcance:** Compara diseños para una pantalla de transmisión óptica. Esta auditoría no propone publicar código ni cambiar la forma de la señal. La persona que mira la pantalla emisora y la cámara receptora son dos públicos diferentes.

| Estado | Lo que debe percibir la persona | Lo que no cambia |
| --- | --- | --- |
| Antes de enviar | El mensaje y la acción de enviar van juntos; recibir es otro modo | Edición, ajustes y controles de recepción |
| Envío en curso | El panel luminoso es la región principal; Detener se ve y funciona | Posición, área, color y cadencia del emisor; opción de detener |
| Termina la primera pasada | «Primera pasada enviada» no es «Mensaje recibido» | Reglas de verificación y acceso a los controles de confirmación |
| Recepción verificada | El resultado verificado no es una detección parcial o estancada | Significado de los estados; posibilidad de ver errores y reintentar |

Compara (A) una interfaz que mantiene siempre la marca, con menos decoración animada, y (B) un estado de envío discreto, con el entorno atenuado y una etiqueta estática para la primera pasada. Usa el mismo contenido y la misma portadora en ambas variantes. En B, la señal es la figura sobre un fondo discreto, pero Detener debe seguir destacando. Explora una tercera opción solo si cambia la estructura sin mover ni redimensionar el emisor. Lo que la persona ve mejor no beneficia necesariamente a la cámara.

**Comprobación rápida de compromisos:** Si al ampliar el texto en inglés cambia el salto de línea y la barra fija de Detener tapa el estado al llegar al final del desplazamiento, el diseño falla pese a su jerarquía discreta. Compara un texto más corto con el texto largo y suficiente espacio para desplazarse. El espacio extra o la barra de desplazamiento no deben estrechar el área luminosa en tamaños normales. Si la prueba usa una simulación de navegador, no la describas como prueba en un teléfono. «Primera pasada enviada» nunca significa entregado. El color, la dirección del movimiento y las marcas de verificación que puedan aparentar una entrega comprobada no sustituyen al texto.

**Protocolo de comparación opcional:** Renderiza la versión de referencia y la modificada con las mismas dimensiones y estados. Oculta el nombre de la variante a quien evalúe si es posible y pídele que identifique la próxima acción y el significado del estado antes de revelarlo. Registra errores y fallos concretos. Es una revisión, no un estudio aleatorizado de usuarios; un fallo claro de la tarea basta para revisar una opción sin afirmar que la mejora sea estadística.

## Fuentes

- [Wagemans et al., agrupación perceptiva y organización de figura y fondo](https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144/): repaso de los factores de agrupación clásicos y posteriores y de la influencia del contexto.
- [Palmer, región común](https://doi.org/10.1016/0010-0285(92)90014-S): experimentos sobre cómo una región envolvente puede competir con la proximidad y la semejanza.
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/): la accesibilidad es independiente de la psicología del diseño; usa los criterios pertinentes antes de afirmar conformidad.
- [Anuncio de Gestalt de Ben South](https://x.com/bnj/status/2128237377483350340): su creador describe la exploración y la dirección de modelos de código. Inspira la separación de roles, pero no demuestra un procedimiento de entrenamiento, rúbrica, arquitectura de verificación ni la aplicación de principios Gestalt en el modelo.
- [Contra Labs × BenchFlow, Frontier Design Benchmark](https://contralabs.com/frontierdesign): las preferencias registradas no constituyen una prueba integral de accesibilidad, usabilidad o ingeniería.
