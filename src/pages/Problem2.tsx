import { Link } from 'react-router-dom'
import ProblemPage from '../components/ProblemPage/ProblemPage'

const ACCENT = 'var(--accent-pink)'
const C_PINK = '#e77290'
const C_ORANGE = '#FF6B4A'
const C_SAGE = '#A8FF3E'
const C_YELLOW = '#F5E642'
const C_BLUE = '#59a7fb'

const theoryItems = [
  'Ingesta de datos',
  'Almacenamiento',
  'Procesamiento',
  'Análisis',
  'Visualización',
]

const approach = (
  <>
    <p>
      Un ecosistema Big Data está compuesto por distintas etapas que forman un <strong>flujo continuo</strong> en el que los datos son capturados, almacenados, procesados, analizados y finalmente presentados para facilitar su interpretación y acompañar la toma de decisiones.
    </p>
    <p>
      Cada etapa del pipeline tiene requerimientos y tecnologías específicas. La comprensión del flujo completo es fundamental para entender cómo los datos "crudos" se transforman en información útil de negocio.
    </p>
  </>
)

const KEYFRAMES = `
  @keyframes fadeSlideUp  { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes drawPath     { from { stroke-dashoffset: 800; } to { stroke-dashoffset: 0; } }
  @keyframes beaconGlow   { 0% { r: 5px; opacity: 0.9; } 100% { r: 20px; opacity: 0; } }
  @keyframes streamMove   { 0% { transform: translateX(0); opacity: 0; } 25% { opacity: 1; } 75% { opacity: 1; } 100% { transform: translateX(260px); opacity: 0; } }
  .fsu-1 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.1s; }
  .fsu-2 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.25s; }
  .fsu-3 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.4s; }
  .fsu-4 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.55s; }
  .dl-anim { stroke-dasharray: 800; stroke-dashoffset: 800; animation: drawPath 1s ease forwards 0.3s; }
`

const STAGES = [
  { label: 'Ingesta', color: C_PINK, x: 120 },
  { label: 'Almacenamiento', color: C_ORANGE, x: 250 },
  { label: 'Procesamiento', color: C_YELLOW, x: 390 },
  { label: 'Análisis', color: C_SAGE, x: 530 },
  { label: 'Visualización', color: C_BLUE, x: 670 },
]

const resolution = (
  <>
    {/* ── PASO 01: El Pipeline Completo ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#08090f', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Ecosistema Big Data · Pipeline Completo</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs>
            <style>{KEYFRAMES}</style>
            <linearGradient id="pipeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={C_PINK} />
              <stop offset="25%" stopColor={C_ORANGE} />
              <stop offset="50%" stopColor={C_YELLOW} />
              <stop offset="75%" stopColor={C_SAGE} />
              <stop offset="100%" stopColor={C_BLUE} />
            </linearGradient>
          </defs>

          {/* Element 1: Continuous Pipeline Rail */}
          <line x1="120" y1="190" x2="670" y2="190" stroke="rgba(255,255,255,0.08)" strokeWidth="6" strokeLinecap="round" />
          <line x1="120" y1="190" x2="670" y2="190" stroke="url(#pipeGrad)" strokeWidth="2.5" strokeLinecap="round" className="dl-anim" />

          {/* Element 2: 5 Minimalist Stage Beacon Nodes */}
          {STAGES.map((s, i) => (
            <g key={s.label} className={`fsu-${Math.min(i + 1, 4)}`}>
              {/* Outer halo */}
              <circle cx={s.x} cy={190} r={16} fill="rgba(255,255,255,0.03)" stroke={s.color} strokeWidth="1.5" strokeOpacity="0.5" />
              {/* Inner core */}
              <circle cx={s.x} cy={190} r={6} fill={s.color} style={{ filter: `drop-shadow(0 0 6px ${s.color})` }} />
              
              {/* Stage label above */}
              <text x={s.x} y={152} fill={s.color} fontSize="11" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
                {s.label}
              </text>
              {/* Stage sequence below */}
              <text x={s.x} y={226} fill="rgba(255,255,255,0.4)" fontSize="9.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
                {`0${i + 1}`}
              </text>
            </g>
          ))}

          {/* Element 3: Directional Step Indicator Pulses */}
          {[185, 320, 460, 600].map((cx, i) => (
            <text key={cx} x={cx} y={194} fill="rgba(255,255,255,0.25)" fontSize="12" fontFamily="Inter,sans-serif" textAnchor="middle" className={`fsu-${i + 1}`}>
              →
            </text>
          ))}

          {/* Element 4: Pipeline Paradigm Badge */}
          <g className="fsu-4">
            <rect x="250" y="60" width="300" height="32" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="80" fill="rgba(255,255,255,0.85)" fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.12em">
              FLUJO INTEGRADO · DE FUENTES A VALOR
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            Un ecosistema Big Data no se trata sólo de almacenar grandes cantidades de datos. Busca <strong>convertir esos datos en información</strong> que pueda utilizarse para tomar decisiones de negocio. El flujo recorre cinco etapas: ingesta, almacenamiento, procesamiento, análisis y visualización.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 01</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">El Pipeline Completo</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 02: Ingesta ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#0d0810', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Etapa 01 · Ingesta</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs><style>{KEYFRAMES}</style></defs>

          {/* Element 1: Multi-Source Converging Rays (APIs, DBs, IoT) */}
          {[
            { label: 'APIs & Web', y: 110 },
            { label: 'Bases de Datos', y: 190 },
            { label: 'Dispositivos IoT', y: 270 },
          ].map((src, i) => (
            <g key={src.label} className={`fsu-${i + 1}`}>
              {/* Origin pill */}
              <rect x="80" y={src.y - 18} width="160" height="36" rx="6" fill="rgba(255,255,255,0.025)" stroke={C_PINK} strokeWidth="1" strokeOpacity="0.4" />
              <circle cx="102" cy={src.y} r={4} fill={C_PINK} />
              <text x="120" y={src.y + 4} fill="#fff" fontSize="10.5" fontWeight="700" fontFamily="Inter,sans-serif">
                {src.label}
              </text>
              {/* Converging laser vector */}
              <line x1="240" y1={src.y} x2="480" y2="190" stroke={C_PINK} strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="5,5" />
            </g>
          ))}

          {/* Element 2: Central Ingestion Gateway Core */}
          <g className="fsu-3">
            <circle cx="500" cy="190" r="38" fill="rgba(231,114,144,0.08)" stroke={C_PINK} strokeWidth="2" />
            <circle cx="500" cy="190" r="8" fill={C_PINK} style={{ filter: `drop-shadow(0 0 8px ${C_PINK})` }} />
            <circle cx="500" cy="190" r="24" fill="none" stroke={C_PINK} strokeWidth="1" opacity="0.5" style={{ animation: 'beaconGlow 1.8s ease-out infinite' }} />
            <text x="500" y="244" fill={C_PINK} fontSize="11" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              INGESTA GATEWAY
            </text>
          </g>

          {/* Element 3: Outgoing Unified Ingestion Stream */}
          <g className="fsu-4">
            <line x1="538" y1="190" x2="680" y2="190" stroke={C_PINK} strokeWidth="3" strokeLinecap="round" />
            <circle cx="680" cy="190" r="5" fill="#fff" />
            <text x="610" y="176" fill="rgba(255,255,255,0.5)" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              → ALMACÉN
            </text>
          </g>

          {/* Element 4: Throughput Status Badge */}
          <g className="fsu-2">
            <rect x="520" y="70" width="200" height="34" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="620" y="91" fill={C_PINK} fontSize="10" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              MILLONES DE EVENTOS / SEG
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            La <strong>ingesta de datos</strong> consiste en recopilar e incorporar información proveniente de diferentes fuentes: bases de datos, redes sociales, sistemas empresariales o dispositivos IoT. Debido a que estas fuentes generan datos con diferentes estructuras y formatos, la ingesta puede incluir procesos de validación, limpieza y transformación.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 02</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Ingesta de Datos</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 03: Almacenamiento ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#0a0a08', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Etapa 02 · Almacenamiento</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs><style>{KEYFRAMES}</style></defs>

          {/* Element 1: Data Lake Architecture Pillar */}
          <g className="fsu-1">
            <rect x="90" y="120" width="180" height="130" rx="8" fill="rgba(255,255,255,0.02)" stroke={C_ORANGE} strokeWidth="1.5" strokeOpacity="0.5" />
            <ellipse cx="180" cy="145" rx="40" ry="8" fill="none" stroke={C_ORANGE} strokeWidth="1.5" />
            <ellipse cx="180" cy="185" rx="40" ry="8" fill="none" stroke={C_ORANGE} strokeWidth="1" strokeOpacity="0.4" />
            <text x="180" y="215" fill={C_ORANGE} fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              Data Lake
            </text>
            <text x="180" y="232" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Datos Crudos · Any format
            </text>
          </g>

          {/* Element 2: Data Warehouse Architecture Pillar */}
          <g className="fsu-2">
            <rect x="310" y="120" width="180" height="130" rx="8" fill="rgba(255,255,255,0.02)" stroke={C_YELLOW} strokeWidth="1.5" strokeOpacity="0.5" />
            {/* Structured shelf layers */}
            <line x1="335" y1="150" x2="465" y2="150" stroke={C_YELLOW} strokeWidth="1.5" strokeOpacity="0.7" />
            <line x1="335" y1="175" x2="465" y2="175" stroke={C_YELLOW} strokeWidth="1.5" strokeOpacity="0.7" />
            <text x="400" y="215" fill={C_YELLOW} fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              Data Warehouse
            </text>
            <text x="400" y="232" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Estructurado · Optimizado
            </text>
          </g>

          {/* Element 3: Data Mart Architecture Pillar */}
          <g className="fsu-3">
            <rect x="530" y="120" width="180" height="130" rx="8" fill="rgba(255,255,255,0.02)" stroke={C_SAGE} strokeWidth="1.5" strokeOpacity="0.5" />
            {/* Departmental partition node */}
            <rect x="560" y="145" width="40" height="30" rx="4" fill="rgba(168,255,62,0.1)" stroke={C_SAGE} strokeWidth="1" />
            <rect x="610" y="145" width="40" height="30" rx="4" fill="rgba(168,255,62,0.1)" stroke={C_SAGE} strokeWidth="1" />
            <text x="620" y="215" fill={C_SAGE} fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              Data Mart
            </text>
            <text x="620" y="232" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Subconjunto por Área
            </text>
          </g>

          {/* Element 4: Storage Evolution Horizon Ray */}
          <g className="fsu-4">
            <line x1="90" y1="285" x2="710" y2="285" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="308" fill="rgba(255,255,255,0.35)" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.1em">
              ESQUEMA: CRUDO (READ) → CORPORATIVO (WRITE) → DEPARTAMENTAL
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            Una vez incorporados, los datos necesitan un <strong>sistema de almacenamiento</strong> que permita conservarlos y acceder a ellos eficientemente. En Big Data pueden utilizarse diferentes alternativas según el tipo y propósito de la información: <em>Data Lakes</em>, <em>Data Warehouses</em> y <em>Data Marts</em>.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 03</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Almacenamiento</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 04: Procesamiento ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#0a0d08', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Etapa 03 · Procesamiento</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs><style>{KEYFRAMES}</style></defs>

          {/* Element 1: Raw Unorganized Input Block */}
          <g className="fsu-1">
            <rect x="90" y="130" width="160" height="110" rx="8" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="4,4" />
            {/* Scrambled dots */}
            <circle cx="140" cy="165" r="4" fill="rgba(255,255,255,0.3)" />
            <circle cx="180" cy="155" r="3" fill="rgba(255,255,255,0.3)" />
            <circle cx="160" cy="180" r="5" fill="rgba(255,255,255,0.3)" />
            <text x="170" y="215" fill="rgba(255,255,255,0.5)" fontSize="11" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Datos Crudos
            </text>
          </g>

          {/* Element 2: Central Processing Engine (ETL / Spark) */}
          <g className="fsu-2">
            <line x1="250" y1="185" x2="330" y2="185" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
            <rect x="330" y="115" width="160" height="140" rx="10" fill="rgba(168,255,62,0.04)" stroke={C_SAGE} strokeWidth="1.5" />
            <circle cx="410" cy="160" r="16" fill="rgba(168,255,62,0.1)" stroke={C_SAGE} strokeWidth="1.5" />
            <text x="410" y="165" fill={C_SAGE} fontSize="14" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              ⚡
            </text>
            <text x="410" y="205" fill={C_SAGE} fontSize="11" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              MOTOR ETL
            </text>
            <text x="410" y="222" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Limpieza & Transformación
            </text>
            <line x1="490" y1="185" x2="570" y2="185" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
          </g>

          {/* Element 3: Clean Structured Output Grid */}
          <g className="fsu-3">
            <rect x="570" y="130" width="160" height="110" rx="8" fill="rgba(168,255,62,0.03)" stroke={C_SAGE} strokeWidth="1.5" />
            {/* Structured rows */}
            {[0, 1, 2].map((r) => (
              <rect key={r} x="590" y="152 + r * 16" width="120" height="8" rx="2" fill={C_SAGE} opacity={0.6 - r * 0.15} />
            ))}
            <text x="650" y="215" fill={C_SAGE} fontSize="11" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              Datos Listos
            </text>
          </g>

          {/* Element 4: Transformation Status Metric Badge */}
          <g className="fsu-4">
            <rect x="250" y="295" width="300" height="30" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="314" fill="rgba(255,255,255,0.85)" fontSize="9" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.1em">
              DEPURACIÓN · INTEGRACIÓN · ESTRUCTURACIÓN
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            En el <strong>procesamiento</strong>, los datos almacenados son organizados y transformados para ser utilizados en análisis posteriores. Esto incluye la integración de información de distintas fuentes, la conversión de formatos, la eliminación de datos duplicados o incorrectos y la estructuración de los conjuntos de datos.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 04</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Procesamiento</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 05: Análisis y Visualización ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#080a10', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Etapas 04 & 05 · Análisis y Visualización</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs><style>{KEYFRAMES}</style></defs>

          {/* Element 1: Pattern Recognition Cluster (Análisis) */}
          <g className="fsu-1">
            <rect x="90" y="115" width="220" height="145" rx="8" fill="rgba(255,255,255,0.02)" stroke={C_BLUE} strokeWidth="1" strokeOpacity="0.4" />
            {/* Cluster Nodes & Connections */}
            <circle cx="160" cy="170" r="6" fill={C_BLUE} />
            <circle cx="210" cy="150" r="5" fill={C_BLUE} opacity="0.8" />
            <circle cx="220" cy="195" r="4" fill={C_BLUE} opacity="0.6" />
            <line x1="160" y1="170" x2="210" y2="150" stroke={C_BLUE} strokeWidth="1.5" strokeOpacity="0.5" />
            <line x1="160" y1="170" x2="220" y2="195" stroke={C_BLUE} strokeWidth="1.5" strokeOpacity="0.5" />
            <line x1="210" y1="150" x2="220" y2="195" stroke={C_BLUE} strokeWidth="1" strokeOpacity="0.3" strokeDasharray="2,2" />
            
            <text x="200" y="235" fill={C_BLUE} fontSize="11" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              Modelos & Patrones
            </text>
          </g>

          {/* Element 2: Analytical Translation Bridge Vector */}
          <g className="fsu-2">
            <line x1="310" y1="185" x2="470" y2="185" stroke="rgba(255,255,255,0.15)" strokeWidth="2" strokeDasharray="4,4" />
            <rect x="360" y="172" width="60" height="26" rx="4" fill="#080a10" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <text x="390" y="188" fill="rgba(255,255,255,0.7)" fontSize="9" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              INSIGHT
            </text>
          </g>

          {/* Element 3: Visual Dashboard Decision Graphic */}
          <g className="fsu-3">
            <rect x="470" y="115" width="240" height="145" rx="8" fill="rgba(255,255,255,0.02)" stroke={C_PINK} strokeWidth="1" strokeOpacity="0.4" />
            {/* Minimalist chart pillars */}
            {[45, 75, 55, 95].map((h, i) => (
              <rect
                key={i}
                x={515 + i * 40}
                y={200 - h}
                width={24}
                height={h}
                rx={3}
                fill={C_PINK}
                opacity={0.5 + i * 0.15}
              />
            ))}
            <line x1="500" y1="202" x2="680" y2="202" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <text x="590" y="235" fill={C_PINK} fontSize="11" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              Dashboards & Decisiones
            </text>
          </g>

          {/* Element 4: Value Impact Swiss Metric Badge */}
          <g className="fsu-4">
            <rect x="250" y="295" width="300" height="30" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="314" fill="rgba(255,255,255,0.85)" fontSize="9" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.1em">
              CONVERTIR DATOS EN ACCIÓN DE NEGOCIO
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-lower-top">
          <div className="pp-step-body">
            <p>
              El <strong>análisis</strong> permite identificar tendencias, patrones, relaciones o comportamientos que no serían evidentes a partir de los datos sin procesar. A partir de estos resultados, la <strong>visualización</strong> representa la información en gráficos, reportes o paneles que facilitan la interpretación y apoyan la toma de decisiones de negocio.
            </p>
          </div>
          <Link to="/problema/3" className="pp-next-section-btn">
            <span>Siguiente sección</span>
            <span className="pp-next-section-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 05</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Análisis y Visualización</h3></div>
        </div>
      </div>
    </div>
  </>
)

export default function Problem2() {
  return (
    <ProblemPage
      number="02"
      subject="Arquitectura"
      title="Ecosistema Big Data"
      question="¿Cómo se organiza el flujo de datos desde su captura hasta su conversión en valor de negocio?"
      heroBackground="var(--color-charcoal)"
      heroVideo="/problem2-video.mp4"
      accent={ACCENT}
      theoryItems={theoryItems}
      approach={approach}
      resolution={resolution}
    />
  )
}
