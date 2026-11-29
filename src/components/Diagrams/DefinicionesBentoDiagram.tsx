import { motion } from 'framer-motion'
import { Globe, Shield, FileText, Bell, Hash, Percent } from 'lucide-react'

interface DefinicionesBentoDiagramProps {
  className?: string
}

export default function DefinicionesBentoDiagram({ className = '' }: DefinicionesBentoDiagramProps) {
  const cards = [
    { title: 'Webapp', icon: Globe, solidWhite: true },
    { title: 'Moderación', icon: Shield, solidWhite: false },
    { title: '12 Preguntas', icon: FileText, solidWhite: false },
    { title: 'Citaciones', icon: Bell, solidWhite: false },
    { title: 'Tope 1945', icon: Hash, solidWhite: true },
    { title: '50% OFF Sábado', icon: Percent, solidWhite: false },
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

      <div className="relative w-full max-w-4xl grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 z-10">
        {cards.map((card, idx) => {
          const Icon = card.icon
          const isWhite = card.solidWhite

          return (
            <motion.div
              key={card.title}
              className={`group relative flex flex-col items-center justify-center h-36 sm:h-44 p-6 rounded-2xl transition-all duration-300 cursor-default overflow-hidden ${
                isWhite
                  ? 'bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.35)]'
                  : 'bg-[#0A0A0A] text-white border border-white/20 hover:border-white/50 shadow-md'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: 'easeOut',
              }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              {/* Corner status dot */}
              <div
                className={`absolute top-4 right-4 w-2 h-2 rounded-full ${
                  isWhite ? 'bg-black/30' : 'bg-white/30'
                }`}
              />

              {/* Icon Container */}
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-300 ${
                  isWhite
                    ? 'bg-black/5 text-black'
                    : 'bg-white/5 border border-white/15 text-white'
                }`}
              >
                <Icon className="w-7 h-7 stroke-[1.5]" />
              </div>

              {/* Exact Label */}
              <span
                className={`text-sm sm:text-base font-sans tracking-wide text-center font-bold ${
                  isWhite ? 'text-black' : 'text-white'
                }`}
              >
                {card.title}
              </span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
