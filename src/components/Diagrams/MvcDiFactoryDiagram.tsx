import { motion } from 'framer-motion'
import { Layers, Cpu, Box } from 'lucide-react'

interface MvcDiFactoryDiagramProps {
  className?: string
}

export default function MvcDiFactoryDiagram({ className = '' }: MvcDiFactoryDiagramProps) {
  const branches = [
    { y: 35, delay: 0 },
    { y: 75, delay: 0.1 },
    { y: 115, delay: 0.2 },
    { y: 155, delay: 0.3 },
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

      <div className="relative w-full max-w-4xl h-72 flex items-center justify-between px-6 sm:px-12 z-10">
        {/* Left Section: AppConfig (DI) -> MVC */}
        <div className="flex flex-col items-center gap-5 w-56 shrink-0">
          {/* Top Node: AppConfig (DI) - SOLID WHITE */}
          <motion.div
            className="w-full flex items-center justify-center gap-3 px-5 py-3 rounded-2xl bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.3)]"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Cpu className="w-5 h-5 text-black stroke-[1.5]" />
            <span className="text-xs sm:text-sm font-sans font-bold tracking-wide">
              AppConfig (DI)
            </span>
          </motion.div>

          {/* SVG Connector with Injection Pulses */}
          <div className="relative w-full h-12 flex items-center justify-center">
            <svg className="w-6 h-full" viewBox="0 0 24 48">
              <line
                x1="12"
                y1="0"
                x2="12"
                y2="48"
                stroke="#2A2A2A"
                strokeWidth="2"
              />
              <motion.circle
                r="3.5"
                fill="#FFFFFF"
                initial={{ cy: 0, opacity: 0 }}
                animate={{ cy: [0, 48], opacity: [0, 1, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                cx="12"
              />
            </svg>
          </div>

          {/* Bottom Node: MVC */}
          <motion.div
            className="w-full flex items-center justify-center gap-3 px-5 py-3 rounded-2xl bg-[#0E0E0E] text-white border-2 border-white/20 shadow-md"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Layers className="w-5 h-5 text-white stroke-[1.5]" />
            <span className="text-xs sm:text-sm font-sans font-bold tracking-wide">
              MVC
            </span>
          </motion.div>
        </div>

        {/* Center Vertical Divider */}
        <div className="h-56 w-[1.5px] bg-white/10 hidden md:block mx-4" />

        {/* Right Section: DinamicaFactory -> 4 Dinámicas (Fan-out) */}
        <div className="relative flex items-center h-56 flex-1 max-w-md ml-4 sm:ml-8">
          {/* DinamicaFactory Node - SOLID WHITE */}
          <motion.div
            className="z-10 flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.3)] shrink-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Box className="w-5 h-5 text-black stroke-[1.5]" />
            <span className="text-xs sm:text-sm font-sans font-bold tracking-wide whitespace-nowrap">
              DinamicaFactory
            </span>
          </motion.div>

          {/* SVG Bézier Fan-out Branches */}
          <div className="flex-1 h-full relative">
            <svg
              className="w-full h-full"
              viewBox="0 0 200 190"
              preserveAspectRatio="none"
            >
              {branches.map((branch, i) => {
                const startX = 0
                const startY = 95
                const endX = 180
                const endY = branch.y
                const d = `M ${startX} ${startY} C ${startX + 60} ${startY}, ${endX - 40} ${endY}, ${endX} ${endY}`

                return (
                  <g key={i}>
                    <path
                      d={d}
                      fill="none"
                      stroke="#222222"
                      strokeWidth="1.5"
                    />
                    <motion.path
                      d={d}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.75"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: [0, 1] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        repeatDelay: 1.2,
                        delay: branch.delay + 0.4,
                        ease: 'easeInOut',
                      }}
                    />
                    <circle cx={endX} cy={endY} r="4" fill="#FFFFFF" />
                  </g>
                )
              })}
            </svg>

            {/* Terminal Label: 4 Dinámicas */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center">
              <span className="text-xs font-mono font-bold text-white tracking-wider whitespace-nowrap bg-black/90 px-4 py-2 rounded-xl border border-white/30 shadow-lg">
                4 Dinámicas
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
