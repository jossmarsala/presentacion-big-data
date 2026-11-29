import { motion } from 'framer-motion'
import { Filter, GitCommit, Route } from 'lucide-react'

interface EmbudoAnalisisDiagramProps {
  className?: string
}

export default function EmbudoAnalisisDiagram({ className = '' }: EmbudoAnalisisDiagramProps) {
  const stages = [
    { num: '01', title: 'Requerimientos', icon: Filter, isWhite: false },
    { num: '02', title: 'Casos y Actividades', icon: GitCommit, isWhite: false },
    { num: '03', title: 'Flujos y Journey', icon: Route, isWhite: true },
  ]

  // Flowing particles
  const particles = [
    { startY: 30, endY: 88, delay: 0, duration: 3.0 },
    { startY: 60, endY: 88, delay: 0.7, duration: 2.8 },
    { startY: 88, endY: 88, delay: 1.4, duration: 3.2 },
    { startY: 116, endY: 88, delay: 2.1, duration: 2.9 },
    { startY: 146, endY: 88, delay: 2.8, duration: 3.1 },
  ]

  return (
    <div
      className={`relative w-full h-full min-h-[190px] bg-[#000000] border border-white/10 rounded-lg overflow-hidden flex items-center justify-center p-6 select-none ${className}`}
    >
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative w-full max-w-3xl h-full flex items-center justify-center">
        {/* SVG Funnel Geometry and Flowing Particles */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 700 176"
          preserveAspectRatio="none"
        >
          {/* Top funnel border */}
          <line
            x1="40"
            y1="20"
            x2="660"
            y2="65"
            stroke="#333333"
            strokeWidth="1.5"
          />
          {/* Bottom funnel border */}
          <line
            x1="40"
            y1="156"
            x2="660"
            y2="111"
            stroke="#333333"
            strokeWidth="1.5"
          />

          {/* Central axis */}
          <line
            x1="40"
            y1="88"
            x2="660"
            y2="88"
            stroke="#222222"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Streaming particles traveling into the final stage */}
          {particles.map((p, i) => (
            <motion.circle
              key={i}
              r="3"
              fill="#FFFFFF"
              initial={{ cx: 40, cy: p.startY, opacity: 0 }}
              animate={{
                cx: [40, 260, 480, 660],
                cy: [p.startY, (p.startY + p.endY) / 2, p.endY, 88],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: 'easeInOut',
              }}
            />
          ))}
        </svg>

        {/* 3 Stage Cards */}
        <div className="relative z-10 w-full flex items-center justify-between px-4 sm:px-10 gap-4">
          {stages.map((stage, idx) => {
            const Icon = stage.icon
            const isWhite = stage.isWhite

            return (
              <motion.div
                key={stage.title}
                className={`flex flex-col items-center justify-center px-4 py-3 sm:px-6 sm:py-4 rounded-2xl transition-all ${
                  isWhite
                    ? 'bg-white text-black shadow-[0_0_28px_rgba(255,255,255,0.3)] min-w-[170px]'
                    : 'bg-[#0E0E0E] text-white border border-white/20 shadow-md min-w-[150px]'
                }`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.18 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      isWhite
                        ? 'bg-black/10 text-black'
                        : 'bg-white/10 text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                      isWhite
                        ? 'bg-black text-white'
                        : 'bg-white/15 text-white'
                    }`}
                  >
                    {stage.num}
                  </span>
                </div>

                <span
                  className={`text-xs sm:text-sm font-sans font-bold text-center tracking-wide whitespace-nowrap ${
                    isWhite ? 'text-black' : 'text-white'
                  }`}
                >
                  {stage.title}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
