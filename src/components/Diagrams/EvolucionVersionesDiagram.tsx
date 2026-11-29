import { motion } from "framer-motion";

interface EvolucionVersionesDiagramProps {
  className?: string;
}

export default function EvolucionVersionesDiagram({
  className = "",
}: EvolucionVersionesDiagramProps) {
  const versions = [
    { id: "v1", problem: "Prototipo estático", fix: "Estética retro" },
    {
      id: "v2",
      problem: "Prototipo muy cargado",
      fix: "4 Pantallas iniciales",
    },
    { id: "v3", problem: "Feedback del cliente", fix: "Nuevas pantallas" },
    { id: "v4", problem: null, fix: "VERSIÓN FINAL" },
  ];

  return (
    <div
      className={`relative w-full h-full min-h-[340px] bg-[#000000] rounded-lg overflow-hidden flex items-center justify-center p-6 sm:p-10 select-none ${className}`}
    >
      {/* Background Subtle Grid Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative w-full max-w-4xl h-72 flex flex-col justify-center z-10">
        {/* Horizontal Timeline Track */}
        <div className="relative w-full flex items-center justify-between px-6 sm:px-14">
          {/* Axis SVG */}
          <svg
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-8 pointer-events-none"
            viewBox="0 0 700 32"
            preserveAspectRatio="none"
          >
            <line
              x1="60"
              y1="16"
              x2="640"
              y2="16"
              stroke="#2E2E2E"
              strokeWidth="2"
            />
            {/* Luminous tracking beam */}
            <motion.circle
              r="4.5"
              fill="#FFFFFF"
              initial={{ cx: 60, cy: 16 }}
              animate={{ cx: [60, 253, 446, 640] }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                repeatDelay: 1.5,
                ease: "easeInOut",
              }}
            />
          </svg>

          {/* 4 Version Columns */}
          {versions.map((ver, idx) => {
            const isV4 = ver.id === "v4";

            return (
              <div
                key={ver.id}
                className="relative z-10 flex flex-col items-center"
              >
                {/* Problem tag above (subtle gray dashed pill) */}
                <div className="h-12 flex items-center justify-center mb-2">
                  {ver.problem ? (
                    <motion.div
                      className="rounded-full border border-dashed border-white/30 bg-black/80 font-mono text-neutral-400"
                      style={{ padding: '8px 18px', fontSize: '13px' }}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.15 }}
                    >
                      {ver.problem}
                    </motion.div>
                  ) : (
                    <div className="h-6" />
                  )}
                </div>

                {/* Central Version Node Badge */}
                <motion.div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center font-mono font-bold text-sm sm:text-base transition-all ${
                    isV4
                      ? "bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.4)]"
                      : "bg-[#0E0E0E] text-white border-2 border-white/30 shadow-md"
                  }`}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, delay: idx * 0.15 }}
                >
                  {ver.id}
                </motion.div>

                {/* Fix tag below (SOLID WHITE PILL with elastic bounce) */}
                <div className="h-12 flex items-center justify-center mt-2">
                  {ver.fix ? (
                    <motion.div
                      className="rounded-full bg-white text-black font-sans font-bold shadow-[0_0_16px_rgba(255,255,255,0.2)] whitespace-nowrap"
                      style={{ padding: '10px 24px', fontSize: '14px' }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 18,
                        delay: 0.4 + idx * 0.35,
                      }}
                    >
                      {ver.fix}
                    </motion.div>
                  ) : (
                    <div className="h-6" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
