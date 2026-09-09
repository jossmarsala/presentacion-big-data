import ProblemPage from '../components/ProblemPage/ProblemPage'

const ACCENT = 'var(--accent-blue)'
const C_PINK   = '#e77290'
const C_ORANGE = '#FF6B4A'
const C_YELLOW = '#F5E642'
const C_SAGE   = '#A8FF3E'
const C_BLUE   = '#59a7fb'

const theoryItems = [
  'Caso Práctico',
  'Retail y E-commerce',
  'Data Lake · HDFS',
  'Machine Learning',
  'MongoDB',
  'Apache Kafka · Spark',
]

const approach = (
  <>
    <p>
      Una <strong>tienda de moda online</strong> necesita integrar datos de navegación web en tiempo real, niveles de inventario y ventas históricas para prever la demanda y ofrecer recomendaciones personalizadas.
    </p>
    <p>
      Proponemos una arquitectura de Big Data completa. Desde la ingesta de eventos con Apache Kafka, almacenamiento flexible en Hadoop HDFS, hasta el procesamiento en memoria con Apache Spark para ejecutar algoritmos predictivos y la disponibilidad de catálogos en MongoDB.
    </p>
  </>
)

const KEYFRAMES = `
  @keyframes fadeSlideUp  { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes drawLine     { from { stroke-dashoffset: 800; } to { stroke-dashoffset: 0; } }
  .fsu-1 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.1s; }
  .fsu-2 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.25s; }
  .fsu-3 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.4s; }
  .fsu-4 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.55s; }
  .dl-anim { stroke-dasharray: 800; stroke-dashoffset: 800; animation: drawLine 1.2s ease forwards 0.3s; }
`

const resolution = (
  <>
    {/* ── PASO 01: La Problemática ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#090b12', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Caso Práctico · Problemática de la Tienda Online</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs>
            <style>{KEYFRAMES}</style>
            <linearGradient id="p6s1Conveyor" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={C_PINK} stopOpacity="0.8" />
              <stop offset="100%" stopColor={C_BLUE} stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Element 1: Fuentes Omnicanal Desconectadas */}
          <g className="fsu-1">
            <rect x="75" y="105" width="220" height="180" rx="12" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <text x="185" y="132" fill="rgba(255,255,255,0.5)" fontSize="9" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.08em">
              FUENTES DESCONECTADAS
            </text>
            {[
              { label: 'Clics y Sesiones (Web / App)', col: C_PINK, y: 160 },
              { label: 'Ventas Históricas y Pedidos', col: C_SAGE, y: 195 },
              { label: 'Stock en Tiendas y Depósitos', col: C_YELLOW, y: 230 },
              { label: 'Catálogo de Temporada', col: C_BLUE, y: 265 },
            ].map((src) => (
              <g key={src.label}>
                <circle cx="95" cy={src.y - 4} r={3.5} fill={src.col} />
                <text x="108" y={src.y} fill="#fff" fontSize="9" fontWeight="600" fontFamily="Inter,sans-serif">
                  {src.label}
                </text>
              </g>
            ))}
          </g>

          {/* Element 2: Vector de Latencia y Fricción */}
          <g className="fsu-2">
            <line x1="295" y1="195" x2="475" y2="195" stroke="rgba(255,255,255,0.08)" strokeWidth="4" strokeLinecap="round" />
            <line x1="295" y1="195" x2="475" y2="195" stroke="url(#p6s1Conveyor)" strokeWidth="2" strokeLinecap="round" className="dl-anim" />
            <circle cx="385" cy="195" r="5" fill={C_BLUE} style={{ filter: `drop-shadow(0 0 6px ${C_BLUE})` }} />
            <text x="385" y="178" fill="rgba(255,255,255,0.5)" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.08em">
              DESCONEXIÓN &gt; 24H
            </text>
          </g>

          {/* Element 3: Objetivos Estratégicos del Negocio */}
          <g className="fsu-3">
            <rect x="475" y="105" width="250" height="180" rx="12" fill="rgba(89,167,251,0.03)" stroke={C_BLUE} strokeWidth="1.5" strokeDasharray="4,4" />
            <text x="600" y="132" fill={C_BLUE} fontSize="11" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              OBJETIVOS DE NEGOCIO
            </text>
            <text x="600" y="148" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="Inter,sans-serif" textAnchor="middle">
              Experiencia &amp; Eficiencia
            </text>
            <line x1="510" y1="162" x2="690" y2="162" stroke="rgba(89,167,251,0.2)" />
            {[
              '• Predecir rotura de stock y demanda',
              '• Recomendaciones 1:1 en < 50ms',
              '• Ajuste dinámico de precios y ofertas',
            ].map((err, i) => (
              <text key={err} x="515" y={185 + i * 22} fill="rgba(255,255,255,0.7)" fontSize="8.5" fontFamily="Inter,sans-serif">
                {err}
              </text>
            ))}
            <rect x="525" y="248" width="150" height="22" rx="4" fill="rgba(89,167,251,0.15)" stroke={C_BLUE} strokeWidth="1" />
            <text x="600" y="263" fill={C_BLUE} fontSize="8.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              CONVERSIÓN DIGITAL
            </text>
          </g>

          {/* Element 4: Diagnóstico de Arquitectura */}
          <g className="fsu-4">
            <rect x="230" y="44" width="340" height="34" rx="7" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="65" fill="rgba(255,255,255,0.85)" fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.08em">
              DIAGNÓSTICO · DESAFÍO EN RETAIL Y E-COMMERCE
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            El cliente necesita optimizar su sistema para integrar información de diversas fuentes y velocidades: el comportamiento de usuarios en tiempo real (clics y navegación en app y web) y datos estructurados de inventario y ventas históricas. El objetivo es prever la demanda futura y ofrecer recomendaciones personalizadas que aumenten la conversión.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 01</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">La Problemática</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 02: Arquitectura y Tecnologías ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#080c10', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Solución · Tecnologías de Big Data</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs>
            <style>{KEYFRAMES}</style>
            <linearGradient id="p6s2Conduit" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={C_ORANGE} />
              <stop offset="50%" stopColor={C_SAGE} />
              <stop offset="100%" stopColor={C_BLUE} />
            </linearGradient>
          </defs>

          {/* Element 1: Ingesta & Data Lake (Kafka + Hadoop HDFS) */}
          <g className="fsu-1">
            <rect x="70" y="110" width="195" height="170" rx="12" fill="rgba(255,107,74,0.03)" stroke={C_ORANGE} strokeWidth="1.5" />
            <text x="167" y="138" fill={C_ORANGE} fontSize="12" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              INGESTA &amp; LAKE
            </text>
            <text x="167" y="155" fill="rgba(255,255,255,0.45)" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Captura &amp; Almacén Crudo
            </text>
            <line x1="95" y1="170" x2="240" y2="170" stroke="rgba(255,107,74,0.2)" />
            <rect x="90" y="185" width="155" height="34" rx="6" fill="rgba(255,107,74,0.08)" stroke={C_ORANGE} strokeWidth="1" strokeOpacity="0.4" />
            <text x="167" y="200" fill={C_ORANGE} fontSize="9" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              Apache Kafka
            </text>
            <text x="167" y="212" fill="rgba(255,255,255,0.4)" fontSize="7.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Streaming de Clics y Eventos
            </text>
            <rect x="90" y="228" width="155" height="34" rx="6" fill="rgba(245,230,66,0.08)" stroke={C_YELLOW} strokeWidth="1" strokeOpacity="0.4" />
            <text x="167" y="243" fill={C_YELLOW} fontSize="9" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              Hadoop HDFS
            </text>
            <text x="167" y="255" fill="rgba(255,255,255,0.4)" fontSize="7.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Data Lake Flexible
            </text>
          </g>

          {/* Element 2: Motor Central ML (Apache Spark) */}
          <g className="fsu-2">
            <line x1="265" y1="195" x2="305" y2="195" stroke={C_SAGE} strokeWidth="2" strokeDasharray="3,3" />
            <rect x="305" y="115" width="180" height="160" rx="12" fill="rgba(168,255,62,0.04)" stroke={C_SAGE} strokeWidth="1.5" />
            <circle cx="395" cy="148" r="14" fill="#080c10" stroke={C_SAGE} strokeWidth="1.5" />
            <circle cx="395" cy="148" r="5" fill={C_SAGE} style={{ filter: `drop-shadow(0 0 6px ${C_SAGE})` }} />
            <text x="395" y="178" fill={C_SAGE} fontSize="12" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              APACHE SPARK
            </text>
            <text x="395" y="194" fill="rgba(255,255,255,0.45)" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              ETL &amp; Machine Learning
            </text>
            <line x1="330" y1="206" x2="460" y2="206" stroke="rgba(168,255,62,0.2)" />
            <text x="395" y="225" fill="rgba(255,255,255,0.7)" fontSize="8" fontFamily="Inter,sans-serif" textAnchor="middle">
              • Modelos de Recomendación
            </text>
            <text x="395" y="243" fill="rgba(255,255,255,0.7)" fontSize="8" fontFamily="Inter,sans-serif" textAnchor="middle">
              • Predicción de Demanda
            </text>
            <text x="395" y="261" fill="rgba(255,255,255,0.4)" fontSize="7.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Procesamiento en Memoria
            </text>
          </g>

          {/* Element 3: Camino A - Operacional / Cliente (MongoDB) */}
          <g className="fsu-3">
            <path d="M 485 160 C 505 160, 505 138, 525 138" fill="none" stroke={C_PINK} strokeWidth="2" strokeLinecap="round" />
            <rect x="525" y="95" width="205" height="86" rx="10" fill="rgba(231,114,144,0.04)" stroke={C_PINK} strokeWidth="1.5" />
            <text x="627" y="120" fill={C_PINK} fontSize="10.5" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              CAMINO A · OPERACIONAL
            </text>
            <text x="627" y="136" fill="#fff" fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              MongoDB (NoSQL)
            </text>
            <text x="627" y="154" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="Inter,sans-serif" textAnchor="middle">
              Recomendaciones 1:1 a la App &lt; 15ms
            </text>
            <text x="627" y="168" fill={C_PINK} fontSize="7.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Experiencia de Usuario en Vivo
            </text>
          </g>

          {/* Element 4: Camino B - Analítico / Negocio (Power BI) */}
          <g className="fsu-4">
            <path d="M 485 230 C 505 230, 505 248, 525 248" fill="none" stroke={C_BLUE} strokeWidth="2" strokeLinecap="round" />
            <rect x="525" y="205" width="205" height="86" rx="10" fill="rgba(89,167,251,0.04)" stroke={C_BLUE} strokeWidth="1.5" />
            <text x="627" y="230" fill={C_BLUE} fontSize="10.5" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              CAMINO B · ANALÍTICO
            </text>
            <text x="627" y="246" fill="#fff" fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              Power BI (Dashboards)
            </text>
            <text x="627" y="264" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="Inter,sans-serif" textAnchor="middle">
              Control de Stock &amp; Efectividad Ofertas
            </text>
            <text x="627" y="278" fill={C_BLUE} fontSize="7.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Toma de Decisiones de Negocio
            </text>
            
            {/* Insignia Superior de Arquitectura Dual */}
            <rect x="240" y="44" width="320" height="32" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="64" fill="rgba(255,255,255,0.85)" fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.08em">
              ARQUITECTURA DUAL · OPERACIONAL + ANALÍTICA
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            Proponemos: <strong>Apache Kafka</strong> para capturar el comportamiento del cliente en tiempo real; <strong>Hadoop HDFS</strong> como Data Lake para guardar datos no estructurados y estructurados gracias a su flexibilidad <em>schema-on-read</em>; <strong>Apache Spark</strong> para ejecutar algoritmos de Machine Learning y predecir demanda en memoria; <strong>MongoDB</strong> (NoSQL documental) para gestionar el catálogo y perfiles que cambian constantemente; y <strong>Power BI</strong> para monitorear inventarios y la efectividad de ofertas.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 02</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Tecnologías Implementadas</h3></div>
        </div>
      </div>
    </div>
  </>
)

export default function Problem6() {
  return (
    <ProblemPage
      number="06"
      subject="Caso Práctico"
      title="Tienda de Moda Online"
      question="¿Cómo emplear herramientas Big Data en retail para predecir la demanda y personalizar recomendaciones?"
      heroBackground="var(--color-charcoal)"
      heroVideo="/problem4-video.mp4"
      accent={ACCENT}
      theoryItems={theoryItems}
      approach={approach}
      resolution={resolution}
    />
  )
}
