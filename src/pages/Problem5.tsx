import { Link } from 'react-router-dom'
import ProblemPage from '../components/ProblemPage/ProblemPage'

const ACCENT = 'var(--accent-pink)'
const C_PINK   = '#e77290'
const C_ORANGE = '#FF6B4A'
const C_YELLOW = '#F5E642'
const C_SAGE   = '#A8FF3E'
const C_BLUE   = '#59a7fb'

const theoryItems = [
  'Caso Práctico',
  'Arquitectura Híbrida',
  'Data Lake · HDFS / S3',
  'Data Warehouse',
  'Data Mart',
  'Apache Kafka · Spark',
]

const approach = (
  <>
    <p>
      <strong>Itu-Track Global</strong> administra miles de camiones de larga distancia y genera enormes volúmenes de datos heterogéneos: coordenadas GPS, sensores de motor (temperatura, vibración, consumo), registros ERP y reportes no estructurados de incidencias.
    </p>
    <p>
      El sistema relacional heredado no puede manejar ni la velocidad ni la variedad de esas fuentes. La solución requiere una <strong>arquitectura híbrida</strong> que combine un Data Lake como núcleo, un Data Warehouse analítico y un Data Mart departamental, conectados por una cadena de tecnologías especializadas.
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
    {/* ── PASO 01: Fuentes de datos y problemática ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#090a10', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Caso Práctico · Problemática de Itu-Track Global</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs>
            <style>{KEYFRAMES}</style>
            <linearGradient id="p5s1Conveyor" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={C_PINK} stopOpacity="0.8" />
              <stop offset="100%" stopColor={C_ORANGE} stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Element 1: Fuentes Dispersas Heterogéneas */}
          <g className="fsu-1">
            <rect x="75" y="105" width="220" height="180" rx="12" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <text x="185" y="132" fill="rgba(255,255,255,0.5)" fontSize="9" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.08em">
              4 FUENTES DISPERSAS
            </text>
            {[
              { label: 'GPS Tiempo Real (50 Hz)', col: C_PINK, y: 160 },
              { label: 'Sensores de Motor y Telemetría', col: C_ORANGE, y: 195 },
              { label: 'Base Relacional ERP', col: C_BLUE, y: 230 },
              { label: 'Reportes e Imágenes No Estruct.', col: C_SAGE, y: 265 },
            ].map((src) => (
              <g key={src.label}>
                <circle cx="95" cy={src.y - 4} r={3.5} fill={src.col} />
                <text x="108" y={src.y} fill="#fff" fontSize="9" fontWeight="600" fontFamily="Inter,sans-serif">
                  {src.label}
                </text>
              </g>
            ))}
          </g>

          {/* Element 2: Vector de Transmisión de Alto Volumen */}
          <g className="fsu-2">
            <line x1="295" y1="195" x2="475" y2="195" stroke="rgba(255,255,255,0.08)" strokeWidth="4" strokeLinecap="round" />
            <line x1="295" y1="195" x2="475" y2="195" stroke="url(#p5s1Conveyor)" strokeWidth="2" strokeLinecap="round" className="dl-anim" />
            <circle cx="385" cy="195" r="5" fill={C_PINK} style={{ filter: `drop-shadow(0 0 6px ${C_PINK})` }} />
            <text x="385" y="178" fill="rgba(255,255,255,0.5)" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.08em">
              &gt; 50.000 EVT/SEG
            </text>
          </g>

          {/* Element 3: Cuello de Botella del Sistema Heredado */}
          <g className="fsu-3">
            <rect x="475" y="105" width="250" height="180" rx="12" fill="rgba(231,114,144,0.03)" stroke={C_PINK} strokeWidth="1.5" strokeDasharray="4,4" />
            <text x="600" y="132" fill={C_PINK} fontSize="11" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              SISTEMA ERP HEREDADO
            </text>
            <text x="600" y="148" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="Inter,sans-serif" textAnchor="middle">
              Base Relacional Tradicional
            </text>
            <line x1="510" y1="162" x2="690" y2="162" stroke="rgba(231,114,144,0.2)" />
            {[
              '• Saturación ante ráfagas GPS',
              '• Incompatible con fotos y texto',
              '• Latencia crítica > 48 horas',
            ].map((err, i) => (
              <text key={err} x="515" y={185 + i * 22} fill="rgba(255,255,255,0.7)" fontSize="8.5" fontFamily="Inter,sans-serif">
                {err}
              </text>
            ))}
            <rect x="525" y="248" width="150" height="22" rx="4" fill="rgba(231,114,144,0.15)" stroke={C_PINK} strokeWidth="1" />
            <text x="600" y="263" fill={C_PINK} fontSize="8.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              COLAPSO OPERATIVO
            </text>
          </g>

          {/* Element 4: Diagnóstico de Arquitectura */}
          <g className="fsu-4">
            <rect x="230" y="44" width="340" height="34" rx="7" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="65" fill="rgba(255,255,255,0.85)" fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.08em">
              DIAGNÓSTICO · QUIEBRE DE ESCALABILIDAD
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            Itu-Track Global genera datos de <strong>cuatro fuentes heterogéneas</strong>: coordenadas GPS en tiempo real, sensores de motor (temperatura, vibración, combustible), registros estructurados del ERP y reportes no estructurados (imágenes y textos de incidencias). El sistema relacional tradicional no puede manejar esta velocidad ni variedad, haciendo necesario un rediseño de la arquitectura de datos.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 01</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">La Problemática</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 02: Arquitectura Híbrida ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#080a0e', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Arquitectura · Modelo Híbrido de Tres Capas</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs>
            <style>{KEYFRAMES}</style>
            <linearGradient id="p5s2Grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={C_ORANGE} />
              <stop offset="50%" stopColor={C_BLUE} />
              <stop offset="100%" stopColor={C_YELLOW} />
            </linearGradient>
          </defs>

          {/* Element 1: Tier 1 - Data Lake Core */}
          <g className="fsu-1">
            <rect x="75" y="105" width="195" height="180" rx="12" fill="rgba(255,107,74,0.03)" stroke={C_ORANGE} strokeWidth="1.5" />
            <text x="172" y="135" fill={C_ORANGE} fontSize="13" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              DATA LAKE
            </text>
            <text x="172" y="152" fill="rgba(255,255,255,0.45)" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              HDFS / Amazon S3
            </text>
            <rect x="105" y="165" width="135" height="20" rx="4" fill="rgba(255,107,74,0.12)" />
            <text x="172" y="179" fill={C_ORANGE} fontSize="8" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              SCHEMA-ON-READ
            </text>
            <text x="172" y="215" fill="rgba(255,255,255,0.6)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Datos crudos sin alterar
            </text>
            <text x="172" y="235" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="Inter,sans-serif" textAnchor="middle">
              GPS, fotos y telemetría
            </text>
          </g>

          {/* Element 2: Tier 2 - Data Warehouse Hub */}
          <g className="fsu-2">
            <rect x="302" y="105" width="195" height="180" rx="12" fill="rgba(89,167,251,0.03)" stroke={C_BLUE} strokeWidth="1.5" />
            <text x="400" y="135" fill={C_BLUE} fontSize="13" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              DATA WAREHOUSE
            </text>
            <text x="400" y="152" fill="rgba(255,255,255,0.45)" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Google BigQuery / Redshift
            </text>
            <rect x="332" y="165" width="135" height="20" rx="4" fill="rgba(89,167,251,0.12)" />
            <text x="400" y="179" fill={C_BLUE} fontSize="8" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              SCHEMA-ON-WRITE
            </text>
            <text x="400" y="215" fill="rgba(255,255,255,0.6)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Datos limpios y estructurados
            </text>
            <text x="400" y="235" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Consultas analíticas rápidas
            </text>
          </g>

          {/* Element 3: Tier 3 - Data Mart Especializado */}
          <g className="fsu-3">
            <rect x="530" y="105" width="195" height="180" rx="12" fill="rgba(245,230,66,0.03)" stroke={C_YELLOW} strokeWidth="1.5" />
            <text x="627" y="135" fill={C_YELLOW} fontSize="13" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              DATA MART
            </text>
            <text x="627" y="152" fill="rgba(255,255,255,0.45)" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Equipo de Mantenimiento
            </text>
            <rect x="560" y="165" width="135" height="20" rx="4" fill="rgba(245,230,66,0.12)" />
            <text x="627" y="179" fill={C_YELLOW} fontSize="8" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              DEPARTAMENTAL
            </text>
            <text x="627" y="215" fill="rgba(255,255,255,0.6)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Historial de averías
            </text>
            <text x="627" y="235" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Vida útil de repuestos
            </text>
          </g>

          {/* Element 4: Canal de Flujo Unificado */}
          <g className="fsu-4">
            <line x1="172" y1="316" x2="627" y2="316" stroke="rgba(255,255,255,0.08)" strokeWidth="4" strokeLinecap="round" />
            <line x1="172" y1="316" x2="627" y2="316" stroke="url(#p5s2Grad)" strokeWidth="2" strokeLinecap="round" className="dl-anim" />
            <text x="286" y="306" fill="rgba(255,255,255,0.35)" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              ETL & Curado →
            </text>
            <text x="515" y="306" fill="rgba(255,255,255,0.35)" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Subconjunto →
            </text>
            <rect x="250" y="44" width="300" height="32" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="64" fill="rgba(255,255,255,0.85)" fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.08em">
              ARQUITECTURA HÍBRIDA COMPLEMENTARIA
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            La solución adopta una <strong>arquitectura híbrida de tres capas</strong>: el <strong>Data Lake</strong> (HDFS / Amazon S3) como núcleo con schema-on-read para datos crudos y mixtos; el <strong>Data Warehouse</strong> (Redshift / BigQuery) para datos ya procesados y consultas analíticas rápidas de los gerentes; y un <strong>Data Mart</strong> departamental para el Equipo de Mantenimiento Mecánico, enfocado en historiales de fallas y vida útil de repuestos.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 02</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Arquitectura Híbrida</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 03: Capas de Maduración ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#080c09', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Organización · Tres Capas de Maduración del Dato</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs>
            <style>{KEYFRAMES}</style>
            <linearGradient id="p5s3Grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={C_ORANGE} />
              <stop offset="50%" stopColor={C_SAGE} />
              <stop offset="100%" stopColor={C_BLUE} />
            </linearGradient>
          </defs>

          {/* Element 1: 01 · Capa Cruda (Bronze) */}
          <g className="fsu-1">
            <rect x="75" y="110" width="195" height="175" rx="12" fill="rgba(255,107,74,0.03)" stroke={C_ORANGE} strokeWidth="1.5" />
            <text x="172" y="140" fill={C_ORANGE} fontSize="12" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              01 · CAPA CRUDA
            </text>
            <text x="172" y="157" fill="rgba(255,255,255,0.45)" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Bronze · Formato Original
            </text>
            <line x1="105" y1="172" x2="240" y2="172" stroke="rgba(255,107,74,0.2)" />
            <text x="172" y="200" fill="rgba(255,255,255,0.7)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              • Telemetría GPS en crudo
            </text>
            <text x="172" y="222" fill="rgba(255,255,255,0.7)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              • Sensores de motor (IoT)
            </text>
            <text x="172" y="244" fill="rgba(255,255,255,0.7)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              • Registros ERP sin alterar
            </text>
          </g>

          {/* Element 2: 02 · Capa de Procesamiento (Silver) */}
          <g className="fsu-2">
            <rect x="302" y="110" width="195" height="175" rx="12" fill="rgba(168,255,62,0.03)" stroke={C_SAGE} strokeWidth="1.5" />
            <text x="400" y="140" fill={C_SAGE} fontSize="12" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              02 · PROCESAMIENTO
            </text>
            <text x="400" y="157" fill="rgba(255,255,255,0.45)" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Silver · Apache Spark
            </text>
            <line x1="332" y1="172" x2="467" y2="172" stroke="rgba(168,255,62,0.2)" />
            <text x="400" y="200" fill="rgba(255,255,255,0.7)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              • Limpieza y validación
            </text>
            <text x="400" y="222" fill="rgba(255,255,255,0.7)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              • Enriquecimiento y ETL
            </text>
            <text x="400" y="244" fill="rgba(255,255,255,0.7)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              • Modelos Machine Learning
            </text>
          </g>

          {/* Element 3: 03 · Capa Analítica y Servida (Gold) */}
          <g className="fsu-3">
            <rect x="530" y="110" width="195" height="175" rx="12" fill="rgba(89,167,251,0.03)" stroke={C_BLUE} strokeWidth="1.5" />
            <text x="627" y="140" fill={C_BLUE} fontSize="12" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              03 · CAPA ANALÍTICA
            </text>
            <text x="627" y="157" fill="rgba(255,255,255,0.45)" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Gold · Lista para Negocio
            </text>
            <line x1="560" y1="172" x2="695" y2="172" stroke="rgba(89,167,251,0.2)" />
            <text x="627" y="200" fill="rgba(255,255,255,0.7)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              • Rutas óptimas en vivo
            </text>
            <text x="627" y="222" fill="rgba(255,255,255,0.7)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              • Predicción de fallas motor
            </text>
            <text x="627" y="244" fill="rgba(255,255,255,0.7)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              • Tableros gerenciales DW
            </text>
          </g>

          {/* Element 4: Riel Progresivo de Maduración */}
          <g className="fsu-4">
            <line x1="172" y1="316" x2="627" y2="316" stroke="rgba(255,255,255,0.08)" strokeWidth="4" strokeLinecap="round" />
            <line x1="172" y1="316" x2="627" y2="316" stroke="url(#p5s3Grad)" strokeWidth="2" strokeLinecap="round" className="dl-anim" />
            <text x="286" y="306" fill="rgba(255,255,255,0.35)" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Transformar →
            </text>
            <text x="515" y="306" fill="rgba(255,255,255,0.35)" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Servir →
            </text>
            <rect x="230" y="44" width="340" height="32" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="64" fill="rgba(255,255,255,0.85)" fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.08em">
              CICLO DE MADURACIÓN: BRONCE → PLATA → ORO
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            Los datos se organizan en <strong>tres capas de maduración</strong>: la <em>Capa Cruda</em> almacena el dato original sin transformar (GPS, sensores, imágenes, ERP); la <em>Capa de Procesamiento</em> aplica Apache Spark para limpieza, ETL y entrenamiento de modelos de Machine Learning; y la <em>Capa Analítica / Servida</em> provee datos listos para los tres objetivos: optimizar rutas en tiempo real, predecir averías y generar reportes gerenciales centralizados.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 03</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Capas de Maduración</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 04: Tecnologías por etapa ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#090a0e', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Tecnologías · Stack Completo por Etapa del Pipeline</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs>
            <style>{KEYFRAMES}</style>
            <linearGradient id="p5s4PipeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={C_ORANGE} />
              <stop offset="25%" stopColor={C_YELLOW} />
              <stop offset="50%" stopColor={C_SAGE} />
              <stop offset="75%" stopColor={C_BLUE} />
              <stop offset="100%" stopColor={C_PINK} />
            </linearGradient>
          </defs>

          {/* Element 1: Riel Continuo del Pipeline */}
          <line x1="90" y1="190" x2="710" y2="190" stroke="rgba(255,255,255,0.08)" strokeWidth="6" strokeLinecap="round" />
          <line x1="90" y1="190" x2="710" y2="190" stroke="url(#p5s4PipeGrad)" strokeWidth="2.5" strokeLinecap="round" className="dl-anim" />

          {/* Element 2: 5 Nodos Tecnológicos Clave */}
          {[
            { stage: 'Ingesta', tech: 'Apache Kafka', sub: 'Streaming GPS', col: C_ORANGE, x: 90 },
            { stage: 'Almacén', tech: 'HDFS / S3', sub: 'Data Lake crudo', col: C_YELLOW, x: 245 },
            { stage: 'Motor', tech: 'Apache Spark', sub: 'ETL + Modelos ML', col: C_SAGE, x: 400 },
            { stage: 'Servido', tech: 'MongoDB · DW', sub: 'Rutas y Fallas', col: C_BLUE, x: 555 },
            { stage: 'Visual', tech: 'Power BI', sub: 'Mapas y Alertas', col: C_PINK, x: 710 },
          ].map((item, i) => (
            <g key={item.stage} className={`fsu-${Math.min(i + 1, 4)}`}>
              <circle cx={item.x} cy={190} r={16} fill="#090a0e" stroke={item.col} strokeWidth="1.5" strokeOpacity="0.6" />
              <circle cx={item.x} cy={190} r={6} fill={item.col} style={{ filter: `drop-shadow(0 0 6px ${item.col})` }} />
              <text x={item.x} y={152} fill={item.col} fontSize="10.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
                {item.tech}
              </text>
              <text x={item.x} y={166} fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="Inter,sans-serif" textAnchor="middle">
                {item.sub}
              </text>
              <text x={item.x} y={226} fill="rgba(255,255,255,0.5)" fontSize="9.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
                {item.stage}
              </text>
            </g>
          ))}

          {/* Element 3: Flechas Direccionales Intermedias */}
          {[167, 322, 477, 632].map((cx, i) => (
            <text key={cx} x={cx} y={194} fill="rgba(255,255,255,0.25)" fontSize="12" fontFamily="Inter,sans-serif" textAnchor="middle" className={`fsu-${i + 1}`}>
              →
            </text>
          ))}

          {/* Element 4: Insignia de Pipeline End-to-End */}
          <g className="fsu-4">
            <rect x="230" y="55" width="340" height="32" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <text x="400" y="75" fill="rgba(255,255,255,0.85)" fontSize="9.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.1em">
              STACK END-TO-END · TELEMETRÍA EN TIEMPO REAL
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-lower-top">
          <div className="pp-step-body">
            <p>
              El stack tecnológico cubre cada etapa: <strong>Apache Kafka</strong> para ingesta en streaming de GPS y sensores IoT; <strong>Hadoop HDFS / Amazon S3</strong> como Data Lake; <strong>Apache Spark</strong> para procesamiento distribuido y modelos de ML para predecir averías; <strong>MongoDB</strong> para servir el estado de entregas y <strong>BigQuery / Redshift</strong> como Data Warehouse; y <strong>Power BI / Tableau</strong> con mapas térmicos de rutas y alertas de mantenimiento.
            </p>
          </div>
          <Link to="/problema/6" className="pp-next-section-btn">
            <span>Siguiente sección</span>
            <span className="pp-next-section-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 04</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Tecnologías del Stack</h3></div>
        </div>
      </div>
    </div>
  </>
)

export default function Problem5() {
  return (
    <ProblemPage
      number="05"
      subject="Caso Práctico"
      title="Itu-Track Global"
      question="¿Cómo diseñar una arquitectura de Big Data para optimizar rutas y predecir averías en una flota de miles de camiones?"
      heroBackground="var(--color-charcoal)"
      heroVideo="/problem4-video.mp4"
      accent={ACCENT}
      theoryItems={theoryItems}
      approach={approach}
      resolution={resolution}
    />
  )
}
