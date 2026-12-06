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

## Empezar

- Si tu agente admite Agent Skills, copia el [SKILL.md](SKILL.md) traducido y su subcarpeta `references/` a una carpeta llamada `gestalt-ui-review` en el directorio de skills de tu agente.
- Si tu asistente no admite skills, pega el [texto del skill](SKILL.md) junto al siguiente prompt y añade un encargo, capturas o código. Para una verificación visual, dale acceso a un navegador o facilita capturas equivalentes. Se ha planteado para GPT, pero el flujo no depende de un proveedor.

> Aplica el skill `gestalt-ui-review` a esta interfaz. Conserva sus funciones, compara la referencia con dos direcciones estructuralmente distintas y elige una explicando sus compromisos. Rellena antes la tabla de cinco ejes y confirma en grises que los dos esqueletos difieren de verdad. Verifica los mismos estados en pantalla estrecha y con texto ampliado. Separa lo observado de lo que no pudiste comprobar.

## Ejemplos y licencia

- [Direcciones de referencia y fuentes](references/example.md)
- [Guía de revisión](references/review-playbook.md) · [Ciclo de revisión visual](references/visual-review.md)
- [Comparación con y sin skill](../../benchmark/README.md)
- [Licencia MIT](../../LICENSE)
