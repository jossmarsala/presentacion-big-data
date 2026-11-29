import { motion } from 'framer-motion'

interface CicloEquipoDiagramProps {
  className?: string
}

export default function CicloEquipoDiagram({ className = '' }: CicloEquipoDiagramProps) {
  const stages = [
    {
      title: 'Planificar',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
      position: 'top-0 left-1/2 -translate-x-1/2',
      isWhite: true,
    },
    {
      title: 'Construir',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
      position: 'right-2 sm:right-6 top-1/2 -translate-y-1/2',
      isWhite: false,
    },
    {
      title: 'Revisar',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
      position: 'bottom-0 left-1/2 -translate-x-1/2',
      isWhite: true,
    },
    {
      title: 'Ajustar',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150',
      position: 'left-2 sm:left-6 top-1/2 -translate-y-1/2',
      isWhite: false,
    },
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

      <div className="relative w-full max-w-xl h-48 flex items-center justify-center">
        {/* Slowly Rotating Concentric Orbital Rings */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        >
          {/* Inner ring */}
          <div className="w-28 h-28 rounded-full border border-dashed border-white/20" />
          {/* Outer ring */}
          <div className="absolute w-44 h-44 rounded-full border border-white/15" />
          {/* Subtle axis ticks */}
          <div className="absolute w-44 h-[1px] bg-white/10" />
          <div className="absolute h-44 w-[1px] bg-white/10" />
        </motion.div>

        {/* Central Core Emblem */}
        <div className="w-6 h-6 rounded-full bg-white/10 border border-white/30 flex items-center justify-center z-0">
          <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
        </div>

        {/* 4 Stable Non-Rotating Stage Cards */}
        {stages.map((stage) => {
          const isWhite = stage.isWhite

          return (
            <div
              key={stage.title}
              className={`absolute ${stage.position} z-10 flex items-center gap-2.5 rounded-xl shadow-lg transition-all ${
                isWhite
                  ? 'bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.25)] font-bold'
                  : 'bg-[#0E0E0E] text-white border border-white/20 font-semibold'
              }`}
              style={{ padding: '10px 20px' }}
            >
              <div
                className={`w-7 h-7 rounded-full overflow-hidden shrink-0 border-1.5 ${
                  isWhite ? 'border-black' : 'border-white'
                }`}
              >
                <img
                  src={stage.avatar}
                  alt=""
                  className="w-full h-full object-cover filter grayscale contrast-125"
                />
              </div>
              <span style={{ fontSize: '13px' }} className="font-sans">
                {stage.title}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
