# Guía práctica de revisión

Úsala para comparar conceptos, aprovechar referencias visuales o probar cambios de interfaz. No es una lista de estilos que el modelo deba imitar.

## Compara en igualdad de condiciones

Mantén fijos la tarea, el comportamiento requerido, el contenido representativo, el tamaño de ventana y el estado de pantalla. Para un rediseño considerable, un buen encargo identifica la próxima decisión y el paso para recuperarse de un problema. Compara juntas las miniaturas y examina después la interfaz completa. Usa la escala de grises solo para comprobar si el color comunica significado por sí solo. Conserva suficiente texto y contenido originales para detectar problemas de ajuste y densidad.

Anota la búsqueda o ruta, la URL abierta, lo observado y qué decisión cambió o se descartó. Un extracto de búsqueda no cuenta. Transfiere una relación, no toda la apariencia. Formula dos estructuras y una idea propia del producto, explicita el compromiso y luego implementa. Comprueba la intención elegida, no el parecido con la referencia.

## Acuerdo, evidencias y revisión

- Anota la identidad del producto, tarea, estados, componentes y tokens existentes antes de programar. Si no hay sistema, fija reglas locales mínimas. Justifica las excepciones y compara estructuras bajo las mismas reglas.
- Verifica fuente y permisos de imágenes, iconos y tipografías externas. No inventes URL de imágenes, logotipos, testimonios, cifras de usuarios ni precios. Identifica los datos de demostración. Ante valores ausentes o inválidos, muestra un estado comprensible, no `NaN`, imágenes rotas o datos inventados.
- Pregunta qué comunica el elemento o qué aporta al carácter del producto. ↗ puede distinguir enlaces que de verdad abren otra pestaña si se usa de forma coherente y accesible. En todos los enlaces internos puede inducir a error. Conserva la ornamentación intencional; no prohíbas elementos por su nombre.
- Renderiza con la misma anchura, contenido y estado. Prueba la acción y la recuperación. Registra **pantalla y estado → problema visible → cambio puntual → nueva prueba**. Comprueba texto tapado, recursos rotos, cifras inválidas, controles duplicados y estados incorrectos. Si no puedes renderizar, deja la verificación pendiente.

Referencias del proceso (una demostración, no un experimento controlado) y ejemplos de licencias: [Maker Evan, 5:56](https://www.youtube.com/watch?v=tah83BblNJU&t=356s) · [6:34](https://www.youtube.com/watch?v=tah83BblNJU&t=394s) · [SEED](https://github.com/daangn/seed-design) · [Montage](https://github.com/wanteddev/montage-web) · [Apps-in-Toss Figma UI Kit license](https://developers-apps-in-toss.toss.im/design/prepare/figma-ui-license)

## Referencias visuales y tendencias

Si el encargo pide una dirección actual y puedes navegar, elige de dos a cuatro referencias recientes, observadas directamente, que resuelvan problemas similares. Anota la fuente y la fecha de consulta. Indica qué decisión trasladarías en materia de composición, tipografía, ritmo o interacción, qué beneficio buscas para la persona y qué descartarías. Compara una referencia actual con un patrón contrastante o consolidado. No deduzcas popularidad a partir de pocos ejemplos ni copies recursos o identidades visuales de marcas. Si no puedes navegar, usa las referencias aportadas o presenta tus decisiones como hipótesis. No afirmes que sean tendencias actuales.

## Verifica los puntos donde el diseño falla

- **Reposo o vacío:** ¿Es evidente la próxima acción? ¿Se indica qué hacer si un campo está vacío o contiene un valor erróneo?
- **En curso:** ¿Se entiende lo que sucede y se puede cancelar si la tarea lo permite? Comprueba que la navegación que cambia la intención tenga un comportamiento explícito. Prueba si el control principal activo sigue visible al desplazarse o ampliar el texto, o si hay una forma clara y operable de llegar a él.
- **Finalización o error:** Confirma qué ocurrió realmente y quién lo verificó. Prueba el reintento y la cancelación para que después no aparezcan resultados obsoletos.
- **Foco:** Recorre con teclado el orden visual. Si el control con foco desaparece o queda deshabilitado, mueve expresamente el foco a la siguiente acción o estado lógico. Comprueba que el foco sea visible, no solo que funcione el clic.
- **Hardware:** Prueba por separado el comportamiento físico y la interfaz renderizada. Una cámara simulada y una captura del navegador no aportan evidencia sobre la tasa de transmisión óptica real.

Para cada hallazgo, registra **estado → evidencia visible → consecuencia → cambio sugerido**. Distingue observaciones medidas, valoraciones de quien revisa e hipótesis no probadas. Una puntuación de preferencia no sustituye la evidencia sobre comportamiento o accesibilidad.

## Audita los resultados genéricos de IA

Un diseño puede organizar bien la información y aun así parecer genérico. Examina cuatro dimensiones por separado:

1. **Composición:** Si cada sección se convierte en una tarjeta, pregunta qué límite demuestra una agrupación real. Compara el mismo contenido usando en su lugar espacio, separadores o alineación.
2. **Especificidad:** Elimina o reescribe textos que podrían servir a cualquier producto. Cada título debe nombrar el objeto, la acción o el resultado que necesita la persona. Prefiere un motivo visual vinculado al ámbito del producto frente a varios adornos intercambiables.
3. **Cuidado visual:** Revisa el ritmo tipográfico, la alineación, los espacios y el contraste entre estados. Los degradados, brillos, formas ovaladas y movimientos decorativos no son incorrectos por definición; consérvalos solo si cumplen una función al compararlos con una alternativa más sencilla. Pasa también los cuatro patrones por defecto de SKILL.md §4 —etiqueta sobre el título, cursiva en el titular, `01, 02, 03`, `→`/`↗` final— por la misma pantalla: sin una razón propia de esta pantalla, fuera.
4. **Acabado:** Audita los estados vacíos, en curso, de error y de recuperación. Una captura inicial atractiva no justifica que falte un error o que un control no funcione.

Registra una edición concreta y un elemento que hayas decidido conservar. No optimices para un supuesto estilo universal que «parezca humano» ni uses la cantidad de motivos como medida de calidad.

### Proyectos relacionados

[Impeccable](https://github.com/pbakaus/impeccable) ofrece vocabulario de diseño y herramientas de revisión.  [Interface Craft](https://github.com/Barncore/interface-craft) explora direcciones de diseño alternativas. Son referencias, no dependencias.
