import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const frequencyData = [
  { range: '50–59', freq: 2, relFreq: 0.067 },
  { range: '60–69', freq: 5, relFreq: 0.167 },
  { range: '70–79', freq: 9, relFreq: 0.300 },
  { range: '80–89', freq: 8, relFreq: 0.267 },
  { range: '90–99', freq: 6, relFreq: 0.200 },
]

const rawData = [52,58,62,65,67,70,72,73,75,76,77,78,79,80,81,82,84,85,87,88,90,91,93,95,96,98,99,67,78,85]
const sorted = [...rawData].sort((a,b) => a-b)
const n = sorted.length
const mean = rawData.reduce((a,b) => a+b,0) / n
const median = (sorted[n/2-1] + sorted[n/2]) / 2
const q1 = sorted[Math.floor(n/4)]
const q3 = sorted[Math.floor(3*n/4)]
const variance = rawData.reduce((a,v) => a+(v-mean)**2,0) / n
const std = Math.sqrt(variance)
const maxFreq = Math.max(...frequencyData.map(d => d.freq))

const COLORS = {
  orange: '#E95D35',
  blue: '#59a7fb',
  sage: '#59c383',
  yellow: '#F7B626',
  pink: '#e77290',
  muted: '#666666',
}

// Animated SVG bar chart — custom, no Recharts
function Histogram({ animate }: { animate: boolean }) {
  const W = 480
  const H = 200
  const padL = 28
  const padR = 12
  const padT = 16
  const padB = 28
  const chartW = W - padL - padR
  const chartH = H - padT - padB
  const barW = chartW / frequencyData.length
  const gap = barW * 0.18

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
      {/* Y gridlines — very faint */}
      {[0, 3, 6, 9].map(v => {
        const y = padT + chartH - (v / maxFreq) * chartH
        return (
          <g key={v}>
            <line x1={padL} y1={y} x2={W - padR} y2={y}
              stroke="rgba(17,17,17,0.07)" strokeWidth={1} />
            {v > 0 && (
              <text x={padL - 6} y={y + 4}
                fontSize={9} fill="rgba(17,17,17,0.35)" textAnchor="end"
                fontFamily="Inter, sans-serif">{v}</text>
            )}
          </g>
        )
      })}

      {/* Baseline */}
      <line x1={padL} y1={padT + chartH} x2={W - padR} y2={padT + chartH}
        stroke="rgba(17,17,17,0.18)" strokeWidth={1} />

      {/* Bars */}
      {frequencyData.map((d, i) => {
        const x = padL + i * barW + gap / 2
        const w = barW - gap
        const fullH = (d.freq / maxFreq) * chartH
        const y = padT + chartH - fullH
        const isMode = d.range === '70–79'
        const fill = isMode ? COLORS.blue : 'rgba(89,167,251,0.42)'

        return (
          <g key={d.range}>
            <motion.rect
              x={x} y={animate ? y : padT + chartH}
              width={w}
              height={animate ? fullH : 0}
              rx={3} ry={3}
              fill={fill}
              animate={animate ? { y, height: fullH } : { y: padT + chartH, height: 0 }}
              initial={{ y: padT + chartH, height: 0 }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Value label on top of bar */}
            <motion.text
              x={x + w / 2} textAnchor="middle"
              fontSize={11} fontWeight={700}
              fontFamily="Inter, sans-serif"
              fill={isMode ? COLORS.blue : 'rgba(17,17,17,0.5)'}
              animate={animate ? { opacity: 1, y: y - 5 } : { opacity: 0, y: padT + chartH - 5 }}
              initial={{ opacity: 0, y: padT + chartH - 5 }}
              transition={{ duration: 0.4, delay: i * 0.07 + 0.3 }}
            >
              {d.freq}
            </motion.text>
            {/* X label */}
            <text x={x + w / 2} y={padT + chartH + 16}
              textAnchor="middle" fontSize={9}
              fontFamily="Inter, sans-serif"
              fill={isMode ? COLORS.blue : 'rgba(17,17,17,0.4)'}
              fontWeight={isMode ? 700 : 400}
            >
              {d.range}
            </text>
          </g>
        )
      })}

      {/* Mode annotation */}
      {animate && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.4 }}>
          <text
            x={padL + 2 * barW + (barW - gap * 0.5) / 2}
            y={padT + chartH - (9 / maxFreq) * chartH - 16}
            textAnchor="middle"
            fontSize={9} fontWeight={700}
            fill={COLORS.orange}
            fontFamily="Inter, sans-serif"
            letterSpacing={0.08}
          >
            MODA
          </text>
        </motion.g>
      )}
    </svg>
  )
}

// Boxplot SVG
function Boxplot() {
  const W = 480
  const H = 88
  const minV = sorted[0], maxV = sorted[n-1]
  const range = maxV - minV
  const toX = (v: number) => 32 + ((v - minV) / range) * (W - 64)

  const q1x = toX(q1), medX = toX(median), q3x = toX(q3)
  const meanX = toX(mean)
  const midY = H / 2

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 80, display: 'block' }}>
      {/* Whiskers */}
      <line x1={toX(minV)} y1={midY} x2={q1x} y2={midY} stroke="rgba(17,17,17,0.3)" strokeWidth={1.5} />
      <line x1={q3x} y1={midY} x2={toX(maxV)} y2={midY} stroke="rgba(17,17,17,0.3)" strokeWidth={1.5} />
      <line x1={toX(minV)} y1={midY-8} x2={toX(minV)} y2={midY+8} stroke="rgba(17,17,17,0.4)" strokeWidth={1.5} />
      <line x1={toX(maxV)} y1={midY-8} x2={toX(maxV)} y2={midY+8} stroke="rgba(17,17,17,0.4)" strokeWidth={1.5} />

      {/* IQR Box */}
      <rect x={q1x} y={midY - 16} width={q3x - q1x} height={32}
        fill="rgba(89,167,251,0.12)" stroke={COLORS.blue} strokeWidth={1.5} rx={2} />

      {/* Median line */}
      <line x1={medX} y1={midY-16} x2={medX} y2={midY+16}
        stroke={COLORS.blue} strokeWidth={2.5} />

      {/* Mean dot */}
      <circle cx={meanX} cy={midY} r={5} fill={COLORS.orange} />

      {/* Labels */}
      <text x={toX(minV)} y={midY + 26} textAnchor="middle" fontSize={9} fill="rgba(17,17,17,0.45)" fontFamily="Inter,sans-serif">{minV}</text>
      <text x={q1x} y={midY - 22} textAnchor="middle" fontSize={9} fill={COLORS.blue} fontFamily="Inter,sans-serif" fontWeight={600}>Q₁</text>
      <text x={medX} y={midY + 26} textAnchor="middle" fontSize={9} fill={COLORS.blue} fontFamily="Inter,sans-serif" fontWeight={700}>Med</text>
      <text x={q3x} y={midY - 22} textAnchor="middle" fontSize={9} fill={COLORS.blue} fontFamily="Inter,sans-serif" fontWeight={600}>Q₃</text>
      <text x={toX(maxV)} y={midY + 26} textAnchor="middle" fontSize={9} fill="rgba(17,17,17,0.45)" fontFamily="Inter,sans-serif">{maxV}</text>
      <text x={meanX} y={midY - 22} textAnchor="middle" fontSize={9} fill={COLORS.orange} fontFamily="Inter,sans-serif" fontWeight={700}>x̄</text>
    </svg>
  )
}

const stats = [
  { label: 'Media', value: mean.toFixed(1), color: COLORS.orange, pct: (mean - 50) / 50 },
  { label: 'Mediana', value: median.toFixed(1), color: COLORS.blue, pct: (median - 50) / 50 },
  { label: 'Q₁', value: q1.toFixed(0), color: COLORS.sage, pct: (q1 - 50) / 50 },
  { label: 'Q₃', value: q3.toFixed(0), color: COLORS.pink, pct: (q3 - 50) / 50 },
  { label: 'σ', value: std.toFixed(1), color: COLORS.yellow, pct: std / 25 },
  { label: 'σ²', value: variance.toFixed(0), color: COLORS.muted, pct: variance / 625 },
]

export default function StatsCharts() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Main chart */}
      <div className="viz-container">
        <div style={{ padding: '1.25rem 1.5rem 0.5rem', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', letterSpacing: '0.04em', color: 'var(--color-ink)' }}>
            Distribución de Frecuencias
          </span>
          <span style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-muted)' }}>
            n = 30
          </span>
        </div>
        <div style={{ padding: '0 1rem 0.5rem' }}>
          <Histogram animate={animated} />
        </div>
        <div style={{ borderTop: 'var(--border-thin)', padding: '0.5rem 1.5rem 1rem' }}>
          <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-muted)', marginBottom: '0.5rem' }}>
            Diagrama de caja — distribución intercuartil
          </div>
          <Boxplot />
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'rgba(17,17,17,0.09)' }}>
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={animated ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            style={{
              background: 'var(--color-white)',
              padding: '1rem 1.25rem 0.875rem',
              borderTop: `3px solid ${s.color}`,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Background fill bar */}
            <motion.div
              initial={{ width: 0 }}
              animate={animated ? { width: `${Math.min(s.pct * 100, 100)}%` } : {}}
              transition={{ duration: 0.6, delay: i * 0.06 + 0.3, ease: 'easeOut' }}
              style={{
                position: 'absolute', bottom: 0, left: 0, height: 3,
                background: s.color, opacity: 0.25,
              }}
            />
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              color: s.color,
              lineHeight: 1,
              letterSpacing: '-0.01em',
            }}>
              {s.value}
            </div>
            <div style={{
              marginTop: '0.35rem',
              fontSize: '0.6rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'rgba(17,17,17,0.4)',
            }}>
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
