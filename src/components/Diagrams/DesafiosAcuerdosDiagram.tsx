import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

interface DesafiosAcuerdosDiagramProps {
  className?: string
}

export default function DesafiosAcuerdosDiagram({ className = '' }: DesafiosAcuerdosDiagramProps) {
  const rows = [
    { id: 1, y: 35 },
    { id: 2, y: 105 },
    { id: 3, y: 175 },
  ]

  return (
    <div
      className={`relative w-full h-full min-h-[340px] bg-[#000000] rounded-lg overflow-hidden flex items-center justify-center p-6 sm:p-10 select-none ${className}`}
    >
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative w-full max-w-3xl h-72 flex flex-col justify-between z-10">
        {/* Column Headers */}
        <div className="flex items-center justify-between px-6 sm:px-10">
          <div className="rounded-full bg-white/10 border border-white/20 font-mono font-bold text-white uppercase" style={{ padding: '10px 24px', fontSize: '13px', letterSpacing: '0.08em' }}>
            Desafíos
          </div>
          <div className="rounded-full bg-white text-black font-mono font-bold uppercase shadow-[0_0_16px_rgba(255,255,255,0.3)]" style={{ padding: '10px 24px', fontSize: '13px', letterSpacing: '0.08em' }}>
            Acuerdos
          </div>
        </div>

        {/* Rows and Bézier connectors */}
        <div className="relative flex-1 flex flex-col justify-around py-2">
          {/* SVG Bézier connecting lines */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 600 210"
            preserveAspectRatio="none"
          >
            {rows.map((row, idx) => {
              const startX = 80
              const startY = row.y
              const endX = 520
              const endY = row.y
              const d = `M ${startX} ${startY} C ${startX + 180} ${startY}, ${endX - 180} ${endY}, ${endX} ${endY}`

              return (
                <g key={row.id}>
                  {/* Faint base line */}
                  <path
                    d={d}
                    fill="none"
                    stroke="#222222"
                    strokeWidth="1.75"
                    strokeDasharray="5 5"
                  />
                  {/* Progressive animated line */}
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    initial={{ pathLength: 0, opacity: 0.3 }}
                    animate={{
                      pathLength: [0, 1],
                      opacity: [0.3, 1, 0.4],
                    }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      repeatDelay: 1.2,
                      delay: idx * 0.35,
                      ease: 'easeInOut',
                    }}
                  />
                  {/* Traveling spark packet */}
                  <motion.circle
                    r="4"
                    fill="#FFFFFF"
                    initial={{ offsetDistance: '0%', opacity: 0 }}
                    animate={{
                      offsetDistance: ['0%', '100%'],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      repeatDelay: 1.2,
                      delay: idx * 0.35,
                      ease: 'easeInOut',
                    }}
                    style={{
                      offsetPath: `path('${d}')`,
                    }}
                  />
                </g>
              )
            })}
          </svg>

          {/* 3 Pairs of Substantial Cards */}
          {rows.map((row, idx) => (
            <div key={row.id} className="flex items-center justify-between px-6 sm:px-10 z-10">
              {/* Left Alert Node (dark refined card) */}
              <motion.div
                className="w-14 h-14 rounded-2xl bg-[#0E0E0E] border-2 border-white/20 flex items-center justify-center shadow-md"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.15 }}
              >
                <AlertCircle className="w-6 h-6 text-neutral-400 stroke-[1.5]" />
              </motion.div>

              {/* Right Resolved Node (SOLID WHITE CARD) */}
              <motion.div
                className="w-14 h-14 rounded-2xl bg-white text-black flex items-center justify-center shadow-[0_0_24px_rgba(255,255,255,0.3)]"
                initial={{ opacity: 0, x: 16 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  delay: 1.2 + idx * 0.35,
                }}
              >
                <CheckCircle2 className="w-6 h-6 text-black stroke-[2]" />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
