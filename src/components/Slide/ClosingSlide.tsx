import type { ClosingData } from '../../data/types'

interface ClosingSlideProps {
  closing: ClosingData
}

export default function ClosingSlide({ closing }: ClosingSlideProps) {
  return (
    <div className="pp-step pp-step-closing">
      <div className="pp-closing-inner">
        <h2 className="pp-closing-title">{closing.title}</h2>
        <p className="pp-closing-subtitle">{closing.subtitle}</p>
      </div>
    </div>
  )
}
