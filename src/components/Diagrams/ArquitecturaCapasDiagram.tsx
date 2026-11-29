import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

interface ArquitecturaCapasDiagramProps {
  className?: string
}

export default function ArquitecturaCapasDiagram({ className = '' }: ArquitecturaCapasDiagramProps) {
  const layers = [
    { title: 'Controladores', level: '01', isWhite: true },
    { title: 'Servicios', level: '02', isWhite: false },
    { title: 'Dominio', level: '03', isWhite: true },
    { title: 'Persistencia', level: '04', isWhite: false },
  ]

  return (
    <div
      className={`relative w-full h-full min-h-[190px] bg-[#000000] border border-white/10 rounded-lg overflow-hidden flex items-center justify-center px-4 py-3 sm:px-6 sm:py-4 select-none ${className}`}
    >
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative w-full max-w-xl flex items-stretch gap-3 sm:gap-4 z-10">
        {/* Looping Downward Signal Rail (separated from layer plates) */}
        <div className="relative w-3 hidden sm:flex justify-center py-2 shrink-0">
          <div className="relative w-[1.5px] h-full bg-white/15">
            <motion.div
              className="w-2 h-6 -left-[3px] relative rounded-full bg-gradient-to-b from-white to-transparent shadow-[0_0_8px_white]"
              animate={{ top: ['0%', '82%'] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center">
          {layers.map((layer, idx) => {
            const isLast = idx === layers.length - 1
            const isWhite = layer.isWhite

            return (
              <div key={layer.title} className="w-full flex flex-col items-center">
                {/* Layer Plate */}
                <motion.div
                  className={`w-full flex items-center justify-between px-5 py-1.5 sm:py-2 rounded-xl transition-all shadow-md ${
                    isWhite
                      ? 'bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.2)]'
                      : 'bg-[#0E0E0E] text-white border border-white/20'
                  }`}
                  initial={{ opacity: 0, y: -12 * (4 - idx) }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.12,
                    ease: 'easeOut',
                  }}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                        isWhite ? 'bg-black text-white' : 'bg-white/10 text-white'
                      }`}
                    >
                      {layer.level}
                    </span>
                    <span className="text-xs sm:text-sm font-sans font-bold tracking-wide">
                      {layer.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        isWhite ? 'bg-black/40' : 'bg-white/40'
                      }`}
                    />
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        isWhite ? 'bg-black/40' : 'bg-white/40'
                      }`}
                    />
                  </div>
                </motion.div>

                {/* Connecting Downward Arrow */}
                {!isLast && (
                  <div className="py-0.5">
                    <ChevronDown className="w-3.5 h-3.5 text-white/50" strokeWidth={1.5} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
