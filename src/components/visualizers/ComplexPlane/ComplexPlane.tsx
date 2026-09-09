import { useRef, useEffect, useState } from 'react'

const W = 480
const H = 480
const CX = W / 2
const CY = H / 2
const SCALE = 80

interface Point { x: number; y: number }

function toCanvas(re: number, im: number): Point {
  return { x: CX + re * SCALE, y: CY - im * SCALE }
}

export default function ComplexPlane() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animRef = useRef<number>(0)
  const timeRef = useRef(0)
  const [playing, setPlaying] = useState(false)
  const [t, setT] = useState(0)
  const [z0, setZ0] = useState({ re: 0.5, im: 0.5 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    draw(ctx, t)
  }, [t, z0])

  function draw(ctx: CanvasRenderingContext2D, time: number) {
    ctx.clearRect(0, 0, W, H)

    // Dark background
    ctx.fillStyle = '#0F0F11'
    ctx.fillRect(0, 0, W, H)

    // Faint grid — thin
    ctx.strokeStyle = 'rgba(255,255,255,0.04)'
    ctx.lineWidth = 1
    for (let i = -5; i <= 5; i++) {
      const x = CX + i * SCALE
      const y = CY - i * SCALE
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke()
    }

    // Axes — slightly brighter
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'
    ctx.lineWidth = 1.5
    ctx.beginPath(); ctx.moveTo(0, CY); ctx.lineTo(W, CY); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(CX, 0); ctx.lineTo(CX, H); ctx.stroke()

    // Axis arrow heads
    ctx.fillStyle = 'rgba(255,255,255,0.18)'
    ctx.beginPath(); ctx.moveTo(W - 2, CY); ctx.lineTo(W - 10, CY - 5); ctx.lineTo(W - 10, CY + 5); ctx.fill()
    ctx.beginPath(); ctx.moveTo(CX, 2); ctx.lineTo(CX - 5, 10); ctx.lineTo(CX + 5, 10); ctx.fill()

    // Axis labels
    ctx.fillStyle = 'rgba(255,255,255,0.25)'
    ctx.font = '11px Inter, sans-serif'
    ctx.fillText('Re', W - 22, CY - 9)
    ctx.fillText('Im', CX + 8, 16)

    // Tick labels — only ±2
    for (const i of [-2, 2]) {
      ctx.fillStyle = 'rgba(255,255,255,0.18)'
      ctx.font = '10px Inter, sans-serif'
      ctx.fillText(String(i), CX + i * SCALE - 4, CY + 14)
      ctx.fillText(i + 'i', CX + 6, CY - i * SCALE + 4)
    }

    // Unit circle — blue dashed glow
    ctx.strokeStyle = 'rgba(89,167,251,0.35)'
    ctx.lineWidth = 1.5
    ctx.setLineDash([5, 4])
    ctx.shadowColor = 'rgba(89,167,251,0.3)'
    ctx.shadowBlur = 6
    ctx.beginPath(); ctx.arc(CX, CY, SCALE, 0, Math.PI * 2); ctx.stroke()
    ctx.setLineDash([])
    ctx.shadowBlur = 0

    const z0re = z0.re
    const z0im = z0.im
    const prod_re = z0re - 2 * z0im
    const prod_im = z0im + 2 * z0re

    // Trail — gradient fade-in
    const TRAIL = 220
    for (let j = 0; j < TRAIL; j++) {
      const tj = time - (TRAIL - j) * 0.028
      const eit_re = Math.cos(tj), eit_im = Math.sin(tj)
      const zre = eit_re + prod_re, zim = eit_im + prod_im
      const p = toCanvas(zre, zim)
      const alpha = j / TRAIL
      ctx.strokeStyle = `rgba(233,93,53,${alpha * 0.7})`
      ctx.lineWidth = alpha * 2 + 0.5
      if (j === 0) {
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
      } else {
        ctx.lineTo(p.x, p.y)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
      }
    }

    // Current z(t) values
    const eit_re = Math.cos(time), eit_im = Math.sin(time)
    const zre = eit_re + prod_re, zim = eit_im + prod_im
    const zp = toCanvas(zre, zim)

    // eⁱᵗ on unit circle
    const unitP = toCanvas(eit_re, eit_im)

    // Radius line to eⁱᵗ
    ctx.strokeStyle = 'rgba(89,167,251,0.4)'
    ctx.lineWidth = 1
    ctx.setLineDash([3, 4])
    ctx.beginPath(); ctx.moveTo(CX, CY); ctx.lineTo(unitP.x, unitP.y); ctx.stroke()
    ctx.setLineDash([])

    // eⁱᵗ dot
    ctx.fillStyle = '#59a7fb'
    ctx.strokeStyle = '#0F0F11'
    ctx.lineWidth = 2
    ctx.shadowColor = 'rgba(89,167,251,0.7)'
    ctx.shadowBlur = 10
    ctx.beginPath(); ctx.arc(unitP.x, unitP.y, 5, 0, Math.PI * 2)
    ctx.fill(); ctx.stroke()
    ctx.shadowBlur = 0

    ctx.fillStyle = 'rgba(89,167,251,0.7)'
    ctx.font = '10px Inter, sans-serif'
    ctx.fillText('eⁱᵗ', unitP.x + 9, unitP.y - 7)

    // Angle arc
    ctx.strokeStyle = 'rgba(247,182,38,0.6)'
    ctx.lineWidth = 1.5
    ctx.beginPath(); ctx.arc(CX, CY, 28, 0, -time, time < 0); ctx.stroke()
    ctx.fillStyle = 'rgba(247,182,38,0.8)'
    ctx.font = 'italic bold 10px Georgia, serif'
    ctx.fillText('t', CX + 32, CY - 10)

    // z₀ dot
    const z0p = toCanvas(z0re, z0im)
    ctx.fillStyle = '#59c383'
    ctx.strokeStyle = '#0F0F11'
    ctx.lineWidth = 2
    ctx.shadowColor = 'rgba(89,195,131,0.5)'
    ctx.shadowBlur = 8
    ctx.beginPath(); ctx.arc(z0p.x, z0p.y, 5, 0, Math.PI * 2)
    ctx.fill(); ctx.stroke()
    ctx.shadowBlur = 0
    ctx.fillStyle = 'rgba(89,195,131,0.75)'
    ctx.font = '10px Inter, sans-serif'
    ctx.fillText('z₀', z0p.x + 8, z0p.y - 6)

    // Main z(t) — orange, prominent
    ctx.fillStyle = '#E95D35'
    ctx.strokeStyle = '#0F0F11'
    ctx.lineWidth = 2.5
    ctx.shadowColor = 'rgba(233,93,53,0.8)'
    ctx.shadowBlur = 16
    ctx.beginPath(); ctx.arc(zp.x, zp.y, 8, 0, Math.PI * 2)
    ctx.fill(); ctx.stroke()
    ctx.shadowBlur = 0
    ctx.fillStyle = '#fff'
    ctx.font = 'bold 11px Inter, sans-serif'
    ctx.fillText('z(t)', zp.x + 12, zp.y - 4)

    // Origin dot
    ctx.fillStyle = 'rgba(255,255,255,0.25)'
    ctx.beginPath(); ctx.arc(CX, CY, 3, 0, Math.PI * 2); ctx.fill()
  }

  useEffect(() => {
    if (!playing) return
    const animate = () => {
      timeRef.current += 0.022
      setT(timeRef.current)
      animRef.current = requestAnimationFrame(animate)
    }
    animRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animRef.current)
  }, [playing])

  const legend = [
    { color: '#E95D35', label: 'z(t)' },
    { color: '#59a7fb', label: 'eⁱᵗ — círculo unitario' },
    { color: '#59c383', label: 'z₀ — condición inicial' },
    { color: '#F7B626', label: 't — ángulo' },
  ]

  return (
    <div className="viz-container" style={{ background: '#0F0F11', border: 'none' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch' }}>
        {/* Canvas */}
        <div style={{ flex: '0 0 auto', position: 'relative' }}>
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            style={{ display: 'block', maxWidth: '100%' }}
          />
        </div>

        {/* Right panel */}
        <div style={{
          flex: '1 1 200px',
          padding: '1.5rem',
          borderLeft: '1px solid rgba(255,255,255,0.07)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          minWidth: 180,
        }}>
          {/* Formula */}
          <div style={{
            padding: '0.875rem 1rem',
            background: 'rgba(233,93,53,0.1)',
            borderLeft: '3px solid #E95D35',
            fontFamily: 'monospace',
            fontSize: '0.9rem',
            color: '#fff',
            lineHeight: 1.6,
          }}>
            z(t) = eⁱᵗ + (1+2i)·z₀
          </div>

          {/* z₀ sliders */}
          <div>
            <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '0.875rem' }}>
              z₀ = {z0.re.toFixed(2)} + {z0.im.toFixed(2)}i
            </div>
            {([['Re(z₀)', 're'], ['Im(z₀)', 'im']] as const).map(([lbl, key]) => (
              <div key={key} style={{ marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                  <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>{lbl}</span>
                  <span style={{ fontSize: '0.7rem', color: '#59c383', fontWeight: 600 }}>{z0[key].toFixed(2)}</span>
                </div>
                <input
                  type="range" min="-1.5" max="1.5" step="0.05"
                  value={z0[key]}
                  onChange={e => setZ0(v => ({ ...v, [key]: parseFloat(e.target.value) }))}
                  style={{ width: '100%', accentColor: '#59c383' }}
                />
              </div>
            ))}
          </div>

          {/* t slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
              <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>t</span>
              <span style={{ fontSize: '0.7rem', color: '#F7B626', fontWeight: 600 }}>{t.toFixed(2)} rad</span>
            </div>
            <input
              type="range" min="0" max="20" step="0.1"
              value={t}
              onChange={e => { setT(parseFloat(e.target.value)); timeRef.current = parseFloat(e.target.value) }}
              style={{ width: '100%', accentColor: '#F7B626' }}
            />
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => setPlaying(v => !v)}
              style={{
                padding: '0.6rem 1.1rem',
                background: playing ? 'rgba(255,255,255,0.08)' : '#E95D35',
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
              {playing ? '⏸' : '▶ Animar'}
            </button>
            <button
              onClick={() => { setT(0); timeRef.current = 0; setPlaying(false) }}
              style={{
                padding: '0.6rem 1rem',
                background: 'transparent',
                color: 'rgba(255,255,255,0.4)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 3,
                fontSize: '0.75rem',
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              ↺
            </button>
          </div>

          {/* Legend */}
          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {legend.map(l => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: l.color, flexShrink: 0, boxShadow: `0 0 6px ${l.color}` }} />
                <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter, sans-serif' }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
