import { Navigate, useParams } from 'react-router-dom'
import Deck from '../components/Deck/Deck'
import { getSection } from '../data'

export default function SectionPage() {
  const { sectionId } = useParams()
  const section = getSection(sectionId)

  if (!section) {
    return <Navigate to="/" replace />
  }

  return <Deck key={section.id} section={section} />
}
