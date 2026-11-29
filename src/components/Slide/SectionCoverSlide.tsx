import { motion } from 'framer-motion'
import type { LabelsData, SectionData } from '../../data/types'
import VisualPlaceholder from '../VisualPlaceholder/VisualPlaceholder'

interface SectionCoverSlideProps {
  section: SectionData
  labels: LabelsData
}

export default function SectionCoverSlide({ section, labels }: SectionCoverSlideProps) {
  return (
    <section className="pp-hero">
      <div className="pp-hero-dark">
        {section.coverVisual?.prompt ? (
          <video
            src={section.coverVisual.prompt}
            autoPlay
            loop
            muted
            playsInline
            controls={false}
            disablePictureInPicture
            className="pp-hero-visual"
            style={{ objectFit: 'cover', pointerEvents: 'none' }}
          />
        ) : (
          <VisualPlaceholder className="pp-hero-visual" />
        )}
      </div>

      <div className="pp-hero-light">
        <div className="pp-hero-light-content">
          <motion.div
            className="pp-hero-light-question"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
          >
            <p className="pp-hero-question-label">{labels.centralQuestion}</p>
            <p className="pp-hero-question">{section.subtitle}</p>
          </motion.div>

          <motion.div
            className="pp-hero-title-group"
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="pp-hero-title">{section.title}</h1>
          </motion.div>
        </div>

        <motion.div
          className="pp-hero-light-pills"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55, ease: 'easeOut' }}
        >
          {section.keywords.map((item, index) => (
            <motion.span
              key={item}
              className="pp-hero-pill"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.6 + index * 0.07 }}
            >
              {item}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
