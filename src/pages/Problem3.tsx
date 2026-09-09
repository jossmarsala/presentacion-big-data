import { Link } from 'react-router-dom'
import ProblemPage from '../components/ProblemPage/ProblemPage'

const ACCENT = 'var(--accent-sage)'
const C_SAGE = '#A8FF3E'
const C_ORANGE = '#FF6B4A'
const C_YELLOW = '#F5E642'
const C_PINK = '#e77290'
const C_BLUE = '#59a7fb'

const theoryItems = [
  'Data Warehouse',
  'Data Lake',
  'Data Mart',
  'Schema-on-write',
  'Schema-on-read',
]

const approach = (
  <>
    <p>
      En un ecosistema Big Data existen diferentes enfoques para guardar la información según el <strong>nivel de procesamiento previo</strong> y el objetivo de análisis. Los tres modelos principales son el Data Warehouse, el Data Lake y el Data Mart.
    </p>
    <p>
      La diferencia clave entre ellos radica en cuándo se define la estructura de los datos (<em>schema-on-write</em> vs <em>schema-on-read</em>), el tipo de información que admiten y a qué perfiles de usuario están orientados. La elección del modelo correcto depende del volumen, variedad y propósito de los datos.
    </p>
  </>
)

const KEYFRAMES = `
  @keyframes fadeSlideUp  { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes drawLine     { from { stroke-dashoffset: 800; } to { stroke-dashoffset: 0; } }
  @keyframes beaconGlow   { 0% { r: 6px; opacity: 0.9; } 100% { r: 22px; opacity: 0; } }
  @keyframes laserMove    { 0% { transform: translateX(0); opacity: 0; } 30% { opacity: 1; } 70% { opacity: 1; } 100% { transform: translateX(220px); opacity: 0; } }
  .fsu-1 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.1s; }
  .fsu-2 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.25s; }
  .fsu-3 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.4s; }
  .fsu-4 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.55s; }
  .dl-anim { stroke-dasharray: 800; stroke-dashoffset: 800; animation: drawLine 1s ease forwards 0.3s; }
`

const resolution = (
  <>
    {/* ── PASO 01: Data Warehouse ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#08100a', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Modelo 01 · Data Warehouse</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs>
            <style>{KEYFRAMES}</style>
            <linearGradient id="dwGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(168,255,62,0.1)" />
              <stop offset="100%" stopColor={C_SAGE} />
            </linearGradient>
          </defs>

          {/* Element 1: Fuentes Operacionales (Inputs) */}
          <g className="fsu-1">
            {[
              { name: 'ERP · Finanzas', y: 125 },
              { name: 'CRM · Clientes', y: 185 },
              { name: 'POS · Ventas', y: 245 },
            ].map((src) => (
              <g key={src.name}>
                <rect x="60" y={src.y - 16} width="145" height="32" rx="6" fill="rgba(255,255,255,0.025)" stroke={C_SAGE} strokeWidth="1" strokeOpacity="0.4" />
                <circle cx="78" cy={src.y} r={4} fill={C_SAGE} />
                <text x="94" y={src.y + 4} fill="#fff" fontSize="10" fontWeight="700" fontFamily="Inter,sans-serif">
                  {src.name}
                </text>
                <line x1="205" y1={src.y} x2="285" y2="185" stroke={C_SAGE} strokeWidth="1.5" strokeDasharray="4,4" strokeOpacity="0.35" />
              </g>
            ))}
          </g>

          {/* Element 2: Schema-on-Write Blueprint Gate (Filtro Estricto de Esquema) */}
          <g className="fsu-2">
            <rect x="285" y="105" width="140" height="160" rx="8" fill="rgba(168,255,62,0.04)" stroke={C_SAGE} strokeWidth="1.5" strokeDasharray="3,3" />
            <rect x="285" y="105" width="140" height="26" rx="6" fill="rgba(168,255,62,0.15)" />
            <text x="355" y="122" fill={C_SAGE} fontSize="9" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.06em">
              ESQUEMA PREVIO
            </text>
            {/* Table schema skeleton */}
            {[
              { col: 'ID_CLIENTE', y: 142 },
              { col: 'FECHA_COMPRA', y: 168 },
              { col: 'MONTO_TOTAL', y: 194 },
              { col: 'CATEGORÍA', y: 220 },
            ].map((c) => (
              <g key={c.col}>
                <rect x="297" y={c.y} width="116" height="20" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <text x="355" y={c.y + 14} fill="rgba(255,255,255,0.75)" fontSize="8" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
                  {c.col}
                </text>
              </g>
            ))}
            <text x="355" y="284" fill={C_SAGE} fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              Schema-on-Write
            </text>
          </g>

          {/* Element 3: Data Warehouse Central Repository (Clean Vault) */}
          <g className="fsu-3">
            <line x1="425" y1="185" x2="480" y2="185" stroke={C_SAGE} strokeWidth="2" />
            <rect x="480" y="105" width="240" height="160" rx="10" fill="rgba(255,255,255,0.03)" stroke={C_SAGE} strokeWidth="2" />
            <text x="600" y="135" fill={C_SAGE} fontSize="14" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              DATA WAREHOUSE
            </text>
            <text x="600" y="152" fill="rgba(255,255,255,0.5)" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Repositorio Central Corporativo
            </text>
            
            {/* Relational Table Mockup */}
            <rect x="505" y="165" width="190" height="42" rx="4" fill="rgba(168,255,62,0.08)" stroke={C_SAGE} strokeWidth="1" strokeOpacity="0.5" />
            <line x1="565" y1="165" x2="565" y2="207" stroke="rgba(168,255,62,0.3)" />
            <line x1="635" y1="165" x2="635" y2="207" stroke="rgba(168,255,62,0.3)" />
            <line x1="505" y1="179" x2="695" y2="179" stroke="rgba(168,255,62,0.3)" />
            <text x="600" y="222" fill="#fff" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              100% Datos Estructurados (SQL)
            </text>
            
            <text x="600" y="250" fill={C_SAGE} fontSize="10" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              → Consultas BI & Dashboards
            </text>
          </g>

          {/* Element 4: Clarifying Architecture Rule Badge */}
          <g className="fsu-4">
            <rect x="230" y="55" width="340" height="32" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="75" fill="rgba(255,255,255,0.85)" fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.08em">
              REGLA: DEFINIR ESQUEMA ANTES DE GUARDAR
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            Los <strong>Data Warehouses</strong> son repositorios centralizados diseñados para almacenar exclusivamente datos estructurados, ya limpiados y organizados para su análisis. Utilizan un enfoque <em>schema-on-write</em>: la estructura se define strictly antes de cargar los datos. Son la herramienta ideal para analistas de negocio que necesitan consultas rápidas y confiables.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 01</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Data Warehouse</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 02: Data Lake ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#08100e', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Modelo 02 · Data Lake</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs>
            <style>{KEYFRAMES}</style>
            <radialGradient id="lakeGlowNew" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={C_ORANGE} stopOpacity="0.22" />
              <stop offset="100%" stopColor={C_ORANGE} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Element 1: Multi-Format Inflow Vectors (Any format) */}
          <g className="fsu-1">
            {[
              { fmt: 'Video / Audio', y: 120 },
              { fmt: 'JSON / Logs', y: 185 },
              { fmt: 'Tablas CSV', y: 250 },
            ].map((d, i) => (
              <g key={d.fmt}>
                <rect x="90" y={d.y - 15} width="120" height="30" rx="6" fill="rgba(255,255,255,0.025)" stroke={C_ORANGE} strokeWidth="1" strokeOpacity="0.35" />
                <text x="150" y={d.y + 4} fill="rgba(255,255,255,0.8)" fontSize="9.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
                  {d.fmt}
                </text>
                <line x1="210" y1={d.y} x2="330" y2="185" stroke={C_ORANGE} strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="4,4" className={`fsu-${i + 1}`} />
              </g>
            ))}
          </g>

          {/* Element 2: Deep Reservoir Basin Lake */}
          <g className="fsu-2">
            <ellipse cx="440" cy="185" rx="140" ry="75" fill="url(#lakeGlowNew)" />
            <ellipse cx="440" cy="185" rx="130" ry="70" fill="none" stroke={C_ORANGE} strokeWidth="1.5" strokeOpacity="0.4" />
            <ellipse cx="440" cy="185" rx="80" ry="40" fill="rgba(255,107,74,0.05)" stroke={C_ORANGE} strokeWidth="1" strokeOpacity="0.3" />
            <text x="440" y="180" fill={C_ORANGE} fontSize="13" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              DATA LAKE
            </text>
            <text x="440" y="198" fill="rgba(255,255,255,0.45)" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.06em">
              DATOS CRUDOS
            </text>
          </g>

          {/* Element 3: Dynamic Schema-on-Read Query Laser */}
          <g className="fsu-3">
            <line x1="570" y1="185" x2="690" y2="185" stroke={C_ORANGE} strokeWidth="3" strokeLinecap="round" />
            <circle cx="690" cy="185" r="5" fill="#fff" />
            <text x="630" y="168" fill={C_ORANGE} fontSize="9" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              SCHEMA-ON-READ
            </text>
            <text x="630" y="210" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="Inter,sans-serif" textAnchor="middle">
              Estructura al consultar
            </text>
          </g>

          {/* Element 4: Capacity & Governance Status Badge */}
          <g className="fsu-4">
            <rect x="250" y="60" width="300" height="32" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="80" fill="rgba(255,255,255,0.85)" fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.1em">
              ESCALA PETABYTE · FORMATO ORIGINAL
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            Los <strong>Data Lakes</strong> almacenan los datos en su formato original o "crudo", admitiendo información estructurada, semiestructurada y no estructurada. Emplean un modelo <em>schema-on-read</em>: la estructura se define recién cuando los datos van a ser leídos. Su mayor riesgo: sin buena gobernanza, puede convertirse en un <em>data swamp</em> del que es imposible extraer valor.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 02</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Data Lake</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 03: Data Mart ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#0a0c08', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Modelo 03 · Data Mart</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs><style>{KEYFRAMES}</style></defs>

          {/* Element 1: Central Corporate Warehouse Source (DW) */}
          <g className="fsu-1">
            <rect x="100" y="125" width="160" height="120" rx="8" fill="rgba(168,255,62,0.03)" stroke={C_SAGE} strokeWidth="1.5" />
            <text x="180" y="175" fill={C_SAGE} fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              Data Warehouse
            </text>
            <text x="180" y="195" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Repositorio Global
            </text>
          </g>

          {/* Element 2: 3 Departmental Laser Branch Rays */}
          <g className="fsu-2">
            <line x1="260" y1="185" x2="480" y2="120" stroke={C_YELLOW} strokeWidth="1.5" strokeDasharray="4,4" />
            <line x1="260" y1="185" x2="480" y2="185" stroke={C_PINK} strokeWidth="1.5" strokeDasharray="4,4" />
            <line x1="260" y1="185" x2="480" y2="250" stroke={C_ORANGE} strokeWidth="1.5" strokeDasharray="4,4" />
          </g>

          {/* Element 3: 3 Specialized Departmental Mart Nodes */}
          <g className="fsu-3">
            {[
              { name: 'Finanzas', sub: 'Contabilidad & ROI', y: 120, col: C_YELLOW },
              { name: 'Marketing', sub: 'Campañas & Clientes', y: 185, col: C_PINK },
              { name: 'Ventas (OLAP)', sub: 'Cubo de Conversión', y: 250, col: C_ORANGE },
            ].map((mart) => (
              <g key={mart.name}>
                <rect x="480" y={mart.y - 20} width="190" height="40" rx="6" fill="rgba(255,255,255,0.025)" stroke={mart.col} strokeWidth="1.5" />
                <circle cx="505" cy={mart.y} r={4} fill={mart.col} />
                <text x="525" y={mart.y - 2} fill={mart.col} fontSize="10.5" fontWeight="800" fontFamily="Inter,sans-serif">
                  {mart.name}
                </text>
                <text x="525" y={mart.y + 11} fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="Inter,sans-serif">
                  {mart.sub}
                </text>
              </g>
            ))}
          </g>

          {/* Element 4: Scope & Specialization Paradigm Badge */}
          <g className="fsu-4">
            <rect x="250" y="60" width="300" height="32" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="80" fill="rgba(255,255,255,0.85)" fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.1em">
              SUBCONJUNTOS ORIENTADOS POR ÁREA
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            Los <strong>Data Marts</strong> funcionan como un subconjunto de un Data Warehouse, enfocados exclusivamente en un área, departamento o equipo específico (como Finanzas o Marketing). Permiten realizar consultas sumamente rápidas y enfocadas para las necesidades puntuales de un equipo. Su limitación: el alcance reducido no permite una visión global de la empresa.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 03</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Data Mart</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 04: Comparación de Modelos ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#07090c', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Comparación · Ecosistema de Almacenamiento</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs><style>{KEYFRAMES}</style></defs>

          {/* Element 1: Inter-Tier Evolution Pipeline Rail */}
          <line x1="140" y1="185" x2="660" y2="185" stroke="rgba(255,255,255,0.08)" strokeWidth="6" strokeLinecap="round" />
          <line x1="140" y1="185" x2="660" y2="185" stroke="rgba(89,167,251,0.5)" strokeWidth="2" strokeLinecap="round" className="dl-anim" />

          {/* Element 2: 3 Storage Model Archetype Pillars */}
          {[
            { name: 'Data Lake', tag: 'CRUDO · TODO FORMATO', sub: 'Schema-on-read · Científicos', col: C_ORANGE, x: 140 },
            { name: 'Data Warehouse', tag: 'ESTRUCTURADO · EMPRESA', sub: 'Schema-on-write · BI Corporativo', col: C_SAGE, x: 400 },
            { name: 'Data Mart', tag: 'DEPARTAMENTAL · ÁREA', sub: 'Consultas Rápidas · Equipos', col: C_YELLOW, x: 660 },
          ].map((m, i) => (
            <g key={m.name} className={`fsu-${i + 1}`}>
              <rect x={m.x - 85} y={120} width={170} height={130} rx="8" fill="rgba(255,255,255,0.025)" stroke={m.col} strokeWidth="1.5" strokeOpacity="0.6" />
              <circle cx={m.x} cy={145} r={5} fill={m.col} />
              <text x={m.x} y={170} fill={m.col} fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
                {m.name}
              </text>
              <text x={m.x} y={192} fill="#fff" fontSize="8" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.05em">
                {m.tag}
              </text>
              <text x={m.x} y={218} fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="Inter,sans-serif" textAnchor="middle">
                {m.sub}
              </text>
            </g>
          ))}

          {/* Element 3: Directional Flow Arrows between models */}
          <g className="fsu-2">
            <text x="270" y="190" fill="rgba(255,255,255,0.3)" fontSize="16" fontFamily="Inter,sans-serif" textAnchor="middle">
              →
            </text>
            <text x="530" y="190" fill="rgba(255,255,255,0.3)" fontSize="16" fontFamily="Inter,sans-serif" textAnchor="middle">
              →
            </text>
          </g>

          {/* Element 4: Complementarity Strategic Badge */}
          <g className="fsu-4">
            <rect x="250" y="60" width="300" height="32" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="80" fill={C_BLUE} fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.1em">
              MODELO HÍBRIDO COMPLEMENTARIO
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-lower-top">
          <div className="pp-step-body">
            <p>
              Los tres modelos se complementan. En la práctica, las organizaciones suelen combinarlos: un <strong>Data Lake</strong> como repositorio central de datos crudos, un <strong>Data Warehouse</strong> para análisis estructurado de negocio, y <strong>Data Marts</strong> para las necesidades específicas de cada equipo.
            </p>
          </div>
          <Link to="/problema/4" className="pp-next-section-btn">
            <span>Siguiente sección</span>
            <span className="pp-next-section-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 04</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Comparación de Modelos</h3></div>
        </div>
      </div>
    </div>
  </>
)

export default function Problem3() {
  return (
    <ProblemPage
      number="03"
      subject="Almacenamiento"
      title="Tipos de Almacenamiento"
      question="¿Qué modelo de almacenamiento elegir y en qué contexto resulta conveniente cada uno?"
      heroBackground="var(--color-charcoal)"
      heroVideo="/problem3-video.mp4"
      accent={ACCENT}
      theoryItems={theoryItems}
      approach={approach}
      resolution={resolution}
    />
  )
}
