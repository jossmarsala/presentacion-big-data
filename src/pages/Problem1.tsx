import { Link } from 'react-router-dom'
import ProblemPage from '../components/ProblemPage/ProblemPage'

const ACCENT = 'var(--accent-orange)'
const C_ORANGE = '#FF6B4A'
const C_PINK = '#FF2D78'
const C_SAGE = '#A8FF3E'
const C_YELLOW = '#F5E642'
const C_BLUE = '#59a7fb'

const theoryItems = [
  'Volumen',
  'Velocidad',
  'Variedad',
  'Veracidad',
  'Valor',
]

const approach = (
  <>
    <p>
      Big Data hace referencia al conjunto de datos que, por su gran volumen, velocidad de generación, variedad y complejidad, requieren tecnologías y métodos específicos para ser almacenados, procesados y analizados eficientemente. Sus características principales se explican mediante las denominadas <strong>5V</strong>.
    </p>
    <p>
      Cada V representa una dimensión del desafío que plantean los datos masivos. No se trata de propiedades independientes: se relacionan entre sí y su combinación es lo que distingue a Big Data de los sistemas de datos tradicionales.
    </p>
  </>
)

const KEYFRAMES = `
  @keyframes fadeSlideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes growPillar  { from { transform: scaleY(0); } to { transform: scaleY(1); } }
  @keyframes drawLine    { from { stroke-dashoffset: 800; } to { stroke-dashoffset: 0; } }
  @keyframes streamPulse { 0% { transform: translateX(0); opacity: 0; } 25% { opacity: 1; } 75% { opacity: 1; } 100% { transform: translateX(440px); opacity: 0; } }
  @keyframes batchPulse  { 0%, 100% { opacity: 0.25; } 50% { opacity: 0.85; } }
  @keyframes beaconRing  { 0% { r: 6px; opacity: 0.9; } 100% { r: 24px; opacity: 0; } }
  .fsu-1 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.1s; }
  .fsu-2 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.25s; }
  .fsu-3 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.4s; }
  .fsu-4 { opacity:0; animation:fadeSlideUp 0.6s ease forwards 0.55s; }
  .dl-anim { stroke-dasharray: 800; stroke-dashoffset: 800; animation: drawLine 1s ease forwards 0.3s; }
`

const resolution = (
  <>
    {/* ── PASO 01: Volumen ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#080a0f', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Primera V · Volumen</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs>
            <style>{KEYFRAMES}</style>
            <linearGradient id="volBarGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C_ORANGE} stopOpacity="1" />
              <stop offset="100%" stopColor={C_ORANGE} stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="volCurveGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,107,74,0.3)" />
              <stop offset="100%" stopColor={C_ORANGE} />
            </linearGradient>
          </defs>

          {/* Element 1: 4 Exponential Scale Columns (2010 to 2025) */}
          {[
            { year: '2010', zb: '2 ZB', h: 36, x: 170 },
            { year: '2015', zb: '15 ZB', h: 80, x: 280 },
            { year: '2020', zb: '60 ZB', h: 145, x: 390 },
            { year: '2025', zb: '181 ZB', h: 220, x: 500 },
          ].map((bar, i) => {
            const y = 300 - bar.h
            return (
              <g key={bar.year} className={`fsu-${i + 1}`}>
                <rect
                  x={bar.x - 22}
                  y={y}
                  width={44}
                  height={bar.h}
                  rx={4}
                  fill="url(#volBarGrad)"
                  opacity={i === 3 ? 1 : 0.65 + i * 0.1}
                />
                <text x={bar.x} y={y - 12} fill={i === 3 ? C_ORANGE : '#fff'} fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
                  {bar.zb}
                </text>
                <text x={bar.x} y={322} fill="rgba(255,255,255,0.45)" fontSize="11" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
                  {bar.year}
                </text>
              </g>
            )
          })}

          {/* Element 2: Glowing Exponential Trajectory Curve */}
          <path
            d="M 170 264 Q 390 230, 500 80"
            fill="none"
            stroke="url(#volCurveGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            className="dl-anim"
          />

          {/* Element 3: Scale Multiplier Badge */}
          <g className="fsu-4">
            <rect x="580" y="70" width="150" height="46" rx="8" fill="rgba(255,107,74,0.08)" stroke={C_ORANGE} strokeWidth="1" strokeOpacity="0.4" />
            <text x="655" y="90" fill={C_ORANGE} fontSize="14" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              ×90 ESCALA
            </text>
            <text x="655" y="105" fill="rgba(255,255,255,0.45)" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.08em">
              CRECIMIENTO GLOBAL
            </text>
          </g>

          {/* Element 4: Minimalist Baseline Horizon */}
          <line x1="120" y1="300" x2="680" y2="300" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            El <strong>Volumen</strong> hace referencia a la enorme cantidad de datos que pueden generarse y almacenarse. Las fuentes incluyen sitios web, aplicaciones, redes sociales, sistemas empresariales, dispositivos y sensores. La escala es tal que los métodos tradicionales resultan insuficientes para procesarlos.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 01</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Volumen</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 02: Velocidad ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#0a0810', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Segunda V · Velocidad</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs>
            <style>{KEYFRAMES}</style>
            <linearGradient id="streamGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={C_PINK} stopOpacity="0.2" />
              <stop offset="100%" stopColor={C_PINK} stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Element 1: High-Speed Real-Time Stream Beam (< 5ms) */}
          <g className="fsu-1">
            <text x="120" y="115" fill="rgba(255,255,255,0.5)" fontSize="10" fontWeight="800" fontFamily="Inter,sans-serif" letterSpacing="0.08em">
              TIEMPO REAL (STREAMING)
            </text>
            <text x="640" y="115" fill={C_PINK} fontSize="13" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="end">
              &lt; 5 ms
            </text>
            <line x1="120" y1="135" x2="640" y2="135" stroke="rgba(255,255,255,0.1)" strokeWidth="4" strokeLinecap="round" />
            <line x1="120" y1="135" x2="640" y2="135" stroke="url(#streamGrad)" strokeWidth="2" strokeLinecap="round" />
            
            {/* Animated Laser Light Pulses */}
            {[0, 140, 280].map((_, i) => (
              <circle
                key={i}
                cx={150}
                cy={135}
                r={5}
                fill={C_PINK}
                style={{
                  animation: `streamPulse 1.4s cubic-bezier(0.2, 0.8, 0.2, 1) infinite ${i * 0.4}s`,
                  filter: `drop-shadow(0 0 6px ${C_PINK})`,
                }}
              />
            ))}
          </g>

          {/* Element 2: Traditional Batch Stream Comparison (~ 4h) */}
          <g className="fsu-2">
            <text x="120" y="215" fill="rgba(255,255,255,0.5)" fontSize="10" fontWeight="800" fontFamily="Inter,sans-serif" letterSpacing="0.08em">
              PROCESAMIENTO POR LOTES (BATCH)
            </text>
            <text x="640" y="215" fill="rgba(255,255,255,0.7)" fontSize="13" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="end">
              ~ Horas / Días
            </text>
            <line x1="120" y1="235" x2="640" y2="235" stroke="rgba(255,255,255,0.08)" strokeWidth="4" strokeLinecap="round" strokeDasharray="14,14" />
            
            {/* Pulsing Batch Blocks */}
            {[200, 360, 520].map((bx, i) => (
              <rect
                key={bx}
                x={bx}
                y={227}
                width={36}
                height={16}
                rx={3}
                fill="rgba(255, 45, 120, 0.4)"
                stroke={C_PINK}
                strokeWidth="1"
                style={{ animation: `batchPulse 2.5s ease-in-out infinite ${i * 0.5}s` }}
              />
            ))}
          </g>

          {/* Element 3: Latency Reduction Divergence Indicator */}
          <g className="fsu-3">
            <line x1="380" y1="150" x2="380" y2="215" stroke={C_PINK} strokeWidth="1" strokeDasharray="3,3" strokeOpacity="0.4" />
            <rect x="330" y="174" width="100" height="22" rx="4" fill="#0a0810" stroke={C_PINK} strokeWidth="1" strokeOpacity="0.5" />
            <text x="380" y="189" fill={C_PINK} fontSize="9" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.06em">
              1,000,000× MÁS RÁPIDO
            </text>
          </g>

          {/* Element 4: Real-time Throughput Beacon */}
          <g className="fsu-4">
            <circle cx="640" cy="135" r="8" fill={C_PINK} opacity="0.9" />
            <circle cx="640" cy="135" r="16" fill="none" stroke={C_PINK} strokeWidth="1.5" opacity="0.4" style={{ animation: 'beaconRing 1.8s ease-out infinite' }} />
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            La <strong>Velocidad</strong> representa tanto la rapidez con la que se producen los datos como la necesidad de procesarlos en determinados casos. En escenarios de tiempo real — como transacciones financieras o monitoreo de sensores IoT — el procesamiento debe ocurrir en milisegundos.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 02</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Velocidad</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 03: Variedad ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#080d0a', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Tercera V · Variedad</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs><style>{KEYFRAMES}</style></defs>

          {/* Element 1: Structured Icon Grid (10%) */}
          <g className="fsu-1">
            <rect x="110" y="90" width="160" height="125" rx="8" fill="rgba(255,255,255,0.02)" stroke="#FF6B4A" strokeWidth="1" strokeOpacity="0.4" />
            {/* 3x3 Table Grid */}
            {[0, 1, 2].map((r) => (
              <g key={r}>
                <rect x="130" y={115 + r * 20} width="120" height="15" rx="2" fill={r === 0 ? 'rgba(255,107,74,0.3)' : 'rgba(255,255,255,0.05)'} />
              </g>
            ))}
            <text x="190" y="195" fill="#FF6B4A" fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              Estructurado · 10%
            </text>
            <text x="190" y="208" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Tablas SQL · Esquema fijo
            </text>
          </g>

          {/* Element 2: Semi-Structured Tree Nodes (20%) */}
          <g className="fsu-2">
            <rect x="320" y="90" width="160" height="125" rx="8" fill="rgba(255,255,255,0.02)" stroke="#F5E642" strokeWidth="1" strokeOpacity="0.4" />
            {/* Node Branches */}
            <circle cx="365" cy="130" r="5" fill="#F5E642" />
            <line x1="370" y1="130" x2="400" y2="118" stroke="#F5E642" strokeWidth="1.5" strokeOpacity="0.6" />
            <line x1="370" y1="130" x2="400" y2="142" stroke="#F5E642" strokeWidth="1.5" strokeOpacity="0.6" />
            <circle cx="405" cy="118" r="4" fill="#F5E642" opacity="0.8" />
            <circle cx="405" cy="142" r="4" fill="#F5E642" opacity="0.8" />
            <circle cx="435" cy="118" r="3" fill="#F5E642" opacity="0.5" />
            <text x="400" y="195" fill="#F5E642" fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              Semiestructurado · 20%
            </text>
            <text x="400" y="208" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              JSON · XML · Logs
            </text>
          </g>

          {/* Element 3: Unstructured Continuous Waves (70%) */}
          <g className="fsu-3">
            <rect x="530" y="90" width="160" height="125" rx="8" fill="rgba(255,255,255,0.02)" stroke={C_SAGE} strokeWidth="1" strokeOpacity="0.4" />
            {/* Sine Wave */}
            <path
              d="M 550 130 Q 570 110, 590 130 T 630 130 T 670 130"
              fill="none"
              stroke={C_SAGE}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <text x="610" y="195" fill={C_SAGE} fontSize="12" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
              No Estructurado · 70%
            </text>
            <text x="610" y="208" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="Inter,sans-serif" textAnchor="middle">
              Video · Audio · Imágenes
            </text>
          </g>

          {/* Element 4: Minimalist Proportional Spectrum Bar */}
          <g className="fsu-4">
            <rect x="110" y="270" width="58" height="12" rx="4" fill="#FF6B4A" />
            <rect x="174" y="270" width="116" height="12" rx="4" fill="#F5E642" />
            <rect x="296" y="270" width="394" height="12" rx="4" fill={C_SAGE} />
            <text x="110" y="302" fill="rgba(255,255,255,0.35)" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif">
              DISTRIBUCIÓN DEL TOTAL DE DATOS EN LA EMPRESA MODERNA
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            La <strong>Variedad</strong> se relaciona con la existencia de diferentes tipos y formatos de información. Los datos pueden ser <em>estructurados</em> (tablas con esquema fijo), <em>semiestructurados</em> (JSON, XML) o <em>no estructurados</em> (audio, video, texto libre). Esta diversidad es uno de los principales desafíos técnicos del ecosistema Big Data.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 03</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Variedad</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 04: Veracidad ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#0a0a08', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Cuarta V · Veracidad</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs><style>{KEYFRAMES}</style></defs>

          {/* Element 1: Raw Jitter Noise Waveform (Dirty unverified stream) */}
          <g className="fsu-1">
            <text x="120" y="125" fill="rgba(255,255,255,0.4)" fontSize="10" fontWeight="800" fontFamily="Inter,sans-serif" letterSpacing="0.08em">
              DATOS CRUDOS (RUIDO E INCONSISTENCIA)
            </text>
            <path
              d="M 120 180 L 160 155 L 200 205 L 240 160 L 280 200 L 320 150 L 360 180"
              fill="none"
              stroke="#FF2D78"
              strokeWidth="2.5"
              strokeLinejoin="round"
              opacity="0.8"
            />
          </g>

          {/* Element 2: Filtering Horizon Barrier */}
          <g className="fsu-2">
            <line x1="400" y1="90" x2="400" y2="270" stroke={C_YELLOW} strokeWidth="1.5" strokeDasharray="5,5" strokeOpacity="0.7" />
            <rect x="350" y="280" width="100" height="22" rx="4" fill="#0a0a08" stroke={C_YELLOW} strokeWidth="1" strokeOpacity="0.5" />
            <text x="400" y="295" fill={C_YELLOW} fontSize="8.5" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle" letterSpacing="0.06em">
              FILTRADO & LIMPIEZA
            </text>
          </g>

          {/* Element 3: High-Fidelity Laser Signal (Verified output) */}
          <g className="fsu-3">
            <text x="680" y="125" fill={C_YELLOW} fontSize="10" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="end" letterSpacing="0.08em">
              SEÑAL VERIFICADA (CONFIANZA)
            </text>
            <line x1="400" y1="180" x2="680" y2="180" stroke={C_YELLOW} strokeWidth="3" strokeLinecap="round" />
            <circle cx="680" cy="180" r="5" fill={C_YELLOW} style={{ filter: `drop-shadow(0 0 6px ${C_YELLOW})` }} />
          </g>

          {/* Element 4: Minimalist Precision Gauge Arc */}
          <g className="fsu-4">
            <circle cx="560" cy="245" r="22" fill="rgba(245,230,66,0.06)" stroke={C_YELLOW} strokeWidth="2" strokeOpacity="0.4" />
            <text x="560" y="249" fill={C_YELLOW} fontSize="11" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="middle">
              99.8%
            </text>
            <text x="560" y="280" fill="rgba(255,255,255,0.4)" fontSize="8.5" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="middle">
              Precisión Garantizada
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-body">
          <p>
            La <strong>Veracidad</strong> refiere a la calidad, confiabilidad y precisión de los datos. Para que los análisis sean confiables, es fundamental que los datos utilizados sean adecuados y tratados de manera responsable. Sin veracidad, el volumen y la velocidad se vuelven irrelevantes: datos incorrectos generan conclusiones incorrectas.
          </p>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 04</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Veracidad</h3></div>
        </div>
      </div>
    </div>

    {/* ── PASO 05: Valor ── */}
    <div className="pp-step">
      <div className="pp-step-anim-rect" style={{ background: '#080a0d', position: 'relative', overflow: 'hidden' }}>
        <p className="pp-step-category">Quinta V · Valor</p>
        <svg viewBox="0 0 800 380" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMid meet">
          <defs><style>{KEYFRAMES}</style></defs>

          {/* Element 1: 4 Ascending Value Stepped Pedestals */}
          {[
            { label: '01 Datos Crudos', y: 260, w: 120, col: 'rgba(255,255,255,0.2)' },
            { label: '02 Información', y: 210, w: 120, col: 'rgba(255,255,255,0.4)' },
            { label: '03 Modelos & IA', y: 160, w: 120, col: 'rgba(89,167,251,0.6)' },
            { label: '04 Decisión', y: 110, w: 140, col: C_BLUE },
          ].map((stg, i) => {
            const x = 120 + i * 140
            return (
              <g key={stg.label} className={`fsu-${i + 1}`}>
                <rect x={x} y={stg.y} width={stg.w} height={32} rx={6} fill="rgba(255,255,255,0.03)" stroke={stg.col} strokeWidth="1.5" />
                <text x={x + stg.w / 2} y={stg.y + 20} fill={stg.col} fontSize="10" fontWeight="800" fontFamily="Inter,sans-serif" textAnchor="middle">
                  {stg.label}
                </text>
              </g>
            )
          })}

          {/* Element 2: Exponential ROI Curve Arc */}
          <path
            d="M 180 260 Q 400 240, 610 110"
            fill="none"
            stroke={C_BLUE}
            strokeWidth="3"
            strokeLinecap="round"
            className="dl-anim"
          />

          {/* Element 3: Apex Impact Beacon Point */}
          <g className="fsu-4">
            <circle cx="610" cy="110" r="7" fill={C_BLUE} style={{ filter: `drop-shadow(0 0 8px ${C_BLUE})` }} />
            <circle cx="610" cy="110" r="18" fill="none" stroke={C_BLUE} strokeWidth="1.5" opacity="0.5" style={{ animation: 'beaconRing 2s ease-out infinite' }} />
          </g>

          {/* Element 4: Value Multiplier Swiss Metric Badge */}
          <g className="fsu-4">
            <text x="680" y="80" fill={C_BLUE} fontSize="22" fontWeight="900" fontFamily="Inter,sans-serif" textAnchor="end">
              1,000,000×
            </text>
            <text x="680" y="98" fill="rgba(255,255,255,0.4)" fontSize="9" fontWeight="700" fontFamily="Inter,sans-serif" textAnchor="end" letterSpacing="0.06em">
              RETORNO DE INVERSIÓN (ROI)
            </text>
          </g>
        </svg>
      </div>
      <div className="pp-step-lower">
        <div className="pp-step-lower-top">
          <div className="pp-step-body">
            <p>
              El <strong>Valor</strong> representa la utilidad que puede obtenerse de los datos una vez procesados y analizados. Una empresa puede analizar compras, búsquedas e interacciones para identificar tendencias, personalizar ofertas o estimar comportamientos futuros mediante análisis predictivo. El valor es el objetivo final que justifica toda la infraestructura Big Data.
            </p>
          </div>
          <Link to="/problema/2" className="pp-next-section-btn">
            <span>Siguiente sección</span>
            <span className="pp-next-section-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="pp-step-title-row">
          <div className="pp-step-num-col"><span className="pp-step-num-circle">Paso 05</span></div>
          <div className="pp-step-content"><h3 className="pp-step-heading">Valor</h3></div>
        </div>
      </div>
    </div>
  </>
)

export default function Problem1() {
  return (
    <ProblemPage
      number="01"
      subject="Fundamentos"
      title="Las 5V del Big Data"
      question="¿Qué características definen a Big Data y por qué los métodos tradicionales resultan insuficientes?"
      heroBackground="var(--color-charcoal)"
      heroVideo="/problem1-video.mp4"
      accent={ACCENT}
      theoryItems={theoryItems}
      approach={approach}
      resolution={resolution}
    />
  )
}
