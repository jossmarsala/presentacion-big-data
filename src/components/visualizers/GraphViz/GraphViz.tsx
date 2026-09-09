import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const GRAPH: Record<string, string[]> = {
  A: ['B', 'C'],
  B: ['D', 'E'],
  C: ['F'],
  D: ['G'],
  E: [],
  F: ['G'],
  G: ['H'],
  H: [],
}

const SVG_W = 480
const NODE_R = 22

const positions: Record<string, { x: number; y: number }> = {
  A: { x: SVG_W / 2,     y: 40 },
  B: { x: SVG_W * 0.28,  y: 120 },
  C: { x: SVG_W * 0.72,  y: 120 },
  D: { x: SVG_W * 0.14,  y: 210 },
  E: { x: SVG_W * 0.42,  y: 210 },
  F: { x: SVG_W * 0.72,  y: 210 },
  G: { x: SVG_W / 2,     y: 295 },
  H: { x: SVG_W / 2,     y: 380 },
}

function computeDFS(graph: Record<string, string[]>, start: string) {
  const visited: string[] = []
  const steps: { visited: string[]; current: string; stack: string[] }[] = []
  const stack: string[] = [start]
  const seen = new Set<string>()
  while (stack.length > 0) {
    const node = stack.pop()!
    if (seen.has(node)) continue
    seen.add(node)
    visited.push(node)
    steps.push({ visited: [...visited], current: node, stack: [...stack] })
    const neighbors = graph[node] ?? []
    for (let i = neighbors.length - 1; i >= 0; i--) {
      if (!seen.has(neighbors[i])) stack.push(neighbors[i])
    }
  }
  return steps
}

const DFS_STEPS = computeDFS(GRAPH, 'A')

const C = {
  bg: '#0F0F11',
  unvisited: { fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(255,255,255,0.12)', text: 'rgba(255,255,255,0.4)' },
  current:   { fill: '#E95D35', stroke: '#E95D35', text: '#fff' },
  visited:   { fill: 'rgba(89,195,131,0.18)', stroke: '#59c383', text: '#59c383' },
  stack:     { fill: 'rgba(247,182,38,0.15)', stroke: '#F7B626', text: '#F7B626' },
}

function getNodeStyle(id: string, step: { visited: string[]; current: string; stack: string[] } | null) {
  if (!step) return C.unvisited
  if (step.current === id) return C.current
  if (step.visited.includes(id)) return C.visited
  if (step.stack.includes(id)) return C.stack
  return C.unvisited
}

// Compute edge midpoint and arrow for SVG
function edgePath(from: string, to: string) {
  const s = positions[from], e = positions[to]
  const dx = e.x - s.x, dy = e.y - s.y
  const len = Math.sqrt(dx*dx + dy*dy)
  const nx = dx/len, ny = dy/len
  const sx = s.x + nx * NODE_R
  const sy = s.y + ny * NODE_R
  const ex = e.x - nx * NODE_R
  const ey = e.y - ny * NODE_R
  return { d: `M ${sx} ${sy} L ${ex} ${ey}`, ex, ey, nx, ny }
}

export default function GraphViz() {
  const [currentStep, setCurrentStep] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const step = currentStep >= 0 ? DFS_STEPS[currentStep] : null

  useEffect(() => {
    if (!playing) return
    if (currentStep >= DFS_STEPS.length - 1) { setPlaying(false); return }
    intervalRef.current = setTimeout(() => setCurrentStep(s => s + 1), 800)
    return () => { if (intervalRef.current) clearTimeout(intervalRef.current) }
  }, [playing, currentStep])

  const progress = currentStep < 0 ? 0 : (currentStep + 1) / DFS_STEPS.length

  return (
    <div className="viz-container" style={{ background: C.bg, border: 'none' }}>
      {/* SVG Graph */}
      <div style={{ position: 'relative', padding: '0.5rem 0' }}>
        <svg
          viewBox={`0 0 ${SVG_W} 420`}
          style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 380 }}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <marker id="arrow-traversed" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L8,3 z" fill="#59c383" />
            </marker>
            <marker id="arrow-default" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L8,3 z" fill="rgba(255,255,255,0.15)" />
            </marker>
            <filter id="glow-orange">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="glow-green">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Edges */}
          {Object.entries(GRAPH).map(([from, neighbors]) =>
            neighbors.map(to => {
              const { d } = edgePath(from, to)
              const isTraversed = step && step.visited.includes(from) && step.visited.includes(to)
              return (
                <path
                  key={`${from}-${to}`}
                  d={d}
                  stroke={isTraversed ? '#59c383' : 'rgba(255,255,255,0.1)'}
                  strokeWidth={isTraversed ? 2 : 1.5}
                  fill="none"
                  markerEnd={isTraversed ? 'url(#arrow-traversed)' : 'url(#arrow-default)'}
                  style={{ transition: 'stroke 0.3s ease, stroke-width 0.3s ease' }}
                />
              )
            })
          )}

          {/* Nodes */}
          {Object.keys(positions).map(id => {
            const { x, y } = positions[id]
            const ns = getNodeStyle(id, step)
            const isCurrent = step?.current === id
            const isVisited = step?.visited.includes(id) && !isCurrent

            return (
              <g key={id} filter={isCurrent ? 'url(#glow-orange)' : isVisited ? 'url(#glow-green)' : undefined}>
                <circle
                  cx={x} cy={y} r={NODE_R}
                  fill={ns.fill}
                  stroke={ns.stroke}
                  strokeWidth={isCurrent ? 2.5 : 1.5}
                  style={{ transition: 'all 0.35s ease' }}
                />
                {isCurrent && (
                  <circle
                    cx={x} cy={y} r={NODE_R + 8}
                    fill="none"
                    stroke="rgba(233,93,53,0.25)"
                    strokeWidth={6}
                    style={{ transition: 'all 0.35s ease' }}
                  />
                )}
                <text
                  x={x} y={y + 5}
                  textAnchor="middle"
                  fontSize={15}
                  fontWeight={700}
                  fontFamily="Bebas Neue, var(--font-display), sans-serif"
                  fill={ns.text}
                  style={{ transition: 'fill 0.3s ease', userSelect: 'none' }}
                >
                  {id}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Step info */}
      <AnimatePresence mode="wait">
        {step ? (
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            style={{
              padding: '0.875rem 1.25rem',
              background: 'rgba(255,255,255,0.04)',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              gap: '1.25rem',
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            {/* Current node */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', fontFamily: 'Inter, sans-serif' }}>Actual</span>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: '#E95D35',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: '1.15rem', color: '#fff',
                boxShadow: '0 0 12px rgba(233,93,53,0.6)',
              }}>
                {step.current}
              </div>
            </div>

            <div style={{ width: 1, height: 24, background: 'rgba(255,255,255,0.08)' }} />

            {/* Visited */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', fontFamily: 'Inter, sans-serif' }}>Visitados</span>
              <div style={{ display: 'flex', gap: '3px' }}>
                {step.visited.map(n => (
                  <div key={n} style={{
                    width: 24, height: 24, borderRadius: 4,
                    background: n === step.current ? '#E95D35' : 'rgba(89,195,131,0.2)',
                    border: `1px solid ${n === step.current ? '#E95D35' : '#59c383'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Bebas Neue, sans-serif',
                    fontSize: '0.85rem',
                    color: n === step.current ? '#fff' : '#59c383',
                  }}>{n}</div>
                ))}
              </div>
            </div>

            {step.stack.length > 0 && <div style={{ width: 1, height: 24, background: 'rgba(255,255,255,0.08)' }} />}

            {/* Stack */}
            {step.stack.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', fontFamily: 'Inter, sans-serif' }}>Pila</span>
                <div style={{ display: 'flex', gap: '3px' }}>
                  {step.stack.map((n, i) => (
                    <div key={`${n}-${i}`} style={{
                      width: 24, height: 24, borderRadius: 4,
                      background: 'rgba(247,182,38,0.15)',
                      border: '1px solid #F7B626',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'Bebas Neue, sans-serif',
                      fontSize: '0.85rem', color: '#F7B626',
                    }}>{n}</div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              padding: '0.875rem 1.25rem',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              gap: '1.25rem',
              alignItems: 'center',
            }}
          >
            {[
              { color: '#E95D35', label: 'Actual', shadow: '0 0 8px rgba(233,93,53,0.5)' },
              { color: '#59c383', label: 'Visitado', shadow: '0 0 6px rgba(89,195,131,0.4)' },
              { color: '#F7B626', label: 'En pila', shadow: '0 0 6px rgba(247,182,38,0.4)' },
              { color: 'rgba(255,255,255,0.12)', label: 'No visitado', shadow: 'none' },
            ].map(l => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: l.color, boxShadow: l.shadow }} />
                <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', fontFamily: 'Inter, sans-serif' }}>{l.label}</span>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress bar */}
      <div style={{ height: 2, background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          animate={{ width: `${progress * 100}%` }}
          style={{ height: '100%', background: 'linear-gradient(90deg, #59c383, #E95D35)', borderRadius: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Controls */}
      <div style={{
        padding: '0.875rem 1.25rem',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.75rem',
        flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {/* Play/Pause */}
          <button
            onClick={() => {
              if (currentStep >= DFS_STEPS.length - 1) { setCurrentStep(0); setPlaying(true) }
              else if (currentStep < 0) { setCurrentStep(0); setPlaying(false) }
              else setPlaying(v => !v)
            }}
            style={{
              padding: '0.55rem 1.1rem',
              background: '#E95D35',
              color: '#fff',
              border: 'none',
              borderRadius: 3,
              fontSize: '0.75rem',
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.04em',
            }}
          >
            {playing ? '⏸' : currentStep >= DFS_STEPS.length - 1 ? '↺ Reiniciar' : currentStep < 0 ? '▶ Iniciar DFS' : '▶ Continuar'}
          </button>

          {/* Step left */}
          <button
            onClick={() => setCurrentStep(s => Math.max(0, s - 1))}
            disabled={currentStep <= 0}
            style={{
              padding: '0.55rem 0.8rem',
              background: 'transparent',
              color: currentStep <= 0 ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.6)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 3,
              fontSize: '0.8rem',
              cursor: currentStep <= 0 ? 'default' : 'pointer',
              fontFamily: 'Inter, sans-serif',
            }}
          >←</button>

          {/* Step right */}
          <button
            onClick={() => setCurrentStep(s => Math.min(DFS_STEPS.length - 1, s + 1))}
            disabled={currentStep >= DFS_STEPS.length - 1}
            style={{
              padding: '0.55rem 0.8rem',
              background: 'transparent',
              color: currentStep >= DFS_STEPS.length - 1 ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.6)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 3,
              fontSize: '0.8rem',
              cursor: currentStep >= DFS_STEPS.length - 1 ? 'default' : 'pointer',
              fontFamily: 'Inter, sans-serif',
            }}
          >→</button>

          {/* Reset */}
          <button
            onClick={() => { setCurrentStep(-1); setPlaying(false) }}
            style={{
              padding: '0.55rem 0.8rem',
              background: 'transparent',
              color: 'rgba(255,255,255,0.3)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 3,
              fontSize: '0.75rem',
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
            }}
          >↺</button>
        </div>

        <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.28)', fontFamily: 'Inter, sans-serif', letterSpacing: '0.04em' }}>
          {currentStep < 0 ? 'DFS — Búsqueda en profundidad' : `Paso ${currentStep + 1} / ${DFS_STEPS.length}`}
        </span>
      </div>
    </div>
  )
}
