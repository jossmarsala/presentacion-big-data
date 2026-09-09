# Adaptación completa de presentación a partir de un archivo Markdown

Quiero transformar esta presentación existente en una **nueva presentación basada completamente en el contenido de un archivo `.md` que voy a proporcionar**.

La presentación actual debe tomarse como **plantilla visual y técnica**, no como fuente de contenido.

## Fuentes de verdad

Tenés dos fuentes principales:

1. **La plantilla existente**
   - Define el lenguaje visual.
   - Define el sistema de navegación.
   - Define los componentes disponibles.
   - Define animaciones, transiciones, layouts, tipografía, espaciado y estética general.
   - Su contenido actual puede ser reemplazado completamente.

2. **El archivo `.md`**
   - Es la **fuente de verdad del nuevo contenido**.
   - Todo el contenido de la nueva presentación debe derivarse de este archivo.
   - No inventes datos, estadísticas, resultados, nombres, porcentajes o conclusiones que no estén presentes en el `.md`.
   - Podés reorganizar y sintetizar la información para convertirla en una presentación, pero sin alterar su significado.

---

# Objetivo

Quiero que conviertas la plantilla existente en una presentación que parezca haber sido **diseñada específicamente para este nuevo informe desde cero**, y no una plantilla a la que simplemente se le cambiaron los textos.

Esto implica adaptar tanto el **contenido** como la **estructura narrativa y visual**.

---

# 1. Analizar primero el Markdown

Antes de modificar la interfaz, analizá el `.md` completo.

Identificá:

- tema principal;
- objetivo del informe;
- contexto;
- problema o pregunta central;
- conceptos importantes;
- metodología;
- datos cuantitativos;
- comparaciones;
- categorías;
- resultados;
- conclusiones;
- recomendaciones;
- citas o fuentes relevantes;
- cualquier otra información que pueda convertirse en contenido visual.

Construí mentalmente una estructura narrativa coherente.

No asumas que las secciones del Markdown tienen que convertirse automáticamente en slides. La presentación debe tener una **jerarquía narrativa propia**.

---

# 2. Rediseñar la estructura de la presentación

Reemplazá completamente la estructura actual de la presentación cuando sea necesario.

La nueva estructura debe surgir del contenido del `.md`.

Pensá la presentación como una secuencia:

**introducción → contexto → problema → desarrollo/análisis → evidencia → resultados → conclusión**

Pero no uses esta estructura literalmente si el contenido requiere otra.

Cada sección debe responder a una pregunta concreta:

- ¿Qué necesito saber?
- ¿Por qué importa?
- ¿Qué evidencia tengo?
- ¿Qué demuestra esa evidencia?
- ¿Qué conclusión puedo sacar?

Evitá slides que solamente repitan información.

---

# 3. Actualizar el índice y la navegación

El índice de la plantilla debe reconstruirse completamente.

Debe contener únicamente las secciones reales de la nueva presentación.

Actualizá:

- nombres de secciones;
- orden;
- numeración;
- anchors/IDs;
- navegación;
- indicadores de progreso;
- breadcrumbs, si existen;
- links internos;
- navegación entre slides.

No dejes referencias a secciones, títulos o IDs de la presentación anterior.

---

# 4. Reemplazar todos los textos

Buscá y reemplazá todo el contenido textual de la plantilla anterior.

Esto incluye:

- títulos;
- subtítulos;
- párrafos;
- labels;
- captions;
- estadísticas;
- botones;
- navegación;
- tooltips;
- textos auxiliares;
- números;
- nombres;
- citas;
- conclusiones;
- placeholders.

No debe quedar contenido residual de la presentación anterior.

Prestá especial atención a textos que puedan estar hardcodeados en componentes o archivos distintos al contenido principal.

---

# 5. Adaptar las visualizaciones

Esta parte es especialmente importante.

No mantengas una gráfica solamente porque ya existe en la plantilla.

Para cada visualización preguntate:

> ¿Esta visualización ayuda a entender el nuevo contenido?

Si la respuesta es no, reemplazala o eliminála.

Analizá el `.md` y determiná qué tipo de representación visual corresponde a cada dato.

Ejemplos:

- comparación entre categorías → bar chart;
- evolución temporal → line chart;
- distribución → bar/histograma;
- proporciones → pie/donut solamente cuando realmente tenga sentido;
- relación entre variables → scatter plot;
- proceso → timeline/flow;
- jerarquía → diagram;
- conjunto de métricas → KPI/stat cards;
- información cualitativa → cards, quotes o bloques editoriales;
- comparación de características → comparison table;
- secuencia de pasos → numbered process.

**No inventes datos para completar una gráfica.**

Si el Markdown no contiene suficiente información para una visualización, preferí una representación textual o cualitativa antes que fabricar datos.

---

# 6. Adaptar la cantidad de slides

No intentes mantener necesariamente la misma cantidad de slides de la plantilla.

La nueva presentación puede tener:

- menos slides;
- más slides;
- slides adicionales;
- secciones nuevas;
- secciones eliminadas.

La cantidad final debe estar determinada por la cantidad y complejidad del contenido.

Evitá tanto:

- comprimir demasiada información en un solo slide;
- como crear slides artificialmente para llenar espacio.

---

# 7. Mantener el lenguaje visual de la plantilla

Quiero conservar la **identidad visual y calidad de diseño** de la plantilla.

Mantené, cuando sea apropiado:

- tipografías;
- sistema de espaciado;
- grid;
- composición;
- jerarquía tipográfica;
- tratamiento de imágenes;
- bordes;
- sombras;
- radios;
- animaciones;
- transiciones;
- microinteracciones;
- navegación;
- comportamiento responsive.

Pero estos elementos deben estar al servicio del nuevo contenido.

Si un componente visual de la plantilla entra en conflicto con el nuevo contenido, adaptalo o reemplazalo.

El resultado debería sentirse como:

> **misma familia visual, nueva presentación.**

No como:

> **misma presentación con textos cambiados.**

---

# 8. Crear componentes nuevos cuando sea necesario

Si el contenido del `.md` requiere una representación que la plantilla actual no posee, podés crear nuevos componentes.

Por ejemplo:

- data cards;
- timelines;
- comparison blocks;
- quote blocks;
- methodology diagrams;
- section dividers;
- metric panels;
- tables;
- visual summaries;
- diagrams.

Estos componentes deben integrarse al sistema visual existente y no parecer elementos de otra web.

---

# 9. Jerarquía de información

No vuelques el Markdown directamente en la interfaz.

Transformá el contenido en lenguaje de presentación.

Priorizá:

**1. Idea principal**
**2. Evidencia**
**3. Explicación**
**4. Detalle**

Los títulos deben comunicar una idea, no simplemente repetir el nombre de la sección.

Cuando sea posible, una slide debería poder entenderse rápidamente mirando solamente:

- título;
- números principales;
- gráficos;
- palabras clave.

---

# 10. No inventar ni alterar información

Regla fundamental:

**El contenido factual debe provenir del `.md`.**

Podés:

- resumir;
- reorganizar;
- titular;
- jerarquizar;
- convertir párrafos en bullets;
- transformar datos en gráficos;
- transformar conclusiones en frases visuales.

No podés:

- inventar estadísticas;
- inventar resultados;
- inventar fuentes;
- inventar citas;
- agregar información externa como si estuviera en el informe;
- modificar números;
- cambiar el sentido de una conclusión.

Si detectás información ambigua o insuficiente, conservá la ambigüedad o representala de forma neutral.

---

# 11. Código y arquitectura

Antes de modificar código, inspeccioná la arquitectura actual.

Identificá:

- entry point;
- componentes;
- páginas/slides;
- sistema de navegación;
- datos hardcodeados;
- configuración;
- assets;
- estilos;
- sistema de gráficos;
- librerías utilizadas.

Reutilizá componentes existentes cuando tenga sentido.

No hagas una reescritura completa de la aplicación si no es necesaria.

Preferí cambios limpios y mantenibles.

Si existe una separación entre:

**contenido → componentes → estilos**

mantenela.

Idealmente, el contenido específico de la presentación debería quedar separado de la lógica visual siempre que la arquitectura existente lo permita.

---

# 12. Assets

Revisá los assets existentes.

Determiná cuáles:

- siguen siendo relevantes;
- deben eliminarse;
- deben reemplazarse;
- pueden reutilizarse.

Si el Markdown menciona imágenes, diagramas o recursos que no existen, no inventes assets falsos.

Usá placeholders solamente si realmente son necesarios y dejalos claramente identificados para poder reemplazarlos posteriormente.

---

# 13. Responsive y funcionalidad

Después de adaptar el contenido verificá que:

- no haya overflow;
- ningún texto quede cortado;
- las gráficas sean legibles;
- los títulos no rompan el layout;
- la navegación funcione;
- los anchors funcionen;
- las animaciones no se rompan;
- la presentación funcione en desktop y tamaños menores.

---

# 14. Control de calidad final

Antes de terminar, hacé una revisión completa.

### Contenido

- [ ] Todo el contenido corresponde al nuevo `.md`.
- [ ] No queda contenido de la presentación anterior.
- [ ] No hay datos inventados.
- [ ] Las conclusiones coinciden con el informe.

### Estructura

- [ ] El índice corresponde a las nuevas secciones.
- [ ] La navegación funciona.
- [ ] La narrativa tiene sentido.
- [ ] No hay slides redundantes.

### Visual

- [ ] Las gráficas representan correctamente los datos.
- [ ] Los gráficos elegidos son adecuados para cada tipo de información.
- [ ] La jerarquía visual es clara.
- [ ] No hay slides saturadas.
- [ ] No hay espacios vacíos artificiales.

### Código

- [ ] No quedan referencias antiguas.
- [ ] No quedan componentes muertos innecesarios.
- [ ] No hay errores de consola.
- [ ] No hay links o anchors rotos.
- [ ] La aplicación compila correctamente.

---

# Resultado esperado

El resultado final debe sentirse como una **nueva presentación editorial e interactiva construida sobre la misma base visual**, cuyo contenido, estructura, gráficos y narrativa fueron diseñados específicamente a partir del `.md`.

No quiero simplemente:

**"template viejo + reemplazo de textos"**

Quiero:

**"template visual + nuevo contenido → nueva presentación coherente."**

Antes de empezar a modificar archivos, inspeccioná el proyecto y el `.md` completo para entender la estructura existente y el contenido nuevo.
