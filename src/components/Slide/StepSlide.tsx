import { Link } from 'react-router-dom'
import type { SectionData, SlideData } from '../../data/types'
import { sectionHref } from '../../data'
import RichText from '../RichText/RichText'
import VisualPlaceholder from '../VisualPlaceholder/VisualPlaceholder'
import CrossFadeImages from './CrossFadeImages'
import {
  EscalafonRangosDiagram,
  DefinicionesBentoDiagram,
  EvolucionVersionesDiagram,
  HitosHerramientasDiagram,
  DesafiosAcuerdosDiagram,
  MvcDiFactoryDiagram,
  ObserverDecoratorDiagram,
  JourneyMapDiagram,
  MatrizTrazabilidadDiagram,
} from '../Diagrams'

interface StepSlideProps {
  slide: SlideData
  isLast: boolean
  nextSection?: SectionData
  nextLabel: string
}

function renderStepDiagram(slideId: string) {
  switch (slideId) {
    case '01-1':
      return <EscalafonRangosDiagram className="pp-step-visual" />
    case '01-2':
      return <DefinicionesBentoDiagram className="pp-step-visual" />
    case '02-1':
      return <EvolucionVersionesDiagram className="pp-step-visual" />
    case '02-2':
      return (
        <div className="pp-step-visual pp-step-image-container">
          <img
            src="/slide-assets/Slide-9.webp"
            alt="Selector de los 4 estados UX en el prototipo"
            className="pp-step-image"
          />
        </div>
      )
    case '03-1':
      return (
        <CrossFadeImages
          intervalMs={3000}
          images={[
            {
              src: '/slide-assets/Slide-12.png',
              alt: 'Diagrama de Casos de Uso y Actividades (Parte 1)',
            },
            {
              src: '/slide-assets/Slide-12-2.png',
              alt: 'Diagrama de Casos de Uso y Actividades (Parte 2)',
            },
          ]}
        />
      )
    case '03-2':
      return (
        <CrossFadeImages
          intervalMs={3000}
          images={[
            {
              src: '/slide-assets/Slide-13.png',
              alt: 'User Flow 01 — Campus VIH',
            },
            {
              src: '/slide-assets/Slide-13-2.png',
              alt: 'User Flow 02 — Nurembija',
            },
            {
              src: '/slide-assets/Slide-13-3.png',
              alt: 'User Flow 03 — Sin Chucu',
            },
            {
              src: '/slide-assets/Slide-13-4.png',
              alt: 'User Flow 04 — ¿Quién Goy?',
            },
          ]}
        />
      )
    case '03-3':
      return <JourneyMapDiagram className="pp-step-visual" />
    case '04-1':
      return <MatrizTrazabilidadDiagram className="pp-step-visual" />
    case '04-2':
      return (
        <div className="pp-step-visual pp-step-image-container">
          <img
            src="/slide-assets/Slide-18.webp"
            alt="Capturas comparativas primera versión vs versión final"
            className="pp-step-image"
          />
        </div>
      )
    case '05-1':
      return <HitosHerramientasDiagram className="pp-step-visual" />
    case '05-2':
      return <DesafiosAcuerdosDiagram className="pp-step-visual" />
    case '06-1':
      return <MvcDiFactoryDiagram className="pp-step-visual" />
    case '06-2':
      return <ObserverDecoratorDiagram className="pp-step-visual" />
    case '06-3':
      return (
        <div className="pp-step-visual pp-pan-zoom-container">
          <img
            src="/slide-assets/Slide-27.png"
            alt="Estructura del diagrama UML"
            className="pp-pan-zoom-img"
          />
        </div>
      )
    default:
      return <VisualPlaceholder className="pp-step-visual" />
  }
}

export default function StepSlide({ slide, isLast, nextSection, nextLabel }: StepSlideProps) {
  const body = (
    <div className="pp-step-body">
      {slide.body?.map((paragraph, index) => (
        <p key={index}>
          <RichText text={paragraph} />
        </p>
      ))}
      {slide.bullets && (
        <ul className="pp-step-list">
          {slide.bullets.map((bullet, index) => (
            <li key={index}>
              <RichText text={bullet} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )

  return (
    <div className="pp-step">
      <div className="pp-step-anim-rect">
        {renderStepDiagram(slide.id)}
      </div>

      <div className="pp-step-lower">
        {isLast && nextSection ? (
          <div className="pp-step-lower-top">
            {body}
            <Link to={sectionHref(nextSection)} className="pp-next-section-btn">
              <span>{nextLabel}</span>
              <span className="pp-next-section-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        ) : (
          body
        )}

        <div className="pp-step-title-row">
          <div className="pp-step-num-col">
            <span className="pp-step-num-circle">{slide.label}</span>
          </div>
          <div className="pp-step-content">
            <h3 className="pp-step-heading">{slide.title}</h3>
          </div>
        </div>
      </div>
    </div>
  )
}
