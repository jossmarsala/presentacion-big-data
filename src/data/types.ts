export type VisualKind = 'cover' | 'summary' | 'slide'

export interface VisualSlot {
  kind: VisualKind
  /** Visual brief from the source document. Kept as metadata for the future asset. */
  prompt: string | null
}

export interface CoverData {
  label: string
  title: string
  body: string
  info: string
  stamp: string
  visual: VisualSlot
}

export interface SummaryData {
  label: string
  title: string
  body: string[]
  visual: VisualSlot
}

export interface SlideData {
  id: string
  label: string
  title: string
  body?: string[]
  bullets?: string[]
  visual: VisualSlot
  note?: string
}

export interface SectionData {
  id: string
  number: string
  name: string
  title: string
  keywords: string[]
  keywordsText: string
  subtitle: string
  accent: string
  coverLabel: string
  coverVisual: VisualSlot
  summary: SummaryData
  slides: SlideData[]
}

export interface ClosingData {
  label: string
  variant: string
  instruction: string
  title: string
  subtitle: string
  visual: null
}

export interface FooterData {
  leftLabel: string
  leftDetail: string
  rightLabel: string
  rightDetail: string
}

export interface MetaData {
  siteTitle: string
  siteSubtitle: string
  course: string
  footer: FooterData
}

export interface LabelsData {
  centralQuestion: string
  strategy: string
  view: string
  section: string
  startExploration: string
  nextSection: string
  home: string
  presentation: string
}

export interface SlidesData {
  meta: MetaData
  labels: LabelsData
  cover: CoverData
  sections: SectionData[]
  closing: ClosingData
}
