import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './FiveVCharts.css'

const C_ACCENT = '#FF6B4A'

const HISTORICAL_DATA = [
  { year: '2010', zb: 2, label: 'Inicio Era Big Data' },
  { year: '2013', zb: 9, label: 'Auge de Redes Sociales' },
  { year: '2016', zb: 16, label: 'IoT & Video 4K' },
  { year: '2019', zb: 45, label: 'Cloud Computing' },
  { year: '2022', zb: 97, label: 'Inteligencia Artificial' },
  { year: '2025', zb: 181, label: 'Modelos LLM & GenAI' },
  { year: '2028', zb: 320, label: 'Proyección 5G + Edge' },
  { year: '2030', zb: 500, label: 'Hiperconectividad' },
]

const BYTE_UNITS = [
  { unit: 'GB', name: 'Gigabyte (10⁹)', equiv: '1 película HD (approx 4GB) / 250 canciones' },
  { unit: 'TB', name: 'Terabyte (10¹²)', equiv: '250,000 fotos de alta resolución / 1 laptop pro' },
  { unit: 'PB', name: 'Petabyte (10¹⁵)', equiv: '500 mil millones de páginas de texto impreso' },
  { unit: 'EB', name: 'Exabyte (10¹⁸)', equiv: 'Toda la información generada en la historia hasta 2003' },
  { unit: 'ZB', name: 'Zettabyte (10²¹)', equiv: '250 mil millones de discos DVD llenos' },
]

export const VolumeChart: React.FC = () => {
  const [activeUnit, setActiveUnit] = useState(BYTE_UNITS[4]) // ZB
  const [selectedYearIndex, setSelectedYearIndex] = useState(5) // 2025
  const [deviceCount, setDeviceCount] = useState(50000) // 50k devices

  const selectedData = HISTORICAL_DATA[selectedYearIndex]
  const dailyMBPerDevice = 25
  const estimatedDailyGB = Math.round((deviceCount * dailyMBPerDevice) / 1024)
  const estimatedYearlyTB = Math.round((estimatedDailyGB * 365) / 1024)

  const maxZB = 500

  return (
    <div className="fivev-container">
      <div className="fivev-header">
        <div className="fivev-title-group">
          <span className="fivev-tag" style={{ color: C_ACCENT, borderColor: C_ACCENT }}>
            V1 · Volumen
          </span>
          <h3 className="fivev-title">Crecimiento Exponencial del Volumen Global de Datos</h3>
        </div>
      </div>

      {/* Main Interactive Chart */}
      <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
          <div>
            <span style={{ fontSize: '1.8rem', fontWeight: 900, color: C_ACCENT }}>{selectedData.zb} Zettabytes</span>
            <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginLeft: '0.5rem' }}>en {selectedData.year}</span>
          </div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {selectedData.label}
          </span>
        </div>

        {/* SVG Area / Bar Chart */}
        <div style={{ width: '100%', height: '180px', position: 'relative' }}>
          <svg viewBox="0 0 600 180" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
            <defs>
              <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={C_ACCENT} stopOpacity="0.8" />
                <stop offset="100%" stopColor={C_ACCENT} stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Gridlines */}
            {[0, 100, 250, 500].map((val) => {
              const y = 150 - (val / maxZB) * 130
              return (
                <g key={val}>
                  <line x1="30" y1={y} x2="590" y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="3,3" />
                  <text x="24" y={y + 4} fill="rgba(255,255,255,0.3)" fontSize="9" textAnchor="end">{val}ZB</text>
                </g>
              )
            })}

            {/* Bars */}
            {HISTORICAL_DATA.map((d, i) => {
              const x = 50 + i * 70
              const h = (d.zb / maxZB) * 130
              const y = 150 - h
              const isSelected = i === selectedYearIndex

              return (
                <g key={d.year} style={{ cursor: 'pointer' }} onClick={() => setSelectedYearIndex(i)}>
                  <motion.rect
                    x={x - 18}
                    y={y}
                    width={36}
                    height={h}
                    rx={4}
                    fill={isSelected ? C_ACCENT : 'rgba(255,107,74,0.3)'}
                    initial={{ height: 0, y: 150 }}
                    animate={{ height: h, y }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                  />
                  {isSelected && (
                    <circle cx={x} cy={y - 8} r={4} fill="#fff" />
                  )}
                  <text
                    x={x}
                    y={166}
                    fill={isSelected ? C_ACCENT : 'rgba(255,255,255,0.5)'}
                    fontSize="10"
                    fontWeight={isSelected ? '800' : '600'}
                    textAnchor="middle"
                  >
                    {d.year}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </div>

      {/* Interactive Scale & Calculator Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginTop: '1.25rem' }}>
        {/* Byte Units Selector */}
        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', marginBottom: '0.75rem' }}>
            Escala de Magnitud de Datos
          </div>
          <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.85rem' }}>
            {BYTE_UNITS.map((u) => (
              <button
                key={u.unit}
                className={`fivev-btn ${activeUnit.unit === u.unit ? 'active' : ''}`}
                style={activeUnit.unit === u.unit ? ({ '--btn-accent': C_ACCENT, '--btn-accent-glow': `${C_ACCENT}40` } as React.CSSProperties) : undefined}
                onClick={() => setActiveUnit(u)}
              >
                {u.unit}
              </button>
            ))}
          </div>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: C_ACCENT, marginBottom: '0.2rem' }}>
            {activeUnit.name}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.4 }}>
            💡 Equivale a: {activeUnit.equiv}
          </div>
        </div>

        {/* Live Device Ingestion Calculator */}
        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', marginBottom: '0.5rem' }}>
            Simulador de Generación Masiva
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.4rem' }}>
            <span>Dispositivos Conectados:</span>
            <span style={{ fontWeight: 800, color: C_ACCENT }}>{deviceCount.toLocaleString()} sensores</span>
          </div>
          <input
            type="range"
            min="1000"
            max="200000"
            step="1000"
            value={deviceCount}
            onChange={(e) => setDeviceCount(Number(e.target.value))}
            className="fivev-slider"
            style={{ '--slider-thumb-color': C_ACCENT } as React.CSSProperties}
          />
          <div className="fivev-card-grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: '0.75rem' }}>
            <div className="fivev-stat-card">
              <span className="fivev-stat-val" style={{ color: C_ACCENT }}>{estimatedDailyGB} GB</span>
              <span className="fivev-stat-lbl">Por día</span>
            </div>
            <div className="fivev-stat-card">
              <span className="fivev-stat-val" style={{ color: C_ACCENT }}>{estimatedYearlyTB} TB</span>
              <span className="fivev-stat-lbl">Por año</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VolumeChart
