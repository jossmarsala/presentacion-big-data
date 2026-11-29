import { motion } from 'framer-motion'

interface JourneyMapDiagramProps {
  className?: string
}

export default function JourneyMapDiagram({ className = '' }: JourneyMapDiagramProps) {
  const phases = [
    {
      step: '01',
      title: 'Ingreso & Campus',
      actions: 'Foro, lectura y voto (+1/-1)',
      emotion: 'Curiosidad',
      friction: 'Micro-cortes en hora pico',
      improvement: 'Cola de reintento local',
    },
    {
      step: '02',
      title: 'Tribunal Nurembija',
      actions: 'Exp. #042, voto popular (+5 pts)',
      emotion: 'Interés acotado',
      friction: 'Bloqueo Jurado (<2000 pts)',
      improvement: 'Alertas Observer y filtros',
    },
    {
      step: '03',
      title: 'Sin Chucu & Duelos',
      actions: 'DDJJ debates (+5) y duelos 24h (+2)',
      emotion: 'Ansiedad de rango',
      friction: 'Tope debate (<1000 pts)',
      improvement: 'Barra progreso y atajos',
    },
    {
      step: '04',
      title: 'Desafío Jewlimpics',
      actions: '12 preguntas antes del cierre',
      emotion: 'Presión por tiempo',
      friction: 'Pérdida por recarga (-150 pts)',
      improvement: 'Autoguardado y aviso 15m',
    },
    {
      step: '05',
      title: 'Dossier & Tienda',
      actions: 'Revisión puntos y 50% OFF sáb',
      emotion: 'Cautela financiera',
      friction: 'Tope estricto (1945 pts)',
      improvement: 'Validación en tiempo real',
    },
  ]

  return (
    <div
      className={`relative w-full h-full min-h-[380px] bg-[#000000] rounded-lg overflow-hidden flex items-center justify-center p-5 sm:p-8 lg:p-10 select-none ${className}`}
    >
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative w-full max-w-5xl z-10">
        {/* Top Meta Bar */}
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
            Journey Map Integral · Experiencia del Estudiante
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
            05 Fases
          </span>
        </div>

        {/* Minimalist Monochromatic Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              {/* Super-header groups (Arc reference style) */}
              <tr>
                <th className="w-[19%] pb-2 pr-4 font-normal" />
                <th
                  colSpan={2}
                  className="pb-2 pr-6 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-300"
                >
                  <div className="pb-1.5 border-b border-white/20">Experiencia</div>
                </th>
                <th
                  colSpan={2}
                  className="pb-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-300"
                >
                  <div className="pb-1.5 border-b border-white/20">Diagnóstico</div>
                </th>
              </tr>

              {/* Column Sub-headers */}
              <tr className="border-b border-white/20">
                <th className="py-2 pr-4 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-neutral-500">
                  Fase
                </th>
                <th className="w-[24%] py-2 pr-4 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-neutral-400">
                  Acciones
                </th>
                <th className="w-[16%] py-2 pr-6 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-neutral-400">
                  Emoción
                </th>
                <th className="w-[21%] py-2 pr-4 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-neutral-400">
                  Fricción
                </th>
                <th className="w-[20%] py-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-neutral-400">
                  Mejora
                </th>
              </tr>
            </thead>

            <tbody>
              {phases.map((phase, idx) => (
                <motion.tr
                  key={phase.step}
                  className="border-b border-white/10 hover:bg-white/[0.025] transition-colors"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.06,
                    ease: 'easeOut',
                  }}
                >
                  <td className="py-3 pr-4 align-top">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-[10px] text-neutral-500">
                        {phase.step}
                      </span>
                      <span className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-white leading-snug">
                        {phase.title}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 align-top font-sans text-xs text-neutral-200 leading-snug">
                    {phase.actions}
                  </td>
                  <td className="py-3 pr-6 align-top font-sans text-xs text-neutral-400 leading-snug">
                    {phase.emotion}
                  </td>
                  <td className="py-3 pr-4 align-top font-sans text-xs text-neutral-300 leading-snug">
                    {phase.friction}
                  </td>
                  <td className="py-3 align-top font-sans text-xs font-medium text-white leading-snug">
                    {phase.improvement}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
