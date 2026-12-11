# Gestalt Design Skill

[English](../../README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [简体中文](../zh-CN/README.md) · **Español** · [Français](../fr/README.md) · [Deutsch](../de/README.md)

Un skill abierto para agentes de IA que diseñan interfaces. Parte de lo que la persona debe ver y hacer: explora estructuras distintas, elige una con criterios Gestalt y comprueba el resultado en pantallas y estados equivalentes. La calidad de ejecución y la usabilidad se juzgan por separado, y la creatividad no se mide en colores de acento ni en adornos.

Está pensado para agentes basados en GPT, sin depender de un proveedor ni de un entorno concreto. Es un proyecto independiente, no afiliado a Variant, y no publica ni reproduce las ponderaciones ni el funcionamiento interno del modelo Gestalt.

## Qué cambia en esta revisión

La versión anterior agrupaba, jerarquizaba y comprobaba estados, pero dos generaciones desde el mismo resumen acabaron en «el mismo esqueleto con otro color». Por eso se añaden dos mecanismos.

- **Comprobación obligatoria de divergencia estructural.** Cinco ejes —columnas en la primera pantalla, ubicación de la acción principal, densidad sobre el pliegue, metáfora de interacción y modelo de contenedor— se rellenan en las dos direcciones antes de renderizar. Un eje compartido se trata como un eje sin diseñar, y una prueba de bloques en grises a 390 px y en escritorio decide si la pareja son de verdad dos esqueletos.
- **Mínimos de oficio visual y de tacto.** Jerarquía de superficies con tono y dos niveles de sombra en lugar de bordes acumulados, radios concéntricos, contraste tipográfico con cifras reales, un acento de material sobre un fondo que no es blanco y controles que se hunden al pulsarlos. Tres tesis —editorial, instrumento y táctil— dicen qué cambian en tipografía, composición, densidad, imágenes e interacción. Una regla contra la convergencia enumera los valores por defecto que el encargo produce por sí solo y pide una línea de justificación para cada uno que sobreviva.
- **Cuatro señales de IA prohibidas por defecto.** La etiqueta pequeña sobre el título, la palabra en cursiva dentro del titular, los números de sección `01, 02, 03` decorativos y la flecha `→`/`↗` al final de botones y enlaces aparecen mucho más en páginas de IA que en humanas en el benchmark Frontier Design de Contra Labs. Para quedarse, cada una necesita una frase sobre su trabajo en esta pantalla.

La propia página del repositorio se rehízo con el skill revisado. Un punto de partida y dos direcciones con el mismo texto y el mismo estado de importación fallida, ya distintas desde el esqueleto. [Comparación de la página](../../docs/compare/site-revamp/index.html) · [Capturas](../../screenshots/) · [Abrir el sitio](https://hoonex.github.io/gestalt-design-skill/)

![La página actual a 1440 px: la misma pantalla de ajustes de doce filas, con cuatro claves perceptivas conmutables](../../screenshots/desktop.png)

Es una demostración, no un hallazgo medido: el mismo agente dibujó las dos direcciones y eligió una. La página actual sustituye aquella demo de importación por un tablero de agrupación en vivo, así que las capturas muestran el estado posterior y la comparación conserva el primer pase.

También se rehízo la comparación de un tema de trabajo real: una consola de liquidación para cuatro locales, escrita dos veces desde el mismo encargo. La versión sin el skill sigue siendo una landing de IA corriente; la que lo usa permite operar la hoja de cierre. [Ver las dos páginas](https://hoonex.github.io/gestalt-design-skill/compare/) · [Fuentes y comprobaciones](../../docs/compare/notes.md)

## Empezar

- Si tu agente admite Agent Skills, copia el [SKILL.md](SKILL.md) traducido y su subcarpeta `references/` a una carpeta llamada `gestalt-ui-review` en el directorio de skills de tu agente.
- Si tu asistente no admite skills, pega el [texto del skill](SKILL.md) junto al siguiente prompt y añade un encargo, capturas o código. Para una verificación visual, dale acceso a un navegador o facilita capturas equivalentes. Se ha planteado para GPT, pero el flujo no depende de un proveedor.

> Aplica el skill `gestalt-ui-review` a esta interfaz. Conserva sus funciones, compara la referencia con dos direcciones estructuralmente distintas y elige una explicando sus compromisos. Rellena antes la tabla de cinco ejes y confirma en grises que los dos esqueletos difieren de verdad. Verifica los mismos estados en pantalla estrecha y con texto ampliado. Separa lo observado de lo que no pudiste comprobar.

## Ejemplos y licencia

- [Direcciones de referencia y fuentes](references/example.md)
- [Guía de revisión](references/review-playbook.md) · [Ciclo de revisión visual](references/visual-review.md)
- [Comparación con y sin skill](../../benchmark/README.md)
- [Licencia MIT](../../LICENSE)

## Auditoría y recetas

Un prompt dice qué mirar. Estas dos cosas dicen qué hace ya el archivo y qué hace de verdad la pantalla.

```sh
node scripts/audit.mjs page.html            # pasada estática, sin dependencias
node scripts/audit.mjs page.html --render   # pasada medida (Playwright + Chromium)
```

Cuenta las cuatro señales de arriba y además paletas que no convergen, un solo radio en todas las cajas, escalas tipográficas a un paso de ser un nivel nuevo, transiciones sobre propiedades de layout, anillos de foco eliminados, cierres que solo aparecen al pasar el puntero, contraste por debajo de 4.5:1 y objetivos menores de 24 y 44 px. En el benchmark de este repositorio reproduce los recuentos publicados (7, 1, 3, 5; 0, 0, 0, 0 con la skill) y añade lo que el benchmark nunca contó. [`scripts/README.md`](../../scripts/README.md) lista cada comprobación y sus límites; [`scripts/measure.js`](../../scripts/measure.js) es la mitad medida, para cualquier navegador.

Los detalles de borde tienen código ejecutable: [relleno óptico y extremos de píldora](../../recipes/optical-padding.css), [esquinas anidadas en tres pasos](../../recipes/nested-corners.css), [áreas de impacto sobre huecos y extremos redondos](../../recipes/nav-hit-area.css), [pestañas de carpeta en CSS puro](../../recipes/folder-tabs.css), [controles destructivos que nunca se ocultan](../../recipes/destructive-close.css) y [polígono seguro con 50 ms de reposo](../../recipes/safe-polygon.js). Fuentes y aritmética en [la referencia](references/ariakit-patterns.md).

Ninguna de las dos sustituye mirar el render. Un resultado limpio es evidencia sobre las comprobaciones que hizo, y nada más.

## Modo orquestador multiagente

Un modelo que decide el diseño, especifica sus bordes, le pone movimiento y se juzga en la misma pasada vuelve a la media de su entrenamiento. Para una página entera, divide el trabajo en cuatro etapas y tres puertas que entregan archivos, no impresiones.

| Etapa | Rol | Escribe | La regla que lo hace funcionar |
| --- | --- | --- | --- |
| 1 | Explorador de referencias | `REFERENCE_SCOUT.md` | Tres a cinco referencias abiertas de verdad, en números y no adjetivos; dos nuevas para el registro, dos directorios distintos; sin maqueta ni dirección |
| 2 | Director de arte | `DESIGN_PLAN.md` | Tres direcciones, tabla de cinco ejes, un movimiento arriesgado por dirección, las tres extracciones de §1, mapa de bandas, tokens, estados, un detalle firma y su mecanismo, léxico del texto, presupuesto de repetición de maqueta; sin código ni tiempos |
| 3 | Responsable de especificación · de movimiento | `CONTRACT.md` · `MOTION.md` | En paralelo: todo valor que debe ser idéntico y la aritmética de bordes; cada evento con su coreografía y su estado final de movimiento reducido |
| 4 | Constructores, dos a cuatro | archivos de sección | Sección piloto auditada y luego un grupo de secciones cada uno; sin tokens, keyframes ni texto nuevos |
| A | Puerta · números y slop | `QA_REPORT.md` § A | `audit.mjs` a 360 y 1280 y un Slop Score por debajo del 5 % con sus señales |
| C | Puerta · uso real | `QA_REPORT.md` § C | Teclado, tacto a 360, zoom al 200 %, estados con teclado, movimiento reducido |
| B | Puerta · percepción | `QA_REPORT.md` § B | Primera mirada, tensión, firma, movimiento arriesgado, superficie de interfaz real, texto, propósito del movimiento, convergencia, distinción |

**El suelo no es un uniforme.** La puerta A sostiene una lista corta de barandillas duras que nunca se baja: las cuatro marcas, un Slop Score por debajo del 5 %, contraste 4.5:1, un anillo de foco visible, sin desplazamiento horizontal, objetivos de 24 px, sin transiciones de maqueta, estado final con movimiento reducido. Todo lo demás —estructura, saltos de tipografía, fondo y material, textura, coreografía, densidad, el dispositivo firma— es territorio creativo que la puerta B juzga y nunca limita. Una barandilla mantiene la página usable; nunca decide cómo se ve.

**Slop Score = Σ pesos ÷ (3 × secciones) × 100, y pasa por debajo del 5 %.** Las señales se cuentan, no se sienten: etiqueta sobre el titular, cursiva, número decorativo o flecha, 1; un titular del léxico genérico («empower», «seamless», «next-generation», «revolutionize», «everything you need», «built for modern teams»), 2; una rejilla de tres columnas idéntica repetida, 3; el mismo relleno y radio en cada superficie, 2; una mancha de degradado o un héroe violeta como dispositivo principal, 3; texto de relleno, iconos de stock, tres bandas idénticas y movimiento decorativo, 1–2. El texto se fuerza al vocabulario del dominio: el plan fija de ocho a doce palabras que el trabajo usa de verdad y cada titular se rastrea a esa lista.

**Las referencias no se repiten, y la maqueta tampoco.** `design/REFERENCE_LOG.md` guarda una fila por página publicada: fondo, tinta y acento, familia tipográfica, esqueleto de la primera pantalla, referencias abiertas. Al menos dos referencias de un proyecto nuevo deben ser nuevas para el registro, la paleta y el esqueleto deben diferir de la fila anterior en dos de tres, y el trío casi negro con violeta, cromo Linear/Vercel y crema con arcilla no puede ser la primera dirección. Como mucho una rejilla de tarjetas uniforme por página, ninguna composición de banda repetida y al menos una superficie de interfaz real —tabla, gráfico, formulario o tablero con datos reales— en lugar de una ilustración. Las galerías están sesgadas y las tarjetas son miniaturas: abre el sitio fuente y toma dos referencias de dos directorios distintos.

```text
Ejecuta una construcción de página con el orquestador Gestalt (SKILL.md sección 9).
Objetivo: <página>. Encargo: <qué debe hacer, para quién, el único malentendido>. Anchos: 360 y 1280. Slop Score por debajo del 5 %.
1. Explorador de referencias: lee design/REFERENCE_LOG.md y escribe REFERENCE_SCOUT.md con tres a cinco referencias abiertas, dos nuevas; sin maqueta, sin código.
2. Director de arte: DESIGN_PLAN.md con tres direcciones, la tabla de cinco ejes, un movimiento arriesgado por dirección, las tres extracciones (proporción tipográfica, esqueleto, técnica viva), mapa de bandas, tokens, estados, un detalle firma y su mecanismo, léxico y presupuesto de repetición de maqueta; sin código de implementación.
3. Responsable de especificación y responsable de movimiento en paralelo: CONTRACT.md y el armazón; MOTION.md con cada evento y su estado final de movimiento reducido.
4. Constructores: sección piloto auditada y luego dos a cuatro constructores por grupo de secciones; sin tokens ni movimiento nuevos, texto solo del léxico.
5. Puertas: A números y slop a 360 y 1280, C uso real con teclado y tacto, B percepción sobre los dos renders. Las tres pasan o la página vuelve.
Informa las referencias, la elección y su intercambio, los resultados de las tres puertas, el Slop Score, lo abierto y lo que no pudiste verificar.
```

Con un solo modelo, corre las etapas y las puertas como pasadas separadas con el contexto limpio: la separación es el mecanismo, no el número de agentes. Las reglas de anticonvergencia, la tabla de señales y los criterios de cada puerta están en [`references/orchestrator.md`](references/orchestrator.md); los sesenta sitios, con alcance gratuito y recetas por situación, en [`references/reference-directory.md`](references/reference-directory.md).
