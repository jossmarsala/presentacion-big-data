import { motion } from 'framer-motion'
import { Radio, Layers } from 'lucide-react'

interface ObserverDecoratorDiagramProps {
  className?: string
}

export default function ObserverDecoratorDiagram({ className = '' }: ObserverDecoratorDiagramProps) {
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

      <div className="relative w-full max-w-4xl h-72 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 z-10">
        {/* Left Half: Observer */}
        <div className="relative flex flex-col justify-between p-5 rounded-2xl bg-[#0A0A0A] border border-white/15 shadow-md">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="rounded-full bg-white text-black font-mono font-bold uppercase shadow-sm" style={{ padding: '8px 20px', fontSize: '13px' }}>
              Observer
            </div>
            <Radio className="w-4 h-4 text-neutral-400 stroke-[1.5]" />
          </div>

          {/* Diagram Body */}
          <div className="relative flex-1 flex items-center justify-between px-4 sm:px-6 overflow-hidden">
            {/* Emitter Node: Reputación - SOLID WHITE with centered ripples */}
            <div className="relative flex items-center justify-center ml-2 sm:ml-4">
              {/* Concentric Ripple Waves centered on Reputación */}
              {[1, 2, 3].map((ring) => (
                <motion.div
                  key={ring}
                  className="absolute w-24 h-24 rounded-full border-[1.5px] border-white/50 pointer-events-none"
                  initial={{ opacity: 0, scale: 0.75 }}
                  animate={{
                    opacity: [0, 0.45, 0],
                    scale: [0.75, 1.3, 1.65],
                  }}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    delay: ring * 0.7,
                    ease: 'easeOut',
                  }}
                />
              ))}

              <div
                className="relative z-10 rounded-2xl bg-white text-black font-sans font-bold shadow-[0_0_24px_rgba(255,255,255,0.3)]"
                style={{ padding: '12px 22px', fontSize: '14px' }}
              >
                Reputación
              </div>
            </div>

            {/* Receivers: Alertas & Rangos */}
            <div className="flex flex-col justify-center h-full py-2 z-10 gap-3.5">
              {/* Receiver 1: Alertas */}
              <motion.div
                className="flex items-center gap-2.5 rounded-xl bg-[#0E0E0E] border-2 border-white/20 shadow-md"
                style={{ padding: '10px 20px' }}
                animate={{
                  borderColor: ['rgba(255,255,255,0.2)', '#FFFFFF', 'rgba(255,255,255,0.2)'],
                  boxShadow: [
                    '0 0 0px rgba(255,255,255,0)',
                    '0 0 16px rgba(255,255,255,0.25)',
                    '0 0 0px rgba(255,255,255,0)',
                  ],
                }}
                transition={{ duration: 2.6, repeat: Infinity, delay: 1 }}
              >
                <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_6px_white]" />
                <span className="font-sans font-bold text-white" style={{ fontSize: '13px' }}>
                  Alertas
                </span>
              </motion.div>

              {/* Receiver 2: Rangos */}
              <motion.div
                className="flex items-center gap-2.5 rounded-xl bg-[#0E0E0E] border-2 border-white/20 shadow-md"
                style={{ padding: '10px 20px' }}
                animate={{
                  borderColor: ['rgba(255,255,255,0.2)', '#FFFFFF', 'rgba(255,255,255,0.2)'],
                  boxShadow: [
                    '0 0 0px rgba(255,255,255,0)',
                    '0 0 16px rgba(255,255,255,0.25)',
                    '0 0 0px rgba(255,255,255,0)',
                  ],
                }}
                transition={{ duration: 2.6, repeat: Infinity, delay: 1.6 }}
              >
                <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_6px_white]" />
                <span className="font-sans font-bold text-white" style={{ fontSize: '13px' }}>
                  Rangos
                </span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Right Half: Decorator */}
        <div className="relative flex flex-col justify-between p-5 rounded-2xl bg-[#0A0A0A] border border-white/15 shadow-md">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="rounded-full bg-white text-black font-mono font-bold uppercase shadow-sm" style={{ padding: '8px 20px', fontSize: '13px' }}>
              Decorator
            </div>
            <Layers className="w-4 h-4 text-neutral-400 stroke-[1.5]" />
          </div>

          {/* Diagram Body: 2 nested concentric rings breathing around Base */}
          <div className="relative flex-1 flex flex-col items-center justify-center gap-2.5 overflow-hidden">
            {/* Outer Breathing Ring 3 */}
            <motion.div
              className="absolute w-64 h-40 rounded-2xl border border-dashed border-white/20 flex items-center justify-center pointer-events-none"
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Middle Breathing Ring 2 */}
            <motion.div
              className="absolute w-52 h-32 rounded-xl border border-white/25 flex items-center justify-center pointer-events-none"
              animate={{ scale: [1, 1.025, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />

            {/* Inner Core: Base - SOLID WHITE */}
            <div
              className="z-10 rounded-xl bg-white text-black font-sans font-bold shadow-[0_0_24px_rgba(255,255,255,0.35)]"
              style={{ padding: '10px 28px', fontSize: '14px' }}
            >
              Base
            </div>

            {/* Label for decorator layers: Filtros y Tarifas */}
            <div
              className="rounded-full bg-[#111111] border border-white/20 font-sans text-neutral-200 font-semibold z-10 shadow-sm"
              style={{ padding: '6px 18px', fontSize: '12px' }}
            >
              Filtros y Tarifas
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
