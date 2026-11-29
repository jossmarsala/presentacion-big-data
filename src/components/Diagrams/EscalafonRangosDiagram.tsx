import { motion } from 'framer-motion'
import { LockOpen } from 'lucide-react'

interface EscalafonRangosDiagramProps {
  className?: string
}

export default function EscalafonRangosDiagram({ className = '' }: EscalafonRangosDiagramProps) {
  // 7 levels ascending from bottom (level 0) to top (level 6)
  const steps = [
    { level: 0, label: '0 pts', isMilestone: false, hasLock: false, solidWhite: false, widthPercent: 30 },
    { level: 1, label: '', isMilestone: false, hasLock: false, solidWhite: false, widthPercent: 40 },
    { level: 2, label: '', isMilestone: false, hasLock: false, solidWhite: false, widthPercent: 50 },
    { level: 3, label: '1000 pts · Debates', isMilestone: true, hasLock: true, solidWhite: true, widthPercent: 62 },
    { level: 4, label: '', isMilestone: false, hasLock: false, solidWhite: false, widthPercent: 72 },
    { level: 5, label: '1939 pts', isMilestone: true, hasLock: false, solidWhite: false, widthPercent: 82 },
    { level: 6, label: '>2000 pts · Jurado', isMilestone: true, hasLock: true, solidWhite: true, widthPercent: 94 },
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

      <div className="relative w-full max-w-3xl h-[300px] flex flex-col justify-between py-2 z-10">
        {/* Subtle vertical spine guide */}
        <div className="absolute left-4 top-2 bottom-2 w-[1.5px] bg-white/10" />

        {/* 7 ascending stepped tiers */}
        <div className="flex flex-col-reverse justify-between h-full relative">
          {steps.map((step, idx) => {
            return (
              <motion.div
                key={step.level}
                className="relative flex items-center"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.12,
                  ease: 'easeOut',
                }}
              >
                {/* Tick dot along the spine */}
                <div
                  className={`w-2.5 h-2.5 rounded-full mr-4 shrink-0 border transition-all ${
                    step.solidWhite
                      ? 'bg-white border-white shadow-[0_0_12px_rgba(255,255,255,0.6)]'
                      : step.isMilestone
                      ? 'bg-white/60 border-white'
                      : 'bg-black border-white/20'
                  }`}
                />

                {/* Horizontal Architectural Bar */}
                <div className="flex-1 flex items-center gap-4">
                  <motion.div
                    className={`h-3 rounded-full transition-all ${
                      step.solidWhite
                        ? 'bg-gradient-to-r from-white to-white/70 shadow-[0_0_12px_rgba(255,255,255,0.2)]'
                        : step.isMilestone
                        ? 'bg-gradient-to-r from-white/60 to-white/20'
                        : 'bg-gradient-to-r from-white/20 to-white/5'
                    }`}
                    style={{ width: `${step.widthPercent}%` }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    style-origin="left"
                    transition={{ duration: 0.6, delay: idx * 0.12 }}
                  />

                  {/* High-Contrast Badges & Unlocking Candados */}
                  {step.label && (
                    <motion.div
                      className={`flex items-center gap-3 rounded-2xl shrink-0 ${
                        step.solidWhite
                          ? 'bg-white text-black font-bold shadow-[0_0_16px_rgba(255,255,255,0.3)]'
                          : 'bg-[#111111] border border-white/20 text-white font-medium'
                      }`}
                      style={{ padding: '10px 20px' }}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: idx * 0.12 + 0.2 }}
                    >
                      {step.hasLock && (
                        <motion.div
                          initial={{ rotate: -25, scale: 0.8 }}
                          animate={{ rotate: 0, scale: [0.8, 1.25, 1] }}
                          transition={{
                            duration: 0.5,
                            delay: idx * 0.12 + 0.35,
                            type: 'spring',
                            stiffness: 300,
                          }}
                        >
                          <LockOpen
                            className={`w-4 h-4 stroke-[1.5] ${
                              step.solidWhite ? 'text-black' : 'text-white'
                            }`}
                          />
                        </motion.div>
                      )}
                      <span style={{ fontSize: '14px', fontFamily: 'monospace', letterSpacing: '0.03em' }}>
                        {step.label}
                      </span>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
