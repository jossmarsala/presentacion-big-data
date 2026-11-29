import { motion } from 'framer-motion'
import { GitBranch, Kanban, MessageSquare, Terminal } from 'lucide-react'

interface HitosHerramientasDiagramProps {
  className?: string
}

export default function HitosHerramientasDiagram({ className = '' }: HitosHerramientasDiagramProps) {
  const milestones = [
    { title: 'Relevamiento', isWhite: false },
    { title: 'v1–v4', isWhite: false },
    { title: 'Validación', isWhite: false },
    { title: 'UML / Defensa', isWhite: true },
  ]

  const tools = [
    { icon: GitBranch, isWhite: false },
    { icon: Kanban, isWhite: true },
    { icon: MessageSquare, isWhite: false },
    { icon: Terminal, isWhite: true },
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

      <div className="relative w-full max-w-3xl flex flex-col justify-between h-72 z-10">
        {/* Top Half: 4 Connected Milestones */}
        <div className="relative flex flex-col justify-center">
          <div className="relative flex items-center justify-between px-6 sm:px-12">
            {/* SVG Connecting Track */}
            <svg
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-8 pointer-events-none"
              viewBox="0 0 600 32"
              preserveAspectRatio="none"
            >
              <line
                x1="40"
                y1="16"
                x2="560"
                y2="16"
                stroke="#2A2A2A"
                strokeWidth="2"
              />
              <motion.line
                x1="40"
                y1="16"
                x2="560"
                y2="16"
                stroke="#FFFFFF"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.2, ease: 'easeInOut' }}
              />
            </svg>

            {milestones.map((m, idx) => {
              const isWhite = m.isWhite

              return (
                <div key={m.title} className="relative z-10 flex flex-col items-center">
                  <motion.div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold text-xs transition-all ${
                      isWhite
                        ? 'bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.4)]'
                        : 'bg-[#0E0E0E] text-white border-2 border-white/30 shadow-md'
                    }`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: idx * 0.4, duration: 0.4, type: 'spring' }}
                  >
                    <div
                      className={`w-2.5 h-2.5 rounded-full ${isWhite ? 'bg-black' : 'bg-white'}`}
                    />
                  </motion.div>

                  <span
                    className={`mt-2.5 rounded-full font-mono font-semibold whitespace-nowrap shadow-sm ${
                      isWhite
                        ? 'bg-white text-black shadow-[0_0_16px_rgba(255,255,255,0.3)]'
                        : 'bg-white/10 text-white/90 border border-white/20'
                    }`}
                    style={{ padding: '8px 18px', fontSize: '13px', letterSpacing: '0.03em' }}
                  >
                    {m.title}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Middle Divider with Stack de Gestión Tag */}
        <div className="w-full flex items-center gap-4 my-2">
          <div className="h-[1.5px] flex-1 bg-white/15" />
          <div className="px-5 py-2 rounded-full bg-white/10 border border-white/25 text-xs font-mono font-bold text-white tracking-widest uppercase">
            Stack de Gestión
          </div>
          <div className="h-[1.5px] flex-1 bg-white/15" />
        </div>

        {/* Bottom Half: 4 Substantial Tool Cards */}
        <div className="grid grid-cols-4 gap-4">
          {tools.map((item, idx) => {
            const Icon = item.icon
            const isWhite = item.isWhite

            return (
              <motion.div
                key={idx}
                className={`h-24 sm:h-28 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-md ${
                  isWhite
                    ? 'bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.2)]'
                    : 'bg-[#0E0E0E] text-white border border-white/20 hover:border-white/40'
                }`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 + idx * 0.15, duration: 0.45 }}
              >
                <Icon className="w-8 h-8 stroke-[1.5]" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
