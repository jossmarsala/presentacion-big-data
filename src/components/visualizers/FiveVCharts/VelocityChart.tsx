import React, { useState, useEffect } from 'react'
import './FiveVCharts.css'

const C_ACCENT = '#FF2D78'

interface Packet {
  id: number
  x: number
  y: number
  speed: number
  size: number
  isSpike?: boolean
}

export const VelocityChart: React.FC = () => {
  const [mode, setMode] = useState<'stream' | 'batch'>('stream')
  const [isPlaying, setIsPlaying] = useState(true)
  const [speed, setSpeed] = useState(50) // Packets/sec relative multiplier
  const [packets, setPackets] = useState<Packet[]>([])
  const [processedCount, setProcessedCount] = useState(14820)

  // Live packet generator loop
  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setPackets((prev) => {
        const nextPackets = prev
          .map((p) => ({ ...p, x: p.x + p.speed }))
          .filter((p) => p.x < 580)

        // Spawn new packet
        if (Math.random() < speed / 100) {
          nextPackets.push({
            id: Date.now() + Math.random(),
            x: 40,
            y: 40 + Math.random() * 100,
            speed: mode === 'stream' ? 8 + Math.random() * 6 : 2 + Math.random() * 2,
            size: Math.random() > 0.8 ? 8 : 4,
          })
          setProcessedCount((c) => c + 1)
        }
        return nextPackets
      })
    }, 50)

    return () => clearInterval(interval)
  }, [isPlaying, speed, mode])

  const handleInjectSpike = () => {
    setPackets((prev) => [
      ...prev,
      ...Array.from({ length: 15 }).map((_, i) => ({
        id: Date.now() + i,
        x: 40,
        y: 30 + Math.random() * 120,
        speed: 14 + Math.random() * 8,
        size: 10,
        isSpike: true,
      })),
    ])
  }

  return (
    <div className="fivev-container">
      <div className="fivev-header">
        <div className="fivev-title-group">
          <span className="fivev-tag" style={{ color: C_ACCENT, borderColor: C_ACCENT }}>
            V2 · Velocidad
          </span>
          <h3 className="fivev-title">Procesamiento en Tiempo Real vs Lotes (Batch)</h3>
        </div>

        <div className="fivev-controls">
          <button
            className={`fivev-btn ${mode === 'stream' ? 'active' : ''}`}
            style={mode === 'stream' ? ({ '--btn-accent': C_ACCENT, '--btn-accent-glow': `${C_ACCENT}40` } as React.CSSProperties) : undefined}
            onClick={() => setMode('stream')}
          >
            ⚡ Stream (Kafka / Flink)
          </button>
          <button
            className={`fivev-btn ${mode === 'batch' ? 'active' : ''}`}
            style={mode === 'batch' ? ({ '--btn-accent': C_ACCENT, '--btn-accent-glow': `${C_ACCENT}40` } as React.CSSProperties) : undefined}
            onClick={() => setMode('batch')}
          >
            📦 Batch (Hadoop / Spark)
          </button>
        </div>
      </div>

      {/* Stream Simulation Canvas Container */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '210px',
          background: 'rgba(5, 5, 12, 0.6)',
          borderRadius: '10px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          overflow: 'hidden',
          padding: '1rem',
          boxSizing: 'border-box',
        }}
      >
        <svg viewBox="0 0 600 180" style={{ width: '100%', height: '100%', display: 'block' }}>
          {/* Source node */}
          <g>
            <circle cx="40" cy="90" r="22" fill="rgba(255, 45, 120, 0.15)" stroke={C_ACCENT} strokeWidth="2" />
            <text x="40" y="93" fill="#fff" fontSize="9" fontWeight="900" textAnchor="middle">
              ORIGEN
            </text>
          </g>

          {/* Connection Stream Channels */}
          <line x1="62" y1="90" x2="520" y2="90" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="30" strokeLinecap="round" />
          <line x1="62" y1="90" x2="520" y2="90" stroke="rgba(255, 45, 120, 0.2)" strokeWidth="2" strokeDasharray="6,6" />

          {/* Target Processing Engine */}
          <g>
            <rect x="520" y="45" width="60" height="90" rx="8" fill="rgba(255,255,255,0.05)" stroke={C_ACCENT} strokeWidth="2" />
            <text x="550" y="85" fill="#fff" fontSize="10" fontWeight="900" textAnchor="middle">
              ENGINE
            </text>
            <text x="550" y="100" fill={C_ACCENT} fontSize="8" fontWeight="800" textAnchor="middle">
              {mode === 'stream' ? '< 5 ms' : '~ 4 Horas'}
            </text>
          </g>

          {/* Flowing Packets */}
          {packets.map((p) => (
            <circle
              key={p.id}
              cx={p.x}
              cy={p.y}
              r={p.size}
              fill={p.isSpike ? '#FFF' : C_ACCENT}
              opacity={0.85}
              style={{
                filter: p.isSpike ? `drop-shadow(0 0 8px ${C_ACCENT})` : `drop-shadow(0 0 4px ${C_ACCENT})`,
              }}
            />
          ))}
        </svg>

        {/* Live Status Overlay */}
        <div style={{ position: 'absolute', top: '12px', right: '16px', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: isPlaying ? '#A8FF3E' : '#FF6B4A' }} />
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase' }}>
            {isPlaying ? 'Streaming en Vivo' : 'Pausado'}
          </span>
        </div>
      </div>

      {/* Stream Controls & Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 240px', gap: '1rem', marginTop: '1.25rem' }}>
        {/* Speed Slider & Injector */}
        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.5)' }}>
              Tasa de Ingesta (Eventos / sec)
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="fivev-btn" onClick={() => setIsPlaying(!isPlaying)}>
                {isPlaying ? '⏸ Pausa' : '▶ Reanudar'}
              </button>
              <button
                className="fivev-btn"
                style={{ background: 'rgba(255, 45, 120, 0.2)', borderColor: C_ACCENT, color: '#fff' }}
                onClick={handleInjectSpike}
              >
                ⚡ Inyectar Pico de Tráfico
              </button>
            </div>
          </div>

          <input
            type="range"
            min="10"
            max="100"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="fivev-slider"
            style={{ '--slider-thumb-color': C_ACCENT } as React.CSSProperties}
          />
        </div>

        {/* Live Metrics Grid */}
        <div className="fivev-card-grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 0 }}>
          <div className="fivev-stat-card">
            <span className="fivev-stat-val" style={{ color: C_ACCENT }}>
              {processedCount.toLocaleString()}
            </span>
            <span className="fivev-stat-lbl">Eventos Procesados</span>
          </div>
          <div className="fivev-stat-card">
            <span className="fivev-stat-val" style={{ color: mode === 'stream' ? '#A8FF3E' : '#F5E642' }}>
              {mode === 'stream' ? '4 ms' : '3.8 hrs'}
            </span>
            <span className="fivev-stat-lbl">Latencia Promedio</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VelocityChart
