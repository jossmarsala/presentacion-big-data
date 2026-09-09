import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const problems = [
  {
    number: '01',
    title: 'Las 5V del Big Data',
    description: 'Volumen, Velocidad, Variedad, Veracidad y Valor: las cinco dimensiones que definen el paradigma Big Data.',
    path: '/problema/1',
    accent: 'var(--accent-orange)',
    tag: 'Fundamentos',
  },
  {
    number: '02',
    title: 'Ecosistema Big Data',
    description: 'Pipeline de datos: ingesta, almacenamiento, procesamiento, análisis y visualización como flujo integrado.',
    path: '/problema/2',
    accent: 'var(--accent-pink)',
    tag: 'Arquitectura',
  },
  {
    number: '03',
    title: 'Tipos de Almacenamiento',
    description: 'Data Warehouse, Data Lake y Data Mart: modelos, esquemas, ventajas y contextos de uso.',
    path: '/problema/3',
    accent: 'var(--accent-sage)',
    tag: 'Almacenamiento',
  },
  {
    number: '04',
    title: 'SQL, NoSQL y Tecnologías',
    description: 'Teorema CAP, modelos de bases de datos y la cadena de tecnologías especializadas del ecosistema.',
    path: '/problema/4',
    accent: 'var(--accent-yellow)',
    tag: 'Bases de Datos',
  },
  {
    number: '05',
    title: 'Itu-Track Global',
    description: 'Caso práctico: Arquitectura híbrida para logística, gestión de flotas y mantenimiento predictivo.',
    path: '/problema/5',
    accent: 'var(--accent-pink)',
    tag: 'Caso Práctico',
  },
  {
    number: '06',
    title: 'Tienda de Moda Online',
    description: 'Caso práctico: Predicción de demanda y recomendaciones en retail usando herramientas Big Data.',
    path: '/problema/6',
    accent: 'var(--accent-blue)',
    tag: 'Caso Práctico',
  },
]

export default function Home() {
  return (
    <div>
      {/* ── Hero Section ────────────────────────── */}
      <section
        style={{
          borderBottom: 'var(--border-mid)',
          background: 'var(--color-bg)',
          position: 'relative',
        }}
      >
        {/* ── Discrete Dark Rectangle (Animation Panel) ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            position: 'relative',
            width: '100%',
            height: 'clamp(320px, 52vh, 520px)',
            background: '#0B0B0B',
            overflow: 'hidden',
          }}
        >
          <video
            src="/video-hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
          />

          {/* Aesthetic location/subject stamp */}
          <div
            style={{
              position: 'absolute',
              top: '2.5rem',
              left: 'clamp(1rem, 4vw, 4rem)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              fontWeight: 500,
              letterSpacing: '0.1em',
              color: 'rgba(255, 255, 255, 0.4)',
              userSelect: 'none',
              textTransform: 'uppercase',
            }}
          >
            Bases de datos avanzadas
          </div>
        </motion.div>

        {/* ── Content Grid below dark rectangle ── */}
        <div className="editorial-container" style={{ paddingBlock: '4rem 3.5rem' }}>
          <div
            className="editorial-grid"
            style={{
              alignItems: 'start',
            }}
          >
            {/* Left Column: Massive Bold Swiss Title */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="col-8"
            >
              <h1
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 800,
                  fontSize: 'clamp(2rem, 5.8vw, 6.2rem)',
                  lineHeight: 0.9,
                  color: 'var(--color-ink)',
                  letterSpacing: '-0.04em',
                  margin: 0,
                  textTransform: 'lowercase',
                }}
              >
                big data, ecosistemas y almacenamiento
              </h1>
            </motion.div>

            {/* Right Column: Red Accent Dot & Project Intro Paragraph */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="col-4"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                paddingTop: '0.5rem',
              }}
            >
              {/* Seal red dot */}
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: 'var(--accent-orange)',
                  marginBottom: '1.5rem',
                }}
              />

              {/* Pitch copy */}
              <p
                style={{
                  fontSize: '0.875rem',
                  lineHeight: 1.6,
                  color: 'var(--color-muted)',
                  margin: 0,
                  maxWidth: '38ch',
                }}
              >
                Cada clic, búsqueda o dispositivo conectado deja una huella digital. Esta presentación explora Big Data: sus características, ecosistema, modelos de almacenamiento y tecnologías asociadas que permiten convertir datos en decisiones de negocio.
              </p>

              <div style={{ width: '100%' }}>
                <div
                  style={{
                    width: '100%',
                    height: '1px',
                    background: 'var(--color-ink)',
                    opacity: 0.12,
                    marginTop: '3.5rem',
                    marginBottom: '1rem',
                  }}
                />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    width: '100%',
                  }}
                >
                  <button
                    onClick={() => {
                      document.getElementById('problems-list')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="nav-link"
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      textDecoration: 'none',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    Comenzar exploración
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <style>{`
        @media (max-width: 768px) {
          .mobile-text-left {
            text-align: left !important;
          }
          .mobile-mt-8 {
            margin-top: 3rem !important;
          }
        }
      `}</style>

      <section id="problems-list" style={{ paddingBlock: '0 2rem' }}>
        <div className="editorial-container">
          {problems.map((p, i) => (
            <motion.div
              key={p.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Link to={p.path} style={{ textDecoration: 'none', display: 'block' }}>
                <div
                  className="problem-row"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '7rem 1fr auto',
                    alignItems: 'start',
                    gap: '2.5rem',
                    padding: '3.5rem 0',
                    borderBottom: '1px solid rgba(17,17,17,0.1)',
                    transition: 'background 300ms var(--ease-editorial)',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(17,17,17,0.018)'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent'
                  }}
                >
                  {/* Left — italic slash number */}
                  <div style={{ paddingTop: '0.6rem' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontStyle: 'italic',
                        fontWeight: 400,
                        fontSize: '0.95rem',
                        color: 'var(--color-muted)',
                        letterSpacing: '0.02em',
                      }}
                    >
                      /{p.number}
                    </span>
                  </div>

                  {/* Center — large multi-line title */}
                  <div>
                    <h2
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontWeight: 800,
                        fontSize: 'clamp(2rem, 4.5vw, 4.5rem)',
                        lineHeight: 0.95,
                        color: 'var(--color-ink)',
                        letterSpacing: '-0.03em',
                        margin: 0,
                      }}
                    >
                      {p.title}
                    </h2>
                  </div>

                  {/* Right — accent dot + tag + description + CTA */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      gap: '0.75rem',
                      maxWidth: '22ch',
                      paddingTop: '0.5rem',
                    }}
                  >
                    {/* Accent dot + category tag */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: p.accent,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.6875rem',
                          fontWeight: 600,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: p.accent,
                        }}
                      >
                        {p.tag}
                      </span>
                    </div>

                    {/* Short description */}
                    <p
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.78rem',
                        lineHeight: 1.55,
                        color: 'var(--color-muted)',
                        margin: 0,
                      }}
                    >
                      {p.description}
                    </p>

                    {/* VER ——— SECCIÓN */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginTop: '0.5rem',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.6875rem',
                          fontWeight: 600,
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: 'var(--color-ink)',
                        }}
                      >
                        VER
                      </span>
                      <div
                        style={{
                          flex: 1,
                          height: '1px',
                          background: 'var(--color-ink)',
                          minWidth: '2rem',
                        }}
                      />
                      <span
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.6875rem',
                          fontWeight: 600,
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: 'var(--color-ink)',
                        }}
                      >
                        SECCIÓN
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
