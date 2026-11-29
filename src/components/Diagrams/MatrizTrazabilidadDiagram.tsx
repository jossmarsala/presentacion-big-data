import { motion } from 'framer-motion'

interface MatrizTrazabilidadDiagramProps {
  className?: string
}

export default function MatrizTrazabilidadDiagram({
  className = '',
}: MatrizTrazabilidadDiagramProps) {
  const requirements = [
    {
      id: 'RF-01',
      title: 'Foro retro estudiantil',
      rule: 'Hilos, citas, anécdotas y adjuntos. Votos +1 / -1 dinámicos.',
      module: 'Campus VIH',
    },
    {
      id: 'RF-02',
      title: 'Reputación (7 rangos)',
      rule: 'Escalafón 0 a 1939 pts; desbloqueo progresivo de privilegios.',
      module: 'Perfil / Dossier',
    },
    {
      id: 'RF-03',
      title: 'Dinámica Jewlimpics',
      rule: '12 preguntas abiertas cada sábado; premios (+200) y sanciones (-150).',
      module: 'Jewlimpics',
    },
    {
      id: 'RF-04',
      title: 'Juicios comunitarios',
      rule: 'Roles, Jurados (>2000 pts), voto popular (+5 pts) y citaciones.',
      module: 'Nurembija',
    },
    {
      id: 'RF-05',
      title: 'Debates sin sesgo',
      rule: 'Requiere ≥1000 pts para convocar hilos verificables sin mentiras.',
      module: 'Sin Chucu',
    },
    {
      id: 'RF-06',
      title: 'Mercadillo de puntos',
      rule: 'Tope máximo 1945 pts; primeros 2 eventos gratis; 50% OFF sábados.',
      module: 'Tienda',
    },
    {
      id: 'RF-07',
      title: 'Moderación & 4 estados',
      rule: 'Filtro de contenido sensible. 4 estados UX: Ideal, Cargando, Vacío, Error.',
      module: 'Transversal',
    },
    {
      id: 'RF-08',
      title: 'Duelos fotográficos',
      rule: 'Subida de fotos en duelos de 24 hs; el más votado suma reputación.',
      module: '¿Quién Goy?',
    },
  ]

  return (
    <div
      className={`relative w-full h-full min-h-[360px] bg-[#000000] rounded-lg overflow-hidden flex items-center justify-center p-4 sm:p-7 lg:p-9 select-none ${className}`}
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
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
            Matriz de Trazabilidad · RF-01 al RF-08
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-300">
            8 / 8 Aprobados · 100% Cobertura
          </span>
        </div>

        {/* Minimalist Monochromatic Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              {/* Super-header groups */}
              <tr>
                <th className="w-[10%] pb-1.5 pr-4 font-normal" />
                <th
                  colSpan={2}
                  className="pb-1.5 pr-6 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-300"
                >
                  <div className="pb-1 border-b border-white/20">Especificación</div>
                </th>
                <th className="w-[18%] pb-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-300">
                  <div className="pb-1 border-b border-white/20">Implementación</div>
                </th>
              </tr>

              {/* Column Sub-headers */}
              <tr className="border-b border-white/20">
                <th className="py-1.5 pr-4 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-neutral-500">
                  ID
                </th>
                <th className="w-[22%] py-1.5 pr-4 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-neutral-400">
                  Requerimiento
                </th>
                <th className="w-[50%] py-1.5 pr-6 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-neutral-400">
                  Regla de negocio
                </th>
                <th className="py-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-neutral-400">
                  Módulo
                </th>
              </tr>
            </thead>

            <tbody>
              {requirements.map((req, idx) => (
                <motion.tr
                  key={req.id}
                  className="border-b border-white/10 hover:bg-white/[0.025] transition-colors"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.04,
                    ease: 'easeOut',
                  }}
                >
                  <td className="py-2 pr-4 align-middle font-mono text-[11px] font-semibold tracking-wider text-white whitespace-nowrap">
                    {req.id}
                  </td>
                  <td className="py-2 pr-4 align-middle font-sans text-xs font-medium text-neutral-100 leading-snug">
                    {req.title}
                  </td>
                  <td className="py-2 pr-6 align-middle font-sans text-[11.5px] text-neutral-400 leading-snug">
                    {req.rule}
                  </td>
                  <td className="py-2 align-middle font-mono text-[11px] text-neutral-200 whitespace-nowrap">
                    {req.module}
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
