import { motion } from 'framer-motion'
import { FileText, Code2, CheckCircle2 } from 'lucide-react'

interface CicloValidacionDiagramProps {
  className?: string
}

export default function CicloValidacionDiagram({ className = '' }: CicloValidacionDiagramProps) {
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
        {/* SVG Orbital Track & Rotating Arc */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 576 192"
        >
          {/* Base ellipse */}
          <ellipse
            cx="288"
            cy="96"
            rx="190"
            ry="68"
            fill="none"
            stroke="#262626"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />

          {/* Rotating bright pulse along the ellipse */}
          <motion.ellipse
            cx="288"
            cy="96"
            rx="190"
            ry="68"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeDasharray="90 400"
            animate={{ strokeDashoffset: [0, -490] }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </svg>

        {/* 1. Top: Requerimiento */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-xl bg-[#0E0E0E] border border-white/20 shadow-md z-10" style={{ padding: '10px 20px' }}>
          <FileText className="w-4 h-4 text-white" strokeWidth={1.25} />
          <span className="font-sans font-semibold text-white" style={{ fontSize: '13px' }}>
            Requerimiento
          </span>
        </div>

        {/* 2. Right: Prototipo */}
        <div className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 flex items-center gap-2 rounded-xl bg-[#0E0E0E] border border-white/20 shadow-md z-10" style={{ padding: '10px 20px' }}>
          <Code2 className="w-4 h-4 text-white" strokeWidth={1.25} />
          <span className="font-sans font-semibold text-white" style={{ fontSize: '13px' }}>
            Prototipo
          </span>
        </div>

        {/* 3. Bottom: Feedback (with circular stock avatar) */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-2.5 rounded-xl bg-[#0E0E0E] border border-white/30 shadow-md z-10" style={{ padding: '10px 20px' }}>
          <div className="w-6 h-6 rounded-full overflow-hidden border-1.5 border-white shrink-0">
            <img
              src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150"
              alt=""
              className="w-full h-full object-cover filter grayscale contrast-125"
            />
          </div>
          <span className="font-sans font-bold text-white" style={{ fontSize: '13px' }}>
            Feedback
          </span>
        </div>

        {/* 4. Left: Aprobado (SOLID WHITE PILL with checkmark) */}
        <div className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 flex items-center gap-2 rounded-xl bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.3)] z-10" style={{ padding: '10px 22px' }}>
          <CheckCircle2 className="w-4 h-4 text-black stroke-[1.5]" />
          <span className="font-sans font-bold" style={{ fontSize: '13px' }}>
            Aprobado
          </span>
        </div>

        {/* Central Core Emblem */}
        <div className="w-5 h-5 rounded-full bg-white/10 border border-white/30 flex items-center justify-center z-0">
          <div className="w-2 h-2 rounded-full bg-white" />
        </div>
      </div>
    </div>
  )
}
