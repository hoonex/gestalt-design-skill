---
name: gestalt-ui-review
description: Diseña, audita o perfecciona interfaces web o de apps cuando puedan confundirse las relaciones entre los elementos, la prioridad o el siguiente paso. Compara estructuras realmente distintas y verifica la elegida con estados reales de la interfaz. No se aplica a cambios solo de backend ni a correcciones de una línea de texto.
---

# Revisión de interfaces con Gestalt

Diseña según lo que la persona debe percibir y hacer, no según cuántas reglas aplicas. Este es un proceso de revisión e implementación, no el modelo Gestalt de Variant ni una reconstrucción de su funcionamiento interno.

## 1. Define el objetivo visual

Identifica al público, la pantalla y su estado actual, la próxima acción más importante y la información necesaria para decidir o actuar. Distingue las restricciones reales (comportamiento, significado de los textos, seguridad, accesibilidad y dispositivo) del estilo negociable. Si ya existe una interfaz, captura una referencia en el tamaño de ventana pertinente y distingue lo observado de lo supuesto. Si hay cambios de estado, elige una secuencia real, no solo la pantalla inicial.

Antes de explorar la estructura, define un acuerdo de diseño breve: sigue el sistema existente y sus componentes permitidos o fija pocos roles de tipografía, espaciado y color propios del producto. Verifica el origen y los permisos de los recursos y el respaldo de las afirmaciones públicas. Aplica la prueba de función y la revisión tras renderizar de la guía; no prohíbas motivos por su nombre.

En un trabajo visual importante, investiga referencias por tu cuenta antes de elegir la dirección. Define una pregunta visual; busca un caso afín y uno contrastante, y abre las fuentes. Registra los hallazgos según la guía y define una tesis propia antes de implementar. Sin acceso web, decláralo y marca lo no verificado. Los enlaces dados no cuentan como descubrimiento propio.

## 2. Decide qué elementos pertenecen al mismo grupo

Aplica solo los principios que resuelvan una confusión concreta:

- **Proximidad:** Coloca juntos la etiqueta, el valor y su mensaje de ayuda o error. Deja más espacio entre grupos distintos. En escala de grises, ¿puedes delimitar los grupos sin cambiar a qué grupo pertenece cada elemento?
- **Semejanza:** Usa el mismo lenguaje visual para una misma función. Si dos controles igual de destacados tienen consecuencias opuestas, distínguelos mediante texto explícito y jerarquía. No dependas solo del color.
- **Región común y conexión:** Una superficie, un marco o una conexión visual muestra qué elementos forman un grupo. Añade una región solo si el espaciado o la alineación son ambiguos. Un borde alrededor de elementos incorrectos refuerza la agrupación equivocada.
- **Figura y fondo:** Haz legible lo esencial para la tarea. Reduce primero la decoración que compite por la atención, antes de aumentar el tamaño o el contraste de todo lo demás. No ocultes acciones críticas.
- **Buena continuación:** Usa la alineación, el orden o un conector para señalar el paso siguiente. Mantén el mismo orden visual, de teclado y de lectura cuando se reorganice la pantalla.
- **Destino común:** El movimiento coordinado puede señalar un estado compartido. Úsalo solo si dicho estado es real y útil; el movimiento no puede ser la única señal. Con sensores u óptica en tiempo real, verifica su efecto sobre el dispositivo independientemente de su efecto visual.
- **Cierre:** Un patrón incompleto puede percibirse como un todo. Úsalo con moderación en símbolos o vistas previas reconocibles; no omitas etiquetas, estados o instrucciones funcionales por un efecto visual.

Si las señales se contradicen, da prioridad al objetivo de la tarea. La semejanza estética no debe imponerse a un límite claro entre grupos, ni la elegancia a la facilidad de uso. No fuerces una sola llamada a la acción principal cuando las dos opciones realmente tengan el mismo peso.

## 3. Explora la estructura antes de programar

Para un cambio importante, compara la versión de referencia y al menos dos alternativas razonables con **el mismo** contenido y los mismos estados reales. Varía la estructura (por ejemplo, grupos separados por espacios en blanco frente a una superficie compartida), no solo el color de acento. Para un cambio pequeño, compara una mejora puntual con la referencia. En cada opción, di qué se reconoce mejor, qué puede resultar más difícil de encontrar y cómo comprobar la diferencia. Elige una alternativa o conserva la referencia; no combines todas las ideas por defecto.

## Qué explorar cuando el objetivo es el criterio estético

- Da a cada opción una **tesis visual** distinta: una jerarquía editorial, un panel de instrumentos u otra metáfora propia del producto. Adapta los ejemplos si no encajan. Describe cómo afecta a la tipografía, la composición, la densidad, las imágenes y al menos una interacción relevante.
- Pide una idea visual propia del producto y una razón clara para retirar al menos una convención genérica (p. ej., un degradado en la cabecera, tarjetas repetidas o etiquetas ovaladas gratuitas). No están prohibidas: úsalas si aportan significado. La ornamentación también es válida si favorece el tono buscado.
- Juzga por separado el cuidado visual y la usabilidad. Para lo visual, estudia la escala tipográfica, el ritmo, la alineación o la asimetría intencional, la contención y la coherencia entre estados. No premies el exceso o la novedad en sí. Para la usabilidad, evalúa la jerarquía, la claridad de las acciones, la accesibilidad y el flujo. Una alternativa llamativa que impide una tarea crítica no gana; conserva su idea más sólida para otra revisión.

Si la delegación se ha autorizado y aporta valor, entrega a quien implemente la estructura elegida y los límites de lo que no se puede cambiar. Pide una revisión de pantallas en estados equivalentes sin revelar cuál es la opción preferida. De lo contrario, separa esos papeles de forma secuencial. Revisa los artefactos antes de afirmar que el diseño mejoró.

## 4. Verifica la opción elegida

En cambios visuales importantes, ejecuta el [ciclo de revisión visual](references/visual-review.md): mira las referencias reales, renderiza dos estructuras con los mismos datos, descarta diferencias cosméticas, corrige y vuelve a mirar. Sin imágenes inspeccionables, marca la revisión como no verificada. En cambios importantes o al quitar el aspecto de plantilla, aplica el criterio de cierre de esa referencia. Superar pruebas funcionales, no recibir alertas o guardar una captura no valida el diseño.

- Prueba la tarea principal, la forma de volver atrás o deshacer y los estados pertinentes de vacío, carga, error y finalización. Examina la pantalla renderizada, no solo el código. Comprueba un ancho estrecho y texto ampliado: busca controles fijos que tapen contenido, problemas de ajuste de texto o desplazamiento, y pérdida de foco. Prueba el teclado, el foco visible, las señales independientes del color y el movimiento reducido cuando corresponda.
- Formula una pregunta observable: «¿Qué acción parece ser la siguiente?», «¿A qué control corresponde este estado?», «¿Puedo terminar la tarea sin pasar por alto cómo recuperarme?». Compara el mismo contenido, estado y tamaño de ventana. Separa lo observado de las opiniones o propuestas de prueba con usuarios. Sin participantes independientes no lo llames un estudio de usabilidad ni afirmes haber medido un beneficio para los usuarios.
- Conserva la identidad del producto, la accesibilidad y el comportamiento salvo que se pida modificarlos. Si la interfaz depende de hardware, conserva la geometría y los tiempos de la señal cuando corresponda e informa por separado de verificaciones visuales y en dispositivos reales. No publiques ni edites un sitio existente por el mero hecho de auditarlo.

Si ayuda, entrega: problema de la referencia → dos alternativas con sus compromisos → recomendación → verificaciones y límites. Consulta el [ejemplo y las referencias](references/example.md).

Para elegir referencias visuales basadas en fuentes, comprobar la visibilidad de las acciones o gestionar los cambios de foco, consulta la [guía práctica de revisión](references/review-playbook.md). Investiga referencias solo cuando el encargo lo requiera.

Una composición ordenada aún puede parecer genérica. Si el encargo prioriza el criterio estético, aplica la auditoría de la guía para detectar textos y motivos intercambiables, contenedores repetitivos y estados sin terminar. Conserva la ornamentación intencional si funciona mejor que la alternativa más simple.
