Actua como Creative Developer y Motion Designer editorial especializado en React.

**Objetivo:**
Reemplaza los contenedores negros vacíos (placeholders) de la presentación por diagramas interactivos, minimalistas y animados, creados como componentes reutilizables de React. No modifiques el diseño general ni los textos de las slides; solo construye los componentes visuales dentro de cada slot asignado. Debes basarte en el estilo y estética de las imágenes dentro de /public/reference-diagrams.

**Dirección de Arte (basada en las 5 imágenes adjuntas):**

- **Monocromático en Modo Oscuro:** Fondo negro puro o carbón (`#000000` / `#0A0A0A`), trazos finos de `1px` a `1.5px` en blanco (`#FFFFFF`) y escalas de gris (`#A3A3A3`, `#404040`, `#1F1F1F`). Cero colores saturados (adaptá incluso las referencias claras o con acentos a esta paleta monocromática estricta).
- **Geometría Editorial y Creativa:** Combiná líneas Bézier fluidas que se ramifican terminando en puntos, ondas superpuestas con degradados de opacidad, anillos orbitales concéntricos, nodos minimalistas conectados y mucho espacio negativo.
- **Imágenes de Stock Sutiles:** Cuando un diagrama involucre imágenes, elementos que requieran imagen, o personas, integra pequeñas fotos genéricas de stock (URLs estables de Pexels) con borde fino, bordes redondeados y como detalles sutiles.
- **Mínimo Texto Posible (en Español):** Utiliza ÚNICAMENTE las etiquetas exactas indicadas en la lista de diagramas. Cero párrafos, cero explicaciones extra. Combina la tipografía sans-serif limpia del proyecto con detalles en serif editorial o monospace para números y códigos.
- **Referencias:** Debes basarte en el estilo y estética de las imágenes dentro de /public/reference-diagrams.

**Stack Técnico (consistente en todos los diagramas):**

- **Gráficos e íconos:** SVG inline limpio + `lucide-react` (siempre con trazo fino `strokeWidth={1.25}`).
- **Animaciones:** `framer-motion` (liviano y declarativo).

**Dirección de Movimiento:**

- Anima todos los diagramas de forma **sutil, elegante y con un toque divertido que aporte sentido** al concepto: líneas que se dibujan progresivamente (`pathLength`), nodos que aparecen escalonados, órbitas lentas y continuas, pulsos suaves en elementos activos. Todo debe sentirse fluido y nunca distraer al presentador, pero hacer sentir la presentación viva e immersiva.

---

**LISTA DE DIAGRAMAS A GENERAR:**

1. **Slide 3 — FlujoRelevamientoDiagram:**
   - **Concepto visual:** Flujo horizontal de 3 nodos conectados por líneas finas continuas, con íconos minimalistas de `lucide-react` y un pequeño avatar circular de stock en blanco y negro orbitando el nodo central ("Entrevista").
   - **Textos exactos (únicos permitidos):** `01 Propuesta`, `02 Entrevista`, `03 Reglas`
   - **Animación con sentido:** La línea se dibuja de izquierda a derecha (`pathLength`) encendiendo cada nodo secuencialmente con un pulso suave al llegar a "Reglas".

2. **Slide 4 — EscalafonRangosDiagram:**
   - **Concepto visual:** Escalera vertical ascendente de 7 niveles minimalistas (líneas horizontales escalonadas con opacidad creciente), destacando los hitos de desbloqueo con íconos de candado abierto.
   - **Textos exactos (únicos permitidos):** `0 pts`, `1000 pts · Debates`, `1939 pts`, `>2000 pts · Jurado`
   - **Animación con sentido:** Los 7 peldaños suben progresivamente desde abajo y, al llegar a 1000 y >2000, los candados hacen una micro-animación de desbloqueo.

3. **Slide 5 — DefinicionesBentoDiagram:**
   - **Concepto visual:** Grilla Bento de 2x3 tarjetas oscuras con bordes de `1px` en gris oscuro y un ícono fino de `lucide-react` centrado en cada celda (navegador, escudo, texto, campana, tope numérico, etiqueta 50%).
   - **Textos exactos (únicos permitidos):** `Webapp`, `Moderación`, `12 Preguntas`, `Citaciones`, `Tope 1945`, `50% OFF Sábado`
   - **Animación con sentido:** Entrada escalonada sutil de las 6 celdas y un leve brillo de borde (`border-color`) al pasar el cursor por cada regla.

4. **Slide 7 — CarePromptDiagram:**
   - **Concepto visual:** Cuatro nodos apilados a la izquierda conectados mediante líneas Bézier convergentes hacia un único marco wireframe de navegador móvil a la derecha.
   - **Textos exactos (únicos permitidos):** `Context`, `Action`, `Result`, `Example`, `Prototipo`
   - **Animación con sentido:** Las 4 curvas Bézier se dibujan simultáneamente hacia el wireframe, que se ilumina con un pulso limpio al recibir las 4 conexiones.

5. **Slide 8 — EvolucionVersionesDiagram:**
   - **Concepto visual:** Línea de tiempo horizontal de 4 nodos con estética técnica monocromática: arriba de cada nodo una etiqueta sutil en gris punteado (problema) y abajo una etiqueta nítida en blanco (ajuste).
   - **Textos exactos (únicos permitidos):** `v1`, `v2`, `v3`, `v4`, `Plana`, `Y2K / Aero`, `Ruido`, `4 Pantallas`, `Mezclado`, `Pestañas`
   - **Animación con sentido:** Un punto luminoso recorre la línea de `v1` a `v4`, haciendo que las etiquetas inferiores ("ajustes") aparezcan con un pequeño rebote elástico.

6. **Slide 11 — EmbudoAnalisisDiagram:**
   - **Concepto visual:** Diagrama horizontal de 3 etapas en forma de embudo geométrico minimalista (trazos finos que se condensan de izquierda a derecha).
   - **Textos exactos (únicos permitidos):** `Requerimientos`, `Casos y Actividades`, `Flujos y Journey`
   - **Animación con sentido:** Partículas/puntos mínimos fluyen suavemente de izquierda a derecha atravesando las tres etapas en bucle continuo.

7. **Slide 16 — CicloValidacionDiagram:**
   - **Concepto visual:** Anillo orbital circular cerrado con 4 nodos equidistantes conectados en sentido horario, integrando un pequeño avatar circular de stock en blanco y negro en el nodo de "Feedback".
   - **Textos exactos (únicos permitidos):** `Requerimiento`, `Prototipo`, `Feedback`, `Aprobado`
   - **Animación con sentido:** Un arco luminoso gira continuamente sobre el anillo orbital, iluminando suavemente cada nodo al pasar.

8. **Slide 20 — CicloEquipoDiagram:**
   - **Concepto visual:** Órbita concéntrica minimalista de 4 etapas con 4 pequeños avatares circulares de stock en blanco y negro representando al equipo distribuidos alrededor del núcleo central.
   - **Textos exactos (únicos permitidos):** `Planificar`, `Construir`, `Revisar`, `Ajustar`
   - **Animación con sentido:** Rotación orbital muy lenta y continua de los anillos de fondo, manteniendo los textos y avatares siempre derechos y legibles.

9. **Slide 21 — HitosHerramientasDiagram:**
   - **Concepto visual:** Composición dividida horizontalmente: arriba una línea de hitos con 4 nodos conectados y abajo una grilla minimalista de 4 cajas con íconos técnicos de `lucide-react`.
   - **Textos exactos (únicos permitidos):** `Hito 01`, `Hito 02`, `Hito 03`, `Entrega`, `Stack de Gestión`
   - **Animación con sentido:** La línea superior se dibuja progresivamente mientras las 4 cajas inferiores aparecen en cascada suave.

10. **Slide 22 — DesafiosAcuerdosDiagram:**
    - **Concepto visual:** Dos columnas minimalistas de 3 filas conectadas mediante líneas Bézier fluidas: izquierda con íconos de alerta sutiles y derecha con íconos de verificación.
    - **Textos exactos (únicos permitidos):** `Desafíos`, `Acuerdos`
    - **Animación con sentido:** Cada curva se dibuja de izquierda a derecha transformando el nodo de alerta (gris tenue) en un nodo resuelto (blanco brillante).

11. **Slide 24 — ArquitecturaCapasDiagram:**
    - **Concepto visual:** Cuatro placas rectangulares apiladas verticalmente en perspectiva limpia (o bloques paralelos con bordes de `1px`) conectadas por flechas descendentes finas.
    - **Textos exactos (únicos permitidos):** `Controladores`, `Servicios`, `Dominio`, `Persistencia`
    - **Animación con sentido:** Las 4 capas se separan suavemente en el eje Y al aparecer, con una señal vertical sutil que baja de capa en capa en bucle.

12. **Slide 25 — MvcDiFactoryDiagram:**
    - **Concepto visual:** Esquema técnico limpio: arriba un nodo central inyectando hacia 3 nodos MVC, y a la derecha una rama Bézier que sale de la fábrica y se abre en 4 puntos finales.
    - **Textos exactos (únicos permitidos):** `AppConfig (DI)`, `MVC`, `DinamicaFactory`, `4 Dinámicas`
    - **Animación con sentido:** Pulsos cortos salen desde `AppConfig` hacia `MVC`, mientras las 4 ramas de `DinamicaFactory` se despliegan en abanico.

13. **Slide 26 — ObserverDecoratorDiagram:**
    - **Concepto visual:** Diagrama dividido en dos mitades: izquierda muestra ondas concéntricas saliendo de 1 emisor hacia 2 receptores (Observer); derecha muestra 3 anillos/capas anidadas envolviendo un núcleo central (Decorator).
    - **Textos exactos (únicos permitidos):** `Observer`, `Reputación`, `Alertas`, `Rangos`, `Decorator`, `Base`, `Filtros y Tarifas`
    - **Animación con sentido:** A la izquierda, ondas finas se expanden desde el emisor activando los dos receptores; a la derecha, las capas concéntricas respiran/se expanden suavemente alrededor del núcleo.
