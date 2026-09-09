import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './FiveVCharts.css'

const C_ACCENT = '#59A7FB'

const VALUE_STAGES = [
  { stage: 'Datos Crudos', val: '$0.01 / GB', multiplier: '1x', desc: 'Registros sin procesar en Data Lake', color: 'rgba(255,255,255,0.3)', width: 100 },
  { stage: 'Información Estructurada', val: '$1.50 / GB', multiplier: '150x', desc: 'Agregaciones y Data Warehousing', color: '#A8FF3E', width: 75 },
  { stage: 'Modelos de ML / IA', val: '$120 / GB', multiplier: '12,000x', desc: 'Algoritmos predictivos y patrones', color: '#F5E642', width: 50 },
  { stage: 'Decisión de Negocio', val: '$10,000 / GB', multiplier: '1,000,000x', desc: 'Acciones automatizadas que generan valor', color: C_ACCENT, width: 30 },
]

const USE_CASES = [
  { name: 'Mantenimiento Predictivo', impact: '+35% Reducción de Fallas', roi: '8.4x ROI', color: '#A8FF3E' },
  { name: 'Recomendaciones Personalizadas', impact: '+24% Incremento en Ventas', roi: '12.1x ROI', color: '#F5E642' },
  { name: 'Prevención de Fraude HFT', impact: '-92% Pérdidas por Fraude', roi: '15.5x ROI', color: '#FF2D78' },
  { name: 'Optimización Logística', impact: '-18% Costos Operativos', roi: '6.2x ROI', color: C_ACCENT },
]

export const ValueChart: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState(USE_CASES[0])

  return (
    <div className="fivev-container">
      <div className="fivev-header">
        <div className="fivev-title-group">
          <span className="fivev-tag" style={{ color: C_ACCENT, borderColor: C_ACCENT }}>
            V5 · Valor
          </span>
          <h3 className="fivev-title">Cascada de Transformación de Datos en Valor de Negocio</h3>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr minmax(260px, 320px)', gap: '1.5rem', alignItems: 'center' }}>
        {/* Value Funnel / Waterfall Visualizer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {VALUE_STAGES.map((stg, i) => (
            <div key={stg.stage} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 800 }}>
                <span style={{ color: stg.color }}>{stg.stage}</span>
                <span style={{ color: '#fff' }}>
                  {stg.val} <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>({stg.multiplier})</span>
                </span>
              </div>

              <div style={{ width: '100%', height: '32px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', overflow: 'hidden', padding: '3px', boxSizing: 'border-box' }}>
                <motion.div
                  style={{
                    height: '100%',
                    background: stg.color,
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    paddingLeft: '0.75rem',
                    boxShadow: `0 0 12px ${stg.color}30`,
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${stg.width}%` }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
                >
                  <span style={{ fontSize: '0.7rem', fontWeight: 900, color: '#0d1017' }}>{stg.desc}</span>
                </motion.div>
              </div>
            </div>
          ))}
        </div>

        {/* Enterprise ROI Use Case Selector */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '1.25rem' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', marginBottom: '0.75rem' }}>
            Casos de Aplicación y Retorno (ROI)
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
            {USE_CASES.map((uc) => (
              <button
                key={uc.name}
                className={`fivev-btn ${selectedCase.name === uc.name ? 'active' : ''}`}
                style={
                  selectedCase.name === uc.name
                    ? ({ '--btn-accent': uc.color, '--btn-accent-glow': `${uc.color}40`, width: '100%', justifyContent: 'space-between' } as React.CSSProperties)
                    : { width: '100%', justifyContent: 'space-between' }
                }
                onClick={() => setSelectedCase(uc)}
              >
                <span>{uc.name}</span>
                <span style={{ fontSize: '0.68rem', fontWeight: 900 }}>{uc.roi}</span>
              </button>
            ))}
          </div>

          <div className="fivev-stat-card">
            <span className="fivev-stat-val" style={{ color: selectedCase.color }}>
              {selectedCase.impact}
            </span>
            <span className="fivev-stat-lbl">Impacto Estimado en Negocio</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ValueChart
