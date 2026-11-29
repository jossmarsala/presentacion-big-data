import { motion } from 'framer-motion'
import { Smartphone } from 'lucide-react'

interface CarePromptDiagramProps {
  className?: string
}

export default function CarePromptDiagram({ className = '' }: CarePromptDiagramProps) {
  const leftNodes = [
    { key: 'C', title: 'Context' },
    { key: 'A', title: 'Action' },
    { key: 'R', title: 'Result' },
    { key: 'E', title: 'Example' },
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

      <div className="relative w-full max-w-3xl h-full flex items-center justify-between px-4 sm:px-12">
        {/* Left Stacked CARE Nodes */}
        <div className="flex flex-col justify-between h-44 z-10 w-44 shrink-0 py-1">
          {leftNodes.map((node, idx) => (
            <motion.div
              key={node.title}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#0E0E0E] border border-white/20 shadow-md"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <span className="w-6 h-6 rounded-md bg-white text-black font-mono font-bold text-xs flex items-center justify-center shadow-sm">
                {node.key}
              </span>
              <span className="text-sm font-sans tracking-wide text-white font-semibold">
                {node.title}
              </span>
            </motion.div>
          ))}
        </div>

        {/* SVG Converging Bézier Curves */}
        <div className="flex-1 h-44 relative mx-3">
          <svg
            className="w-full h-full"
            viewBox="0 0 300 176"
            preserveAspectRatio="none"
          >
            {[
              { y: 22 },
              { y: 66 },
              { y: 110 },
              { y: 154 },
            ].map((p, idx) => {
              const startX = 0
              const startY = p.y
              const endX = 300
              const endY = 88
              const d = `M ${startX} ${startY} C ${startX + 140} ${startY}, ${endX - 100} ${endY}, ${endX} ${endY}`

              return (
                <g key={idx}>
                  <path
                    d={d}
                    fill="none"
                    stroke="#222222"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.75"
                    initial={{ pathLength: 0, opacity: 0.2 }}
                    animate={{ pathLength: [0, 1], opacity: [0.2, 1, 0.4] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      repeatDelay: 1.2,
                      delay: idx * 0.15,
                      ease: 'easeInOut',
                    }}
                  />
                  <motion.circle
                    r="3.5"
                    fill="#FFFFFF"
                    initial={{ offsetDistance: '0%', opacity: 0 }}
                    animate={{
                      offsetDistance: ['0%', '100%'],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      repeatDelay: 1.2,
                      delay: idx * 0.15,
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
        </div>

        {/* Right Wireframe Mobile Box with Solid White Header */}
        <motion.div
          className="z-10 w-44 h-44 rounded-2xl bg-[#0A0A0A] border-2 border-white/30 flex flex-col justify-between shadow-[0_0_24px_rgba(255,255,255,0.15)] relative overflow-hidden shrink-0"
          animate={{
            borderColor: ['rgba(255,255,255,0.3)', '#FFFFFF', 'rgba(255,255,255,0.3)'],
            boxShadow: [
              '0 0 16px rgba(255,255,255,0.1)',
              '0 0 28px rgba(255,255,255,0.35)',
              '0 0 16px rgba(255,255,255,0.1)',
            ],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            repeatDelay: 1.2,
            delay: 1.5,
          }}
        >
          {/* Solid White Header Bar */}
          <div className="bg-white text-black px-4 py-2.5 flex items-center justify-between">
            <span className="text-xs font-sans font-bold tracking-wider">
              Prototipo
            </span>
            <Smartphone className="w-3.5 h-3.5 text-black" strokeWidth={1.5} />
          </div>

          {/* Wireframe Mock content skeleton */}
          <div className="flex-1 p-3 flex flex-col justify-center gap-2 bg-[#0E0E0E]">
            <div className="w-full h-2 rounded bg-white/20" />
            <div className="w-3/4 h-2 rounded bg-white/10" />
            <div className="grid grid-cols-2 gap-1.5 mt-1">
              <div className="h-9 rounded-lg bg-white/5 border border-white/15" />
              <div className="h-9 rounded-lg bg-white/5 border border-white/15" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
