Estos son los textos definitivos para las diapositivas.

---

## Apertura

### Portada (Slide 1)

1. **Título:** Proyecto Integrador — Diseño de Software
2. **Texto principal:** Diseñamos la arquitectura de un foro estudiantil con estética de los años 2000s. Partiendo del relevamiento con el cliente, iteramos un prototipo navegable con IA, respaldado por análisis funcional, flujos de usuario, Journey Map y validación con trazabilidad. Para llevarlo a producción, diseñamos una arquitectura en cuatro capas aplicando MVC, Observer, Decorator, Factory Method e Inyección de Dependencias.
3. **Información adicional para etiquetas y footers:** ITU UNCuyo. Equipo: Josefina Marsala (Programadora), Santiago Apoud (Project Leader y Arquitecto), Franco Rojas (Analista) y Santiago Mir (Tester).

---

## Sección 01 — El Negocio y el Relevamiento

### Slide 2 (Portada de Índice)

1. **Título:** 01 · El Negocio
2. **Keywords:** Relevamiento · Foro comunitario · Reputación · Entrevista.
3. **Subtítulo:** ¿Qué problema nos trajo el cliente y qué reglas definen al foro?

### Slide 3 (Resumen y flujo)

1. **Título:** Del pedido al alcance
2. **Texto principal:** Partimos de la propuesta inicial del cliente para comprender la cultura buscada —inspirada en foros clásicos como Taringa y Reddit— y realizamos una entrevista directa para fijar reglas de negocio, dirección del diseño y límites antes de diseñar.

3. **Propuesta visual (Prompt):** `Clean horizontal 3-step workflow diagram: "1. Initial Brief" -> "2. Client Interview" -> "3. Business Rules", flat minimalist vector icons, crisp lines.`

### Slide 4 (Slide 01.1)

1. **Título:** La reputación como motor
2. **Texto principal:** Trustaffel es una red interna y foro estudiantil donde cada voto, publicación o evento suma o resta puntos. Este puntaje desbloquea 7 rangos progresivos (de 0 a 1939 puntos) y habilita privilegios en cinco dinámicas: _Foro principal_, _Preguntas semanales_, _Juicios_, _Debates_ y _¿Quién soy?_.

3. **Propuesta visual (Prompt):** `Clean vertical ladder infographic showing 7 ascending reputation ranks from 0 to 1939 points, with minimalist unlock icons at 1000 and 2000 points.`

### Slide 5 (Slide 01.2)

1. **Título:** Definiciones del cliente
2. **Texto principal:**

- **Formato y moderación:** Webapp con prohibición estricta de contenido de menores o drogas.
- **Dinámicas:** _Jewlimpics_ exige 12 respuestas redactadas; _Nurembija_ son juicios con plazos y alertas de citación.
- **Economía:** Tienda con venta de puntos con un tope de 1945 Trustaffels; los primeros 2 eventos son gratis y 50% de descuento los sábados.

3. **Propuesta visual (Prompt):** `Structured 2x3 bento grid infographic with 6 minimalist line icons (browser, shield, text box, calendar bell, coin cap, 50% tag), clean borders.`

---

## Sección 02 — Ingeniería de Prompts y Prototipado

### Slide 6 (Portada de Índice)

1. **Título:** 02 · Prompts y Prototipo
2. **Keyworkd:** Técnica CARE · Iteración · Mobile-first · Estados UX.
3. **Subtítulo:** ¿Cómo pasamos de una idea en texto a un prototipo navegable con IA?

### Slide 7 (Resumen y flujo)

1. **Título:** Iterar con técnica CARE
2. **Texto principal:** Elegimos HTML, CSS y JavaScript puro para prototipar rápido y liviano con enfoque _mobile-first_. Estructuramos cada pedido con la técnica de prompting "**CARE**" (_Context, Action, Result, Example_) y registramos cada ajuste en una bitácora para controlar la evolución visual y funcional.

3. **Propuesta visual (Prompt):** `Modular 4-card diagram illustrating CARE (Context, Action, Result, Example) feeding into a simple browser wireframe icon, flat vector style.`

### Slide 8 (Slide 02.1)

1. **Título:** Evolución en cuatro versiones
2. **Texto principal:**

- **v1 → v2:** La primera versión quedó plana; migramos a una estética Y2K / Frutiger Aero con referencias al ITU y GIFs.
- **v2 → v3:** Redujimos el ruido visual, hicimos el prototipo 100% navegable, creamos las primeras 4 pantallas y humanizamos los textos.
- **v3 → v4:** Correcciones finales luego del feedback del cliente. Separamos el contenido en pestañas independientes y eliminamos elementos redundantes

3. **Propuesta visual (Prompt):** `Horizontal 4-stage timeline (v1 to v4) with a small red "issue" tag above each node and a green "fix" tag below, minimalist slide layout.`

### Slide 9 (Slide 02.2)

1. **Título:** Estados UX y arquitectura
2. **Texto principal:** El foro principal contempla los cuatro estados obligatorios: _Ideal_, _Cargando_, _Vacío_ y _Error_ con recuperación en memoria sin perder lo votado. Así, el prototipo funciona como un contrato directo entre la interfaz y las reglas del sistema.

3. **Propuesta visual (Prompt):** `[IMAGEN: Captura del selector de los 4 estados UX en el prototipo]`

---

## Sección 03 — Análisis Funcional y Experiencia

### Slide 10 (Portada de Índice)

1. **Título:** 03 · Análisis y Flujos
2. **Keywords:** Casos de Uso · Actividades · User Flows · Journey Map.
3. **Subtítulo:** ¿Cómo recorre el estudiante el sistema y qué procesos críticos lo sostienen?

### Slide 11 (Resumen y flujo)

1. **Título:** De reglas a recorridos
2. **Texto principal:** Tradujimos las reglas del cliente en actores con permisos según puntaje (Estudiante, Consagrado ≥1000, Jurado >2000 y Moderador), modelamos los procesos críticos y mapeamos la experiencia completa del usuario para detectar fricciones a tiempo.

3. **Propuesta visual (Prompt):** `Simple 3-stage funnel diagram: "Requirements" -> "Use Cases & Activities" -> "User Flows & Journey Map", clean minimalist vector style.`

### Slide 12 (Slide 03.1)

1. **Título:** Actores y procesos críticos
2. **Texto principal:** El diagrama de Casos de Uso define el alcance y las alertas de citación, mientras que los Diagramas de Actividad detallan dos lógicas clave: el cierre semanal de _Jewlimpics_ (premios / sanciones) y la validación de tope (1945 pts) y descuento de sábado en la Tienda.

3. **Propuesta visual (Prompt):** `[IMAGEN: Diagrama de Casos de Uso y Diagramas de Actividad A y B del PDF]`

### Slide 13 (Slide 03.2)

1. **Título:** Recorridos en la interfaz
2. **Texto principal:**

- **Campus VIH y Nurembija:** Votación con recuperación de error en red, citaciones, voto popular y bloqueo de Jurado (<2000 pts).
- **Sin Chucu y ¿Quién Goy?:** Debates con declaración jurada (convocatoria ≥1000 pts) y duelos fotográficos de 24 horas con premiación automática.

3. **Propuesta visual (Prompt):** `[IMAGEN: Diagramas de User Flows 01, 02, 03 y 04 del PDF]` _(Sugerencia: si quedan chicos los 4 diagramas juntos, dividir en dos diapositivas: 13A para Campus VIH + Nurembija, y 13B para Sin Chucu + ¿Quién Goy?)._

### Slide 14 (Slide 03.3)

1. **Título:** Experiencia del estudiante
2. **Texto principal:** El Journey Map recorre cinco fases —desde el ingreso al foro hasta la compra en la tienda— identificando fricciones concretas como cortes de red, presión por el cierre semanal o bloqueos por puntaje, y proponiendo mejoras como autoguardado local y validación en tiempo real.

3. **Propuesta visual (Prompt):** `[IMAGEN: Tabla o gráfico del Journey Map integral de 5 fases del PDF]`

---

## Sección 04 — Validación con el Cliente

### Slide 15 (Portada de Índice)

1. **Título:** 04 · Validación
2. **Keywords:** Trazabilidad · Feedback · Ajustes · Versión aprobada.
3. **Subtítulo:** ¿Cómo garantizamos que el resultado final es exactamente lo que pidió el cliente?

### Slide 16 (Resumen y flujo)

1. **Título:** Garantizar lo que pidieron
2. **Texto principal:** Para asegurar que el prototipo respondiera exactamente a las expectativas del cliente, cruzamos cada requerimiento contra su pantalla correspondiente y cada devolución recibida para verificar su corrección en la versión final.

3. **Propuesta visual (Prompt):** `Clean closed-loop diagram: "Requirement" -> "Prototype" -> "Client Feedback" -> "Approved Fix", minimalist line art.`

### Slide 17 (Slide 04.1)

1. **Título:** Cobertura de requerimientos
2. **Texto principal:** La Matriz de Trazabilidad vincula los ocho requerimientos funcionales (`RF-01` a `RF-08`) con sus reglas de negocio y módulos activos, cubriendo desde el foro y los 7 rangos hasta las dinámicas semanales, la tienda y la moderación.

3. **Propuesta visual (Prompt):** `[IMAGEN: Tabla resumida de la Matriz de Trazabilidad RF-01 a RF-08 del PDF]`

### Slide 18 (Slide 04.2)

1. **Título:** Devoluciones y cambios
2. **Texto principal:**

- **Campus VIH:** Rediseño más orientado hacia un foro clásico 2000s con perfil lateral, marquesina y editor.
- **Perfil y Tienda:** Separación en dos pestañas interactivas.
- **Nurembija:** Formato de expediente judicial, actas numeradas y chat tipo IRC.

3. **Propuesta visual (Prompt):** `[IMAGEN: Capturas comparativas Primera versión vs. Versión final del PDF + capturas mobile cuando estén listas]`

---

## Sección 05 — Organización del Equipo

### Slide 19 (Portada de Índice)

1. **Título:** 05 · Organización
2. **Keywords:** Roles · Tiempos · Herramientas · Acuerdos.
3. **Subtítulo:** ¿Cómo coordinamos el trabajo en equipo y resolvimos los bloqueos en el proceso?

### Slide 20 (Resumen y flujo)

1. **Título:** Cómo coordinamos el equipo
2. **Texto principal:** `[FALTA EN DOCUMENTACIÓN: Agregar un párrafo de 3 líneas explicando cómo se organizaron los 4 integrantes durante el cuatrimestre y cómo coordinaron entregas entre roles.]`
3. **Propuesta visual (Prompt):** `Clean agile cycle diagram with 4 connected stages (Plan, Build, Review, Adjust), flat minimalist infographic style.`

### Slide 21 (Slide 05.1)

1. **Título:** Roles, tiempos y herramientas
2. **Texto principal:** `[FALTA EN DOCUMENTACIÓN: Completar con el reparto de tareas de Josefina, Santiago A., Franco y Santiago M., los tiempos/hitos principales y las herramientas usadas.]`
3. **Propuesta visual (Prompt):** `Horizontal milestone timeline paired with a 4-box tool-stack grid, clean minimalist slide layout.`

### Slide 22 (Slide 05.2)

1. **Título:** Desafíos y acuerdos
2. **Texto principal:** `[FALTA EN DOCUMENTACIÓN: Completar con 2 o 3 problemas concretos o desacuerdos que surgieron durante el proyecto y cómo los resolvió el equipo.]`
3. **Propuesta visual (Prompt):** `Two-column minimalist graphic: left column with warning icons ("Challenge") connected by arrows to right column with check icons ("Resolution").`

---

## Sección 06 — Arquitectura e Implementación

### Slide 23 (Portada de Índice)

1. **Título:** 06 · Arquitectura
2. **Keywords:** Capas · MVC · Observer · Decorator · Factory · DI.
3. **Subtítulo:** ¿Cómo llevaríamos este prototipo a un sistema real, desacoplado y escalable?

### Slide 24 (Resumen y flujo)

1. **Título:** Del prototipo a producción
2. **Texto principal:** Diseñamos una arquitectura en cuatro capas —Configuración, Control, Servicios/Dominio y Persistencia— para separar la interfaz de las reglas de negocio y permitir migrar los datos en memoria del prototipo a una base de datos real sin reescribir la lógica.

3. **Propuesta visual (Prompt):** `Clean 4-layer vertical architecture diagram showing flow from Controllers -> Services -> Domain -> Repository Interfaces, minimalist technical style.`

### Slide 25 (Slide 06.1)

1. **Título:** MVC, DI y Factory
2. **Texto principal:**

- **MVC:** Los controladores (`Foro`, `Eventos`, `Tienda`) reciben acciones y reflejan `EstadoUX`, delegando toda la lógica en los servicios y el dominio.
- **Dependency Injection:** `AppConfig` ensambla e inyecta repositorios y políticas al iniciar.
- **Factory Method:** `DinamicaFactory` crea dinámicas polimórficas bajo `IDinamicaEvento` sin acoplar al controlador.

3. **Propuesta visual (Prompt):** `Technical box-and-arrow diagram showing AppConfig injecting repositories into MVC Controllers and DinamicaFactory spawning 4 event classes, clean flat vector.`

### Slide 26 (Slide 06.2)

1. **Título:** Observer y Decorator
2. **Texto principal:**

- **Observer:** `ReputacionService` notifica cambios de puntos para disparar alertas de citación y recalcular los 7 rangos de forma desacoplada.
- **Decorator:** Encadena dinámicamente el filtro de contenido prohibido al publicar hilos y las reglas de tarifas (descuento de sábado y primeros eventos gratis) en la tienda.

3. **Propuesta visual (Prompt):** `Split technical diagram: left shows Observer (1 Publisher notifying 2 Listeners); right shows Decorator (nested layers wrapping Base Price and Base Publisher), minimalist vector.`

### Slide 27 (Slide 06.3)

1. **Título:** Estructura del diagrama UML
2. **Texto principal:** El modelo centra la identidad en `EstudianteITU` (con herencia hacia Consagrado, Jurado y Moderador) y aplica composición para ciclos dependientes (`Hilo`–`Respuesta`, `DueloQuienGoy`–`Comparacion24h`) y agregación con multiplicidad `0..5` para el tribunal de `JuicioNurembija`.

3. **Propuesta visual (Prompt):** `[IMAGEN: Diagrama_Diseño_EGI.drawio.svg]`

---

## Cierre

### Slide 28 (Slide diferente)

Instrucción: Crear una slide final dentro de la última sección. Sin visual, únicamente el título y subtítulo centrados en el eje X e Y.

1. **Título:** ¡Gracias por escuchar!
2. **Subtítulo:** Continuamos con una demostración en vivo del prototipo funcional validado por el cliente.
