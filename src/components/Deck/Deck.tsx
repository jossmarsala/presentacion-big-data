import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { SectionData } from '../../data/types'
import {
  deck,
  getNextSection,
  getPrevSection,
  getSectionSlideCount,
  getSectionStartSlideOffset,
  getTotalSlidesCount,
  isLastSection,
  sectionHref,
} from '../../data'
import SectionCoverSlide from '../Slide/SectionCoverSlide'
import SummarySlide from '../Slide/SummarySlide'
import StepSlide from '../Slide/StepSlide'
import ClosingSlide from '../Slide/ClosingSlide'
import './Deck.css'

function resolveCircleColor(accent: string): string {
  if (accent.includes('orange') || accent.includes('#E95D35')) return '#FF6B4A'
  if (accent.includes('blue') || accent.includes('#59a7fb')) return '#6B7FFF'
  if (accent.includes('sage') || accent.includes('#59c383')) return '#A8FF3E'
  if (accent.includes('yellow') || accent.includes('#F7B626')) return '#F5E642'
  if (accent.includes('pink') || accent.includes('#e77290')) return '#FF2D78'
  return '#F5E642'
}

interface DeckProps {
  section: SectionData
}

export default function Deck({ section }: DeckProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentStep, setCurrentStep] = useState(0)

  const nextSection = getNextSection(section.id)
  const prevSection = getPrevSection(section.id)
  const closing = isLastSection(section.id) ? deck.closing : undefined
  const totalSteps = getSectionSlideCount(section)
  const totalSlides = getTotalSlidesCount()
  const globalSlideNumber = getSectionStartSlideOffset(section.id) + currentStep + 1
  const resolvedAccent = section.accent.startsWith('var(')
    ? resolveCircleColor(section.accent)
    : section.accent

  const scrollToStep = useCallback((index: number) => {
    const slides = containerRef.current?.querySelectorAll('.pp-hero, .pp-approach, .pp-step')
    const target = slides?.[index]
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleNext = useCallback(() => {
    setCurrentStep(prev => {
      const next = Math.min(prev + 1, totalSteps - 1)
      if (next !== prev) {
        setTimeout(() => scrollToStep(next), 50)
      }
      return next
    })
  }, [scrollToStep, totalSteps])

  const handlePrev = useCallback(() => {
    setCurrentStep(prev => {
      const next = Math.max(prev - 1, 0)
      if (next !== prev) {
        setTimeout(() => scrollToStep(next), 50)
      }
      return next
    })
  }, [scrollToStep])

  useEffect(() => {
    const startAtEnd = Boolean((location.state as { startAtEnd?: boolean } | null)?.startAtEnd)
    if (!startAtEnd || !containerRef.current) return
    const slides = containerRef.current.querySelectorAll('.pp-hero, .pp-approach, .pp-step')
    const lastSlide = slides[slides.length - 1]
    if (lastSlide) {
      lastSlide.scrollIntoView({ behavior: 'instant', block: 'start' })
      setCurrentStep(slides.length - 1)
    }
  }, [location.state])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (
        target &&
        (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable)
      ) {
        return
      }

      const isNext =
        (event.code === 'Space' && !event.shiftKey) ||
        event.key === 'ArrowDown' ||
        event.key === 'ArrowRight'
      const isPrev =
        (event.code === 'Space' && event.shiftKey) ||
        event.key === 'ArrowUp' ||
        event.key === 'ArrowLeft'

      if (isNext) {
        event.preventDefault()
        if (currentStep >= totalSteps - 1) {
          if (nextSection) {
            navigate(sectionHref(nextSection))
          }
        } else {
          handleNext()
        }
      } else if (isPrev) {
        event.preventDefault()
        if (currentStep <= 0) {
          if (prevSection) {
            navigate(sectionHref(prevSection), { state: { startAtEnd: true } })
          } else {
            navigate('/', { state: { scrollToIndex: true } })
          }
        } else {
          handlePrev()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentStep, handleNext, handlePrev, navigate, nextSection, prevSection, totalSteps])

  useEffect(() => {
    if (!containerRef.current) return

    const slides = Array.from(
      containerRef.current.querySelectorAll('.pp-hero, .pp-approach, .pp-step'),
    )

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('pp-active-slide')
            const index = slides.indexOf(entry.target)
            if (index !== -1) {
              setCurrentStep(index)
            }
          } else {
            entry.target.classList.remove('pp-active-slide')
          }
        })
      },
      {
        root: containerRef.current,
        threshold: 0.5,
      },
    )

    slides.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [section.id, totalSteps])

  return (
    <div ref={containerRef} className="pp-root">
      <SectionCoverSlide section={section} labels={deck.labels} />

      <SummarySlide summary={section.summary} sectionId={section.id} />

      <section className="pp-resolution">
        <div
          className="pp-steps"
          style={{ '--step-accent': resolvedAccent } as CSSProperties}
        >
          {section.slides.map((slide, index) => (
            <StepSlide
              key={slide.id}
              slide={slide}
              isLast={index === section.slides.length - 1}
              nextSection={nextSection}
              nextLabel={deck.labels.nextSection}
            />
          ))}
          {closing && <ClosingSlide closing={closing} />}
        </div>
      </section>

      <div className="pp-hud-counter">
        <span className="pp-hud-slide">
          {String(globalSlideNumber).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
        </span>
      </div>
    </div>
  )
}
