import raw from './slidesData.json'
import type { SectionData, SlidesData } from './types'

export const deck = raw as SlidesData

export function getSection(id: string | undefined): SectionData | undefined {
  return deck.sections.find(section => section.id === id)
}

export function getNextSection(id: string): SectionData | undefined {
  const index = deck.sections.findIndex(section => section.id === id)
  return index === -1 ? undefined : deck.sections[index + 1]
}

export function getPrevSection(id: string): SectionData | undefined {
  const index = deck.sections.findIndex(section => section.id === id)
  return index > 0 ? deck.sections[index - 1] : undefined
}

export function isLastSection(id: string): boolean {
  return deck.sections[deck.sections.length - 1]?.id === id
}

export function getSectionSlideCount(section: SectionData): number {
  const hasClosing = isLastSection(section.id) && Boolean(deck.closing)
  return 2 + section.slides.length + (hasClosing ? 1 : 0)
}

export function getTotalSlidesCount(): number {
  return deck.sections.reduce((sum, s) => sum + getSectionSlideCount(s), 0)
}

export function getSectionStartSlideOffset(sectionId: string): number {
  let offset = 0
  for (const s of deck.sections) {
    if (s.id === sectionId) break
    offset += getSectionSlideCount(s)
  }
  return offset
}

export function sectionHref(section: SectionData): string {
  return `/seccion/${section.id}`
}
