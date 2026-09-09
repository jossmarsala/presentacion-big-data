import React, { useState } from 'react'
import './FiveVCharts.css'

const C_ACCENT = '#F5E642'

export const VeracityChart: React.FC = () => {
  const [noiseLevel, setNoiseLevel] = useState(35) // % noise
  const [activeStage, setActiveStage] = useState<number>(3) // 0 to 3

  const cleanAccuracy = Math.round(100 - noiseLevel * 0.8)
  const completeness = Math.round(100 - noiseLevel * 0.5)
  const reliabilityScore = Math.round((cleanAccuracy * 0.6 + completeness * 0.4))

  const STAGES = [
    { name: '1. Ingesta Cruda', desc: 'Datos con ruido, duplicados y nulos', color: '#FF2D78' },
    { name: '2. Limpieza', desc: 'Deduplicación e imputación', color: '#FF6B4A' },
    { name: '3. Validación', desc: 'Reglas de negocio y esquemas', color: '#F5E642' },
    { name: '4. Verificado', desc: 'Datos confiables listos para IA/BI', color: '#A8FF3E' },
  ]

  return (
    <div className="fivev-container">
      <div className="fivev-header">
        <div className="fivev-title-group">
          <span className="fivev-tag" style={{ color: C_ACCENT, borderColor: C_ACCENT }}>
            V4 · Veracidad
          </span>
          <h3 className="fivev-title">Filtrado de Ruido y Pipeline de Calidad de Datos</h3>
        </div>
      </div>

      {/* Signal vs Noise Visualizer Curve */}
      <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <span style={{ fontSize: '1.5rem', fontWeight: 900, color: C_ACCENT }}>
              {reliabilityScore}% Confiabilidad
            </span>
            <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginLeft: '0.6rem' }}>
              (Ruido inyectado: {noiseLevel}%)
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {STAGES.map((stg, i) => (
              <button
                key={stg.name}
                className={`fivev-btn ${activeStage === i ? 'active' : ''}`}
                style={activeStage === i ? ({ '--btn-accent': stg.color, '--btn-accent-glow': `${stg.color}40` } as React.CSSProperties) : undefined}
                onClick={() => setActiveStage(i)}
              >
                {stg.name.split(' ')[1]}
              </button>
            ))}
          </div>
        </div>

        {/* Signal & Noise Waveform SVG */}
        <div style={{ width: '100%', height: '140px', position: 'relative' }}>
          <svg viewBox="0 0 600 140" style={{ width: '100%', height: '100%', display: 'block' }}>
            <defs>
              <linearGradient id="verGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FF2D78" />
                <stop offset="50%" stopColor="#F5E642" />
                <stop offset="100%" stopColor="#A8FF3E" />
              </linearGradient>
            </defs>

            {/* Quality Spectrum Bar */}
            <rect x="20" y="100" width="560" height="12" rx="6" fill="url(#verGrad)" opacity="0.4" />

            {/* Generated Noise Points Wave */}
            {Array.from({ length: 40 }).map((_, i) => {
              const x = 30 + i * 14
              const noiseAmp = (noiseLevel / 100) * (40 - activeStage * 10)
              const y = 50 + (Math.sin(i * 0.8) * 20) + (Math.random() - 0.5) * noiseAmp

              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={activeStage === 3 ? 3 : 4}
                  fill={activeStage === 3 ? '#A8FF3E' : i % 3 === 0 ? '#FF2D78' : C_ACCENT}
                  opacity={0.8}
                />
              )
            })}

            {/* Cleaned Curve Line */}
            <path
              d={Array.from({ length: 40 })
                .map((_, i) => {
                  const x = 30 + i * 14
                  const y = 50 + Math.sin(i * 0.8) * (20 / (activeStage + 1))
                  return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
                })
                .join(' ')}
              fill="none"
              stroke={STAGES[activeStage].color}
              strokeWidth="3"
            />
          </svg>
        </div>
      </div>

      {/* Controls & Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '1rem', marginTop: '1.25rem' }}>
        {/* Noise Slider */}
        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.5)', marginBottom: '0.5rem' }}>
            <span>Nivel de Ruido e Inconsistencia en Origen</span>
            <span style={{ color: C_ACCENT }}>{noiseLevel}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="80"
            value={noiseLevel}
            onChange={(e) => setNoiseLevel(Number(e.target.value))}
            className="fivev-slider"
            style={{ '--slider-thumb-color': C_ACCENT } as React.CSSProperties}
          />
          <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.75rem', lineHeight: 1.4 }}>
            💡 Etapa Actual: <strong style={{ color: STAGES[activeStage].color }}>{STAGES[activeStage].name}</strong> — {STAGES[activeStage].desc}
          </div>
        </div>

        {/* Quality Metrics Grid */}
        <div className="fivev-card-grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 0 }}>
          <div className="fivev-stat-card">
            <span className="fivev-stat-val" style={{ color: C_ACCENT }}>
              {cleanAccuracy}%
            </span>
            <span className="fivev-stat-lbl">Precisión</span>
          </div>
          <div className="fivev-stat-card">
            <span className="fivev-stat-val" style={{ color: '#A8FF3E' }}>
              {completeness}%
            </span>
            <span className="fivev-stat-lbl">Completitud</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VeracityChart
