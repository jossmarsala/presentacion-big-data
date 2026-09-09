import { Link } from 'react-router-dom'
import ProblemPage from '../components/ProblemPage/ProblemPage'

const ACCENT = 'var(--accent-yellow)'
const C_YELLOW = '#F5E642'
const C_ORANGE = '#FF6B4A'
const C_PINK = '#e77290'
const C_SAGE = '#A8FF3E'
const C_BLUE = '#59a7fb'

const theoryItems = [
  'Teorema CAP',
  'Bases de datos SQL',
  'Bases de datos NoSQL',
  'Consistencia / ACID',
  'Apache Kafka · Spark',
]

const approach = (
  <>
    <p>
      En el contexto de Big Data, la elección del modelo de base de datos es crítica. El <strong>Teorema CAP</strong> establece que un sistema distribuido solo puede garantizar dos de tres propiedades a la vez: Consistencia, Disponibilidad y Tolerancia a particiones. Este trade-off determina la elección entre SQL y NoSQL.
    </p>
    <p>
      Además, ninguna herramienta resuelve Big Data por sí sola: se requiere una <strong>cadena de tecnologías especializadas</strong> para cada etapa del pipeline, desde la ingesta hasta la visualización.
    </p>
  </>
)

const KEYFRAMES = `
  @keyframes fadeSlideUp  { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes drawLine     { from { stroke-dashoffset: 800; } to { stroke-dashoffset: 0; } }
  @keyframes beaconRing   { 0% { r: 6px; opacity: 0.9; } 100% { r: 22px; opacity: 0; } }
  @keyframes streamMove   { 0% { transform: translateX(0); opacity: 0; } 30% { opacity: 1; } 70% { opacity: 1; } 100% { transform: translateX(200px); opacity: 0; } }
  .fsu-1 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.1s; }
  .fsu-2 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.25s; }
  .fsu-3 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.4s; }
  .fsu-4 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.55s; }
  .dl-anim { stroke-dasharray: 800; stroke-dashoffset: 800; animation: drawLine 1s ease forwards 0.3s; }
`

const resolution = (
  <>
    {/* ── PASO 01: Teorema CAP ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#0d0c08', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Teorema CAP · Trade-off en Sistemas Distribuidos</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs><style>{KEYFRAMES}</style></defs>

          {/* Element 1: Glowing Equilateral CAP Triangle Vector */}
          <polygon
            points="400,90 220,280 580,280"
            fill="rgba(245,230,66,0.02)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="2"
            strokeLinejoin="round"
            className="dl-anim"
          />

          {/* Element 2: 3 Minimalist Vertex Nodes (C, A, P) */}
          <g className="fsu-1">
            {/* C: Consistencia (Top) */}
            <circle cx="400" cy="90" r="18" fill="#0d0c08" stroke={C_YELLOW} strokeWidth="2" />
            <circle cx="400" cy="90" r="6" fill={C_YELLOW} />
            <text x="400" y="58" fill={C_YELLOW} fontSize="13" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              CONSISTENCIA (C)
            </text>
            <text x="400" y="44" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Todos los nodos ven lo mismo
            </text>

            {/* A: Disponibilidad (Bottom-Left) */}
            <circle cx="220" cy="280" r="18" fill="#0d0c08" stroke={C_ORANGE} strokeWidth="2" />
            <circle cx="220" cy="280" r="6" fill={C_ORANGE} />
            <text x="170" y="308" fill={C_ORANGE} fontSize="12" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              DISPONIBILIDAD (A)
            </text>
            <text x="170" y="322" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Respuestas garantizadas
            </text>

            {/* P: Tolerancia a Particiones (Bottom-Right) */}
            <circle cx="580" cy="280" r="18" fill="#0d0c08" stroke={C_BLUE} strokeWidth="2" />
            <circle cx="580" cy="280" r="6" fill={C_BLUE} />
            <text x="630" y="308" fill={C_BLUE} fontSize="12" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              PARTICIONES (P)
            </text>
            <text x="630" y="322" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Tolerancia a cortes de red
            </text>
          </g>

          {/* Element 3: 3 Trade-off Edge Badges (CA, CP, AP) */}
          <g className="fsu-2">
            {/* CA Edge (Left): SQL */}
            <rect x="230" y="165" width="110" height="24" rx="4" fill="#0d0c08" stroke={C_YELLOW} strokeWidth="1" strokeOpacity="0.5" />
            <text x="285" y="181" fill={C_YELLOW} fontSize="8.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              CA · SQL Tradicional
            </text>

            {/* CP Edge (Right): MongoDB / Redis */}
            <rect x="460" y="165" width="110" height="24" rx="4" fill="#0d0c08" stroke={C_BLUE} strokeWidth="1" strokeOpacity="0.5" />
            <text x="515" y="181" fill={C_BLUE} fontSize="8.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              CP · MongoDB / Redis
            </text>

            {/* AP Edge (Bottom): Cassandra / DynamoDB */}
            <rect x="330" y="268" width="140" height="24" rx="4" fill="#0d0c08" stroke={C_ORANGE} strokeWidth="1" strokeOpacity="0.5" />
            <text x="400" y="284" fill={C_ORANGE} fontSize="8.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              AP · Cassandra / DynamoDB
            </text>
          </g>

          {/* Element 4: The 2-of-3 Rule Center Callout */}
          <g className="fsu-4">
            <rect x="325" y="178" width="150" height="30" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <text x="400" y="197" fill="#fff" fontSize="9" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.08em">
              MÁXIMO 2 DE 3
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            El <strong>Teorema CAP</strong> establece que un sistema distribuido solo puede garantizar dos de las tres propiedades: <em>Consistencia</em> (todos los nodos ven los mismos datos), <em>Disponibilidad</em> (el sistema siempre responde) y <em>Tolerancia a particiones</em> (funciona aunque fallen conexiones). Este trade-off es la base para decidir entre SQL y NoSQL.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 01</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Teorema CAP</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 02: SQL vs NoSQL ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#0c0c0a', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">SQL vs NoSQL · Comparación Directa</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs><style>{KEYFRAMES}</style></defs>

          {/* Element 1: SQL Relational Archetype Block */}
          <g className="fsu-1">
            <rect x="90" y="100" width="260" height="170" rx="10" fill="rgba(255,255,255,0.02)" stroke={C_BLUE} strokeWidth="1.5" strokeOpacity="0.5" />
            <text x="220" y="132" fill={C_BLUE} fontSize="14" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              SQL (Relacional)
            </text>
            <text x="220" y="152" fill="rgba(255,255,255,0.5)" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              PostgreSQL · Oracle · MySQL
            </text>
            <line x1="120" y1="168" x2="320" y2="168" stroke="rgba(255,255,255,0.1)" />
            <text x="220" y="195" fill="#fff" fontSize="10.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Consistencia Fuerte (ACID)
            </text>
            <text x="220" y="215" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="Inter,sans-serif" textAnchor="middle">
              Esquema Rígido · Escala Vertical
            </text>
          </g>

          {/* Element 2: Tension VS Comparison Divider */}
          <g className="fsu-2">
            <line x1="400" y1="90" x2="400" y2="280" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4,4" />
            <circle cx="400" cy="185" r="16" fill="#0c0c0a" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            <text x="400" y="190" fill="rgba(255,255,255,0.8)" fontSize="10" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              VS
            </text>
          </g>

          {/* Element 3: NoSQL Distributed Archetype Block */}
          <g className="fsu-3">
            <rect x="450" y="100" width="260" height="170" rx="10" fill="rgba(255,255,255,0.02)" stroke={C_YELLOW} strokeWidth="1.5" strokeOpacity="0.5" />
            <text x="580" y="132" fill={C_YELLOW} fontSize="14" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              NoSQL ("Not only SQL")
            </text>
            <text x="580" y="152" fill="rgba(255,255,255,0.5)" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Cassandra · MongoDB · Redis
            </text>
            <line x1="480" y1="168" x2="680" y2="168" stroke="rgba(255,255,255,0.1)" />
            <text x="580" y="195" fill="#fff" fontSize="10.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Alta Disponibilidad & Escala
            </text>
            <text x="580" y="215" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="Inter,sans-serif" textAnchor="middle">
              Esquema Flexible · Escala Horizontal
            </text>
          </g>

          {/* Element 4: Architectural Trade-off Summary Badge */}
          <g className="fsu-4">
            <rect x="250" y="295" width="300" height="30" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="314" fill="rgba(255,255,255,0.85)" fontSize="9" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.1em">
              INTEGRIDAD ACID VS VOLUMEN MASIVO DISTRIBUIDO
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            Las <strong>bases de datos relacionales (SQL)</strong> garantizan consistencia fuerte mediante transacciones ACID, pero su escalabilidad vertical las hace costosas para Big Data. Las <strong>NoSQL</strong> fueron diseñadas para escalar horizontalmente y adaptarse a estructuras variables, priorizando disponibilidad y tolerancia a particiones sobre consistencia inmediata.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 02</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">SQL vs NoSQL</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 03: Modelos NoSQL ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#0a0d08', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">NoSQL · Cuatro Familias de Datos</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs><style>{KEYFRAMES}</style></defs>

          {/* Element 1: Documental (MongoDB) */}
          <g className="fsu-1">
            <rect x="90" y="90" width="280" height="95" rx="8" fill="rgba(255,255,255,0.02)" stroke={C_ORANGE} strokeWidth="1.5" strokeOpacity="0.5" />
            <text x="110" y="122" fill={C_ORANGE} fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif">
              Documental · MongoDB
            </text>
            <text x="110" y="142" fill="#fff" fontSize="9.5" fontWeight="700" fontFamily="Inter,sans-serif">
              Documentos JSON / BSON
            </text>
            <text x="110" y="160" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif">
              Catálogos, e-commerce y contenido flexible
            </text>
          </g>

          {/* Element 2: De Grafos (Neo4j) */}
          <g className="fsu-2">
            <rect x="430" y="90" width="280" height="95" rx="8" fill="rgba(255,255,255,0.02)" stroke={C_PINK} strokeWidth="1.5" strokeOpacity="0.5" />
            <text x="450" y="122" fill={C_PINK} fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif">
              De Grafos · Neo4j
            </text>
            <text x="450" y="142" fill="#fff" fontSize="9.5" fontWeight="700" fontFamily="Inter,sans-serif">
              Nodos y Relaciones Directas
            </text>
            <text x="450" y="160" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif">
              Redes sociales, recomendaciones y fraude
            </text>
          </g>

          {/* Element 3: Clave-Valor (Redis) */}
          <g className="fsu-3">
            <rect x="90" y="210" width="280" height="95" rx="8" fill="rgba(255,255,255,0.02)" stroke={C_SAGE} strokeWidth="1.5" strokeOpacity="0.5" />
            <text x="110" y="242" fill={C_SAGE} fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif">
              Clave-Valor · Redis
            </text>
            <text x="110" y="262" fill="#fff" fontSize="9.5" fontWeight="700" fontFamily="Inter,sans-serif">
              Pares Key → Value en Memoria
            </text>
            <text x="110" y="280" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif">
              Caché ultra-rápida y sesiones de usuario
            </text>
          </g>

          {/* Element 4: Columnar (Cassandra) */}
          <g className="fsu-4">
            <rect x="430" y="210" width="280" height="95" rx="8" fill="rgba(255,255,255,0.02)" stroke={C_BLUE} strokeWidth="1.5" strokeOpacity="0.5" />
            <text x="450" y="242" fill={C_BLUE} fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif">
              Columnar · Cassandra
            </text>
            <text x="450" y="262" fill="#fff" fontSize="9.5" fontWeight="700" fontFamily="Inter,sans-serif">
              Columnas Distribuidas Masivas
            </text>
            <text x="450" y="280" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif">
              Series temporales, telemetría e IoT
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            NoSQL no es una única tecnología, sino una familia de cuatro modelos: <strong>Documentales</strong> (MongoDB) para contenido variable, <strong>De Grafos</strong> (Neo4j) para relaciones complejas, <strong>Clave-Valor</strong> (Redis) para caché ultra-rápida y <strong>Columnares</strong> (Cassandra) para series temporales y telemetría a gran escala.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 03</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Modelos NoSQL</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 04: Tecnologías por etapa ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#08090d', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Cadena de Tecnologías · Por Etapa del Pipeline</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs><style>{KEYFRAMES}</style></defs>

          {/* Element 1: Continuous Technology Conduit Rail */}
          <line x1="120" y1="190" x2="680" y2="190" stroke="rgba(255,255,255,0.08)" strokeWidth="6" strokeLinecap="round" />
          <line x1="120" y1="190" x2="680" y2="190" stroke={C_YELLOW} strokeWidth="2.5" strokeLinecap="round" className="dl-anim" />

          {/* Element 2: 5 Tech Leader Stage Nodes */}
          {[
            { stage: 'Ingesta', tech: 'Apache Kafka', col: C_ORANGE, x: 120 },
            { stage: 'Almacén', tech: 'HDFS / Snowflake', col: C_YELLOW, x: 260 },
            { stage: 'Cómputo', tech: 'Apache Spark', col: C_SAGE, x: 400 },
            { stage: 'Análisis', tech: 'Apache Hive', col: C_BLUE, x: 540 },
            { stage: 'Visualización', tech: 'Power BI / Tableau', col: C_PINK, x: 680 },
          ].map((item, i) => (
            <g key={item.stage} className={`fsu-${Math.min(i + 1, 4)}`}>
              <circle cx={item.x} cy={190} r={14} fill="#08090d" stroke={item.col} strokeWidth="1.5" />
              <circle cx={item.x} cy={190} r={5} fill={item.col} />
              
              {/* Tech name above */}
              <text x={item.x} y={150} fill={item.col} fontSize="11" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
                {item.tech}
              </text>
              {/* Pipeline stage below */}
              <text x={item.x} y={224} fill="rgba(255,255,255,0.4)" fontSize="9.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
                {item.stage}
              </text>
            </g>
          ))}

          {/* Element 3: Inter-Tech Data Handoff Pulses */}
          {[190, 330, 470, 610].map((cx, i) => (
            <text key={cx} x={cx} y={194} fill="rgba(255,255,255,0.25)" fontSize="12" fontFamily="Inter,sans-serif" textAnchor="middle" className={`fsu-${i + 1}`}>
              →
            </text>
          ))}

          {/* Element 4: Specialization Rule Badge */}
          <g className="fsu-4">
            <rect x="250" y="60" width="300" height="32" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="80" fill="rgba(255,255,255,0.85)" fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.1em">
              NINGUNA HERRAMIENTA RESUELVE TODO POR SÍ SOLA
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-lower-top">
          <div className="pp-step-body">
            <p>
              El ecosistema requiere una cadena de tecnologías especializadas: <strong>Apache Kafka</strong> para ingesta en tiempo real, <strong>Hadoop HDFS</strong> y Data Warehouses en nube para almacenamiento, <strong>Apache Spark</strong> para procesamiento distribuido ultrarrápido, <strong>Apache Hive</strong> para análisis con SQL y <strong>Power BI / Tableau</strong> para visualización y dashboards ejecutivos.
            </p>
          </div>
          <Link to="/problema/5" className="pp-next-section-btn">
            <span>Siguiente sección</span>
            <span className="pp-next-section-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 04</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Tecnologías del Ecosistema</h3></div>
        </div>
      </div>
    </div>
  </>
)

export default function Problem4() {
  return (
    <ProblemPage
      number="04"
      subject="Bases de Datos"
      title="SQL, NoSQL y Tecnologías"
      question="¿Qué modelo de base de datos elegir y qué tecnologías integran el ecosistema Big Data?"
      heroBackground="var(--color-charcoal)"
      heroVideo="/problem4-video.mp4"
      accent={ACCENT}
      theoryItems={theoryItems}
      approach={approach}
      resolution={resolution}
    />
  )
}
