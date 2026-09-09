import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './FiveVCharts.css'

const C_ACCENT = '#A8FF3E'

const DATA_TYPES = [
  {
    id: 'unstructured',
    label: 'No Estructurado',
    pct: 70,
    color: '#A8FF3E',
    icon: '🎥',
    formats: ['Video (MP4/H.264)', 'Audio (WAV/MP3)', 'Imágenes (PNG/TIFF)', 'PDF / Texto Libre'],
    schemaType: 'Sin Esquema Rígido (Schema-on-Read / AI Ingestion)',
    codePreview: `// Extracción de características mediante Deep Learning / NLP\nconst videoFeatures = await visionModel.extractEmbeddings('clip_0921.mp4')\nconst audioTranscript = await whisperAPI.transcribe('customer_call.wav')`,
  },
  {
    id: 'semi',
    label: 'Semiestructurado',
    pct: 20,
    color: '#F5E642',
    icon: '📄',
    formats: ['JSON Documents', 'XML Stream', 'Log Files (syslog)', 'Apache Parquet / Avro'],
    schemaType: 'Esquema Flexible & Anidado',
    codePreview: `{\n  "user_id": 94821,\n  "event": "page_view",\n  "metadata": { "browser": "Chrome", "ip": "192.168.1.1" },\n  "tags": ["bigdata", "charts"]\n}`,
  },
  {
    id: 'structured',
    label: 'Estructurado',
    pct: 10,
    color: '#FF6B4A',
    icon: '📊',
    formats: ['Tablas SQL (PostgreSQL, Oracle)', 'Archivos CSV', 'Hojas Excel', 'Relaciones ACID'],
    schemaType: 'Esquema Rígido Definido a Priori (Schema-on-Write)',
    codePreview: `SELECT user_id, SUM(amount) AS total_spent\nFROM transactions\nWHERE created_at >= '2026-01-01'\nGROUP BY user_id;`,
  },
]

export const VarietyChart: React.FC = () => {
  const [selectedType, setSelectedType] = useState(DATA_TYPES[0])

  return (
    <div className="fivev-container">
      <div className="fivev-header">
        <div className="fivev-title-group">
          <span className="fivev-tag" style={{ color: C_ACCENT, borderColor: C_ACCENT }}>
            V3 · Variedad
          </span>
          <h3 className="fivev-title">Heterogeneidad y Formatos de Datos</h3>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 320px) 1fr', gap: '1.5rem', alignItems: 'center' }}>
        {/* Donut Distribution Visualizer */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '220px', height: '220px' }}>
            <svg viewBox="0 0 220 220" style={{ width: '100%', height: '100%' }}>
              {/* Donut Segments */}
              {(() => {
                let accumulatedPct = 0
                const r = 80
                const cx = 110
                const cy = 110
                const circ = 2 * Math.PI * r

                return DATA_TYPES.map((t) => {
                  const strokeDasharray = `${(t.pct / 100) * circ} ${circ}`
                  const strokeDashoffset = -((accumulatedPct / 100) * circ)
                  accumulatedPct += t.pct

                  const isSelected = selectedType.id === t.id

                  return (
                    <motion.circle
                      key={t.id}
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill="none"
                      stroke={t.color}
                      strokeWidth={isSelected ? 28 : 20}
                      strokeDasharray={strokeDasharray}
                      strokeDashoffset={strokeDashoffset}
                      style={{ cursor: 'pointer', transition: 'stroke-width 0.25s ease' }}
                      onClick={() => setSelectedType(t)}
                    />
                  )
                })
              })()}
            </svg>

            {/* Donut Center Display */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                pointerEvents: 'none',
              }}
            >
              <span style={{ fontSize: '2.2rem', fontWeight: 900, color: selectedType.color, lineHeight: 1 }}>
                {selectedType.pct}%
              </span>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginTop: '0.2rem' }}>
                del Total Global
              </span>
            </div>
          </div>

          {/* Legend Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', width: '100%', justifyContent: 'center' }}>
            {DATA_TYPES.map((t) => (
              <button
                key={t.id}
                className={`fivev-btn ${selectedType.id === t.id ? 'active' : ''}`}
                style={selectedType.id === t.id ? ({ '--btn-accent': t.color, '--btn-accent-glow': `${t.color}40` } as React.CSSProperties) : undefined}
                onClick={() => setSelectedType(t)}
              >
                <span>{t.icon}</span>
                <span>{t.pct}%</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Data Type Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedType.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '10px',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '1.1rem', fontWeight: 900, color: selectedType.color }}>
                  {selectedType.icon} Datos {selectedType.label}
                </span>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', marginTop: '0.2rem' }}>
                  Paradigma: {selectedType.schemaType}
                </div>
              </div>
            </div>

            {/* Formats Pills */}
            <div>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '0.4rem' }}>
                Formatos Comunes
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {selectedType.formats.map((fmt) => (
                  <span
                    key={fmt}
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      padding: '0.25rem 0.6rem',
                      borderRadius: '4px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#fff',
                    }}
                  >
                    {fmt}
                  </span>
                ))}
              </div>
            </div>

            {/* Code / Payload Previewer */}
            <div>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '0.4rem' }}>
                Vista previa de estructura
              </div>
              <pre
                style={{
                  background: '#07090e',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '6px',
                  padding: '0.85rem',
                  fontSize: '0.75rem',
                  fontFamily: 'monospace',
                  color: selectedType.color,
                  margin: 0,
                  overflowX: 'auto',
                  lineHeight: 1.5,
                }}
              >
                {selectedType.codePreview}
              </pre>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default VarietyChart
