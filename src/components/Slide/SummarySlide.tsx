import { motion } from 'framer-motion'
import type { SummaryData } from '../../data/types'
import RichText from '../RichText/RichText'
import VisualPlaceholder from '../VisualPlaceholder/VisualPlaceholder'
import {
  FlujoRelevamientoDiagram,
  CarePromptDiagram,
  EmbudoAnalisisDiagram,
  CicloValidacionDiagram,
  CicloEquipoDiagram,
  ArquitecturaCapasDiagram,
} from '../Diagrams'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0 },
}

const fadeLeft = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0 },
}

interface SummarySlideProps {
  summary: SummaryData
  sectionId?: string
}

function renderSummaryDiagram(sectionId?: string) {
  switch (sectionId) {
    case 'el-negocio':
      return <FlujoRelevamientoDiagram className="pp-summary-visual" />
    case 'prompts-y-prototipo':
      return <CarePromptDiagram className="pp-summary-visual" />
    case 'analisis-y-flujos':
      return <EmbudoAnalisisDiagram className="pp-summary-visual" />
    case 'validacion':
      return <CicloValidacionDiagram className="pp-summary-visual" />
    case 'organizacion':
      return <CicloEquipoDiagram className="pp-summary-visual" />
    case 'arquitectura':
      return <ArquitecturaCapasDiagram className="pp-summary-visual" />
    default:
      return <VisualPlaceholder className="pp-summary-visual" />
  }
}

export default function SummarySlide({ summary, sectionId }: SummarySlideProps) {
  return (
    <section className="pp-approach">
      <div className="pp-approach-grid">
        <motion.div
          className="pp-approach-left"
          variants={fadeLeft}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
        >
          <h2 className="pp-approach-heading-minimal">
            <span className="pp-approach-bullet">•</span> {summary.title}
          </h2>
        </motion.div>

        <motion.div
          className="pp-approach-right"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, delay: 0.15 }}
        >
          <div className="pp-approach-body">
            {summary.body.map((paragraph, index) => (
              <p key={index}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
          {renderSummaryDiagram(sectionId)}
        </motion.div>
      </div>
    </section>
  )
}
