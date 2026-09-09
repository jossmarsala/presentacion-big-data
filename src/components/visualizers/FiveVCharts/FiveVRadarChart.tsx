import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './FiveVCharts.css'

export interface DomainProfile {
  id: string
  name: string
  icon: string
  description: string
  scores: {
    Volumen: number
    Velocidad: number
    Variedad: number
    Veracidad: number
    Valor: number
  }
  color: string
}

export const DOMAIN_PROFILES: DomainProfile[] = [
  {
    id: 'social',
    name: 'Redes Sociales (TikTok / X)',
    icon: '📱',
    description: 'Generación masiva continua de video y texto. Alta velocidad y variedad, pero veracidad variable.',
    scores: { Volumen: 88, Velocidad: 95, Variedad: 90, Veracidad: 45, Valor: 75 },
    color: '#FF2D78',
  },
  {
    id: 'hft',
    name: 'Finanzas HFT (Wall St.)',
    icon: '⚡',
    description: 'Milisegundos de latencia crítica. Requisito máximo de veracidad y velocidad en transacciones.',
    scores: { Volumen: 65, Velocidad: 98, Variedad: 35, Veracidad: 98, Valor: 95 },
    color: '#F5E642',
  },
  {
    id: 'iot',
    name: 'IoT & Ciudades Inteligentes',
    icon: '📡',
    description: 'Millones de sensores transmitiendo telemetría en tiempo real. Alto volumen y velocidad constante.',
    scores: { Volumen: 92, Velocidad: 90, Variedad: 60, Veracidad: 78, Valor: 82 },
    color: '#A8FF3E',
  },
  {
    id: 'health',
    name: 'Genómica y Salud',
    icon: '🧬',
    description: 'Secuenciación de ADN y archivos médicos. Volumen gigantesco y veracidad indispensable.',
    scores: { Volumen: 96, Velocidad: 40, Variedad: 75, Veracidad: 96, Valor: 98 },
    color: '#59A7FB',
  },
  {
    id: 'retail',
    name: 'E-Commerce & Retail',
    icon: '🛒',
    description: 'Clicks, búsquedas y carritos de compras. Perfil equilibrado con foco directo en monetización.',
    scores: { Volumen: 78, Velocidad: 70, Variedad: 80, Veracidad: 85, Valor: 90 },
    color: '#FF6B4A',
  },
]

const V_AXES = [
  { key: 'Volumen', label: 'VOLUMEN', color: '#FF6B4A', angle: -90 },
  { key: 'Velocidad', label: 'VELOCIDAD', color: '#FF2D78', angle: -18 },
  { key: 'Variedad', label: 'VARIEDAD', color: '#A8FF3E', angle: 54 },
  { key: 'Veracidad', label: 'VERACIDAD', color: '#F5E642', angle: 126 },
  { key: 'Valor', label: 'VALOR', color: '#59A7FB', angle: 198 },
] as const

export const FiveVRadarChart: React.FC<{
  onSelectV?: (vName: string) => void
}> = ({ onSelectV }) => {
  const [selectedDomain, setSelectedDomain] = useState<DomainProfile>(DOMAIN_PROFILES[0])
  const [hoveredV, setHoveredV] = useState<string | null>(null)

  const size = 420
  const cx = size / 2
  const cy = size / 2
  const maxR = 145

  // Helper to convert polar coordinates to Cartesian
  const getCoords = (angleDeg: number, r: number) => {
    const rad = (angleDeg * Math.PI) / 180
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    }
  }

  // Calculate polygon points string for a set of scores
  const getPolygonPath = (scores: DomainProfile['scores']) => {
    return V_AXES.map((axis) => {
      const score = scores[axis.key]
      const r = (score / 100) * maxR
      const { x, y } = getCoords(axis.angle, r)
      return `${x},${y}`
    }).join(' ')
  }

  const currentPath = getPolygonPath(selectedDomain.scores)

  return (
    <div className="fivev-container">
      <div className="fivev-header">
        <div className="fivev-title-group">
          <span className="fivev-tag" style={{ color: selectedDomain.color, borderColor: selectedDomain.color }}>
            {selectedDomain.icon} Perfil 5V
          </span>
          <h3 className="fivev-title">Radar Comparativo de Entornos Big Data</h3>
        </div>

        {/* Domain selection buttons */}
        <div className="fivev-controls">
          {DOMAIN_PROFILES.map((domain) => (
            <button
              key={domain.id}
              className={`fivev-btn ${selectedDomain.id === domain.id ? 'active' : ''}`}
              style={
                selectedDomain.id === domain.id
                  ? ({
                      '--btn-accent': domain.color,
                      '--btn-accent-glow': `${domain.color}40`,
                    } as React.CSSProperties)
                  : undefined
              }
              onClick={() => setSelectedDomain(domain)}
            >
              <span>{domain.icon}</span>
              <span>{domain.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(280px, 1fr) 280px',
          gap: '1.5rem',
          alignItems: 'center',
        }}
      >
        {/* Radar SVG Visualizer */}
        <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
          <svg viewBox={`0 0 ${size} ${size}`} style={{ width: '100%', maxWidth: '420px', height: 'auto', overflow: 'visible' }}>
            <defs>
              <radialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={selectedDomain.color} stopOpacity="0.25" />
                <stop offset="100%" stopColor={selectedDomain.color} stopOpacity="0" />
              </radialGradient>
              <linearGradient id="polyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={selectedDomain.color} stopOpacity="0.6" />
                <stop offset="100%" stopColor={selectedDomain.color} stopOpacity="0.25" />
              </linearGradient>
            </defs>

            {/* Concentric Grid Rings */}
            {[0.2, 0.4, 0.6, 0.8, 1.0].map((level) => {
              const r = level * maxR
              const points = V_AXES.map((axis) => {
                const { x, y } = getCoords(axis.angle, r)
                return `${x},${y}`
              }).join(' ')
              return (
                <polygon
                  key={level}
                  points={points}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.08)"
                  strokeWidth={level === 1.0 ? 1.5 : 1}
                  strokeDasharray={level === 1.0 ? 'none' : '3,3'}
                />
              )
            })}

            {/* Axes Lines */}
            {V_AXES.map((axis) => {
              const outer = getCoords(axis.angle, maxR)
              return (
                <line
                  key={axis.key}
                  x1={cx}
                  y1={cy}
                  x2={outer.x}
                  y2={outer.y}
                  stroke="rgba(255, 255, 255, 0.12)"
                  strokeWidth="1.5"
                />
              )
            })}

            {/* Morphing Area Polygon */}
            <motion.polygon
              points={currentPath}
              fill="url(#polyGrad)"
              stroke={selectedDomain.color}
              strokeWidth="2.5"
              strokeLinejoin="round"
              initial={false}
              animate={{ points: currentPath }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Vertex Nodes & Interactive Labels */}
            {V_AXES.map((axis) => {
              const score = selectedDomain.scores[axis.key]
              const r = (score / 100) * maxR
              const nodePos = getCoords(axis.angle, r)
              const labelPos = getCoords(axis.angle, maxR + 26)
              const isHovered = hoveredV === axis.key

              return (
                <g key={axis.key} className="fivev-radar-node">
                  {/* Outer Label */}
                  <text
                    x={labelPos.x}
                    y={labelPos.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={isHovered ? axis.color : 'rgba(255, 255, 255, 0.85)'}
                    fontSize={isHovered ? '11.5' : '10.5'}
                    fontWeight="800"
                    letterSpacing="0.08em"
                    style={{ cursor: 'pointer', transition: 'fill 0.2s' }}
                    onMouseEnter={() => setHoveredV(axis.key)}
                    onMouseLeave={() => setHoveredV(null)}
                    onClick={() => onSelectV && onSelectV(axis.key)}
                  >
                    {axis.label}
                  </text>

                  {/* Animated Node Circle */}
                  <motion.circle
                    cx={nodePos.x}
                    cy={nodePos.y}
                    r={isHovered ? 7 : 5}
                    fill={axis.color}
                    stroke="#0d1017"
                    strokeWidth="2"
                    initial={false}
                    animate={{ cx: nodePos.x, cy: nodePos.y }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={() => setHoveredV(axis.key)}
                    onMouseLeave={() => setHoveredV(null)}
                    onClick={() => onSelectV && onSelectV(axis.key)}
                  />

                  {/* Score Pill Badge */}
                  <motion.g
                    initial={false}
                    animate={{ x: nodePos.x, y: nodePos.y }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <rect
                      x={-14}
                      y={-22}
                      width={28}
                      height={14}
                      rx={7}
                      fill="#0d1017"
                      stroke={axis.color}
                      strokeWidth={1}
                    />
                    <text
                      x={0}
                      y={-14}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#fff"
                      fontSize="9"
                      fontWeight="900"
                    >
                      {score}
                    </text>
                  </motion.g>
                </g>
              )
            })}
          </svg>
        </div>

        {/* Right Details Side Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDomain.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.35 }}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '10px',
                padding: '1.25rem',
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: selectedDomain.color, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.35rem' }}>
                {selectedDomain.name}
              </div>
              <p style={{ fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.5, margin: 0 }}>
                {selectedDomain.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* V Scores breakdown progress bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {V_AXES.map((axis) => {
              const score = selectedDomain.scores[axis.key]
              const isHovered = hoveredV === axis.key

              return (
                <div
                  key={axis.key}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.2rem',
                    cursor: 'pointer',
                    padding: '0.25rem 0.4rem',
                    borderRadius: '6px',
                    background: isHovered ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={() => setHoveredV(axis.key)}
                  onMouseLeave={() => setHoveredV(null)}
                  onClick={() => onSelectV && onSelectV(axis.key)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: 700 }}>
                    <span style={{ color: axis.color }}>{axis.label}</span>
                    <span style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{score} / 100</span>
                  </div>
                  <div style={{ width: '100%', height: '5px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                    <motion.div
                      style={{ height: '100%', background: axis.color, borderRadius: '3px' }}
                      initial={{ width: 0 }}
                      animate={{ width: `${score}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FiveVRadarChart
