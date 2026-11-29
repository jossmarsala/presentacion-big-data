import { motion } from 'framer-motion'
import { FileText, Users, Sliders } from 'lucide-react'

interface FlujoRelevamientoDiagramProps {
  className?: string
}

export default function FlujoRelevamientoDiagram({ className = '' }: FlujoRelevamientoDiagramProps) {
  return (
    <div
      className={`relative w-full h-full min-h-[180px] bg-[#000000] border border-white/10 rounded-lg overflow-hidden flex items-center justify-center p-6 select-none ${className}`}
    >
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative w-full max-w-3xl h-full flex items-center justify-between px-4 sm:px-10">
        {/* Connecting SVG Line */}
        <svg
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-8 pointer-events-none"
          viewBox="0 0 600 32"
          preserveAspectRatio="none"
        >
          {/* Base dashed line */}
          <line
            x1="80"
            y1="16"
            x2="520"
            y2="16"
            stroke="#262626"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Animated line drawing left to right */}
          <motion.line
            x1="80"
            y1="16"
            x2="520"
            y2="16"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0, 1] }}
            transition={{
              duration: 2.8,
              ease: 'easeInOut',
              repeat: Infinity,
              repeatDelay: 1.2,
            }}
          />

          {/* Traveling subtle pulse packet */}
          <motion.circle
            r="3.5"
            fill="#FFFFFF"
            initial={{ cx: 80, cy: 16, opacity: 0 }}
            animate={{
              cx: [80, 300, 520],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2.8,
              ease: 'easeInOut',
              repeat: Infinity,
              repeatDelay: 1.2,
            }}
          />
        </svg>

        {/* 1. Node: 01 Propuesta */}
        <motion.div
          className="relative z-10 flex flex-col items-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-14 h-14 rounded-2xl bg-[#0A0A0A] border border-white/20 flex items-center justify-center shadow-lg relative group">
            <FileText className="w-6 h-6 text-white/90" strokeWidth={1.25} />
          </div>
          <div className="mt-3 rounded-full bg-white/10 border border-white/20 font-mono font-medium text-white whitespace-nowrap" style={{ padding: '8px 20px', fontSize: '13px' }}>
            01 Propuesta
          </div>
        </motion.div>

        {/* 2. Node: 02 Entrevista (with orbiting stock avatar) */}
        <motion.div
          className="relative z-10 flex flex-col items-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="relative flex items-center justify-center">
            {/* Concentric orbit ring */}
            <div className="absolute w-24 h-24 rounded-full border border-dashed border-white/20 pointer-events-none" />

            {/* Orbiting Avatar */}
            <motion.div
              className="absolute w-24 h-24 pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            >
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full border-1.5 border-white overflow-hidden shadow-md bg-black">
                <img
                  src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150"
                  alt=""
                  className="w-full h-full object-cover filter grayscale contrast-125"
                />
              </div>
            </motion.div>

            {/* Node Box */}
            <div className="w-14 h-14 rounded-2xl bg-[#0A0A0A] border border-white/30 flex items-center justify-center shadow-lg relative">
              <Users className="w-6 h-6 text-white" strokeWidth={1.25} />
            </div>
          </div>
          <div className="mt-3 rounded-full bg-white/10 border border-white/20 font-mono font-medium text-white whitespace-nowrap" style={{ padding: '8px 20px', fontSize: '13px' }}>
            02 Entrevista
          </div>
        </motion.div>

        {/* 3. Node: 03 Reglas (Solid White Card for high contrast & completion) */}
        <motion.div
          className="relative z-10 flex flex-col items-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <motion.div
            className="w-14 h-14 rounded-2xl bg-white text-black flex items-center justify-center shadow-[0_0_24px_rgba(255,255,255,0.3)] relative"
            animate={{
              scale: [1, 1.06, 1],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              repeatDelay: 1.2,
              delay: 2.4,
            }}
          >
            <Sliders className="w-6 h-6 text-black" strokeWidth={1.5} />
          </motion.div>
          <div className="mt-3 rounded-full bg-white text-black font-mono font-bold whitespace-nowrap shadow-md" style={{ padding: '8px 20px', fontSize: '13px' }}>
            03 Reglas
          </div>
        </motion.div>
      </div>
    </div>
  )
}
