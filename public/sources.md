5. Caso práctico conceptual
   Empresa ficticia: Itu-Track Global (Sector: Logística y Gestión de Flotas de Transporte)
   Descripción de la problemática: Itu-Track Global es una empresa que administra miles de camiones de carga de larga distancia. Diariamente generan grandes volúmenes de información provenientes de distintas fuentes: coordenadas GPS en tiempo real, sensores de motor (temperatura, vibración, consumo de combustible), bases de datos de clientes de su sistema ERP, y reportes no estructurados (textos e imágenes de incidencias en ruta). El sistema relacional tradicional de la empresa no puede manejar la velocidad de generación ni la variedad de estos datos. El objetivo del negocio es optimizar las rutas en tiempo real, predecir cuándo un camión necesitará mantenimiento antes de que sufra una avería, y ofrecer reportes gerenciales centralizados para la toma de decisiones
   Elección y justificación del tipo de almacenamiento: Para resolver esta problemática, seleccionamos una arquitectura híbrida que utiliza principalmente un Data Lake, pero que se apoya en un Data Warehouse y un Data Mart para distintas fases del ciclo de vida del dato.
   Data Lake (Almacenamiento principal): Se elige como núcleo porque emplea un enfoque schema-on-read, lo que otorga la flexibilidad necesaria para almacenar los datos en su formato original o "crudo". Esto es vital para Itu-Track, ya que permite guardar simultáneamente los datos no estructurados (imágenes de la ruta) y semiestructurados (JSON de los sensores IoT y GPS) sin el alto costo y la rigidez de estructurarlos previamente.
   Data Warehouse (Almacenamiento analítico): Una vez que los datos del Data Lake son limpiados y procesados, los resultados estructurados (como tiempos de entrega históricos y costos de combustible) se envían a un Data Warehouse bajo un esquema rígido (schema-on-write). Se justifica su uso porque ofrece datos altamente confiables y permite a los gerentes de operaciones realizar consultas a gran velocidad.
   Data Mart: Se implementará un Data Mart específico para el Equipo de Mantenimiento Mecánico. Al ser un subconjunto acotado a un dominio particular derivado del Data Warehouse principal, permitirá al equipo mecánico realizar consultas sumamente rápidas enfocadas únicamente en historiales de fallas y vida útil de repuestos.
   Organización de los datos:
   La información se organizará en tres grandes capas de maduración:
   Capa Cruda (Raw)
   Capa de Procesamiento
   Capa Analítica / Servida
   Tecnologías empleadas en cada etapa:
   Ingesta: Para capturar el streaming de eventos continuos en tiempo real (GPS y sensores de los camiones), se implementará Apache Kafka. Para los datos administrativos, se realizan cargas por lotes (batch) desde el ERP.
   Almacenamiento: El Data Lake se montará sobre Amazon S3 o Hadoop HDFS para garantizar escalabilidad horizontal a bajo costo. El Data Warehouse analítico se construirá utilizando Amazon Redshift o Google BigQuery. Para servir el estado de las entregas a la aplicación móvil de los clientes, se utilizará una base de datos NoSQL documental como MongoDB, ideal para lidiar con perfiles y catálogos de estado que cambian constantemente.
   Procesamiento: Se utilizará Apache Spark, ya que permite realizar el cómputo distribuido en memoria de forma ultrarrápida, soportando el procesamiento de grandes volúmenes para entrenar modelos de machine learning enfocados en predecir averías.
   Visualización: Se integrará Power BI o Tableau para traducir los resultados en reportes e informes comprensibles. Estos mostrarán mapas térmicos de rutas y alertas de mantenimiento para el equipo de negocio

Diagrama de Arquitectura

6.  Aplicación práctica a un caso empresarial: Tienda de moda online (sector retail)

        Descripción de la problemática

    El cliente es una tienda de moda online que necesita optimizar su sistema de gestión de datos para resolver tres grandes desafíos: recopilar el comportamiento de los usuarios en la web y la app en tiempo real, integrar los datos de ventas con los niveles de inventario para prever la demanda, y utilizar algoritmos de machine learning para ofrecer recomendaciones personalizadas. Los sistemas tradicionales de la empresa ya no dan abasto debido a la gran velocidad y variedad de los datos generados.
    Nuestra solución
    Proponemos una arquitectura de Big Data que abarca desde la captura de los datos hasta su visualización final, utilizando las siguientes tecnologías:
    Ingesta (Tiempo real y Batch): Para capturar el comportamiento del cliente en tiempo real (clics, navegación) implementaremos Apache Kafka, que es ideal para el streaming de eventos.
    Almacenamiento (Data Lake): Utilizaremos un Data Lake basado en Hadoop HDFS. Elegimos este tipo de almacenamiento por su flexibilidad (schema-on-read), ya que permite guardar en su formato original tanto los datos no estructurados (comportamiento web) como los estructurados (inventario y ventas).
    Procesamiento y Análisis: Usaremos Apache Spark por su capacidad de procesamiento distribuido en memoria, lo que nos permite ejecutar los algoritmos de machine learning necesarios para predecir la demanda de stock y generar las recomendaciones personalizadas solicitadas por el cliente.
    Base de Datos Operacional (NoSQL): Para servir el catálogo y las recomendaciones a los usuarios de la app, utilizaremos MongoDB. Su modelo documental flexible es ideal para gestionar catálogos de productos y perfiles de usuario que cambian constantemente.
    Visualización: Implementaremos Power BI para crear tableros de control destinados al equipo de negocio, permitiéndoles monitorear la gestión de inventarios y la efectividad de las ofertas.
