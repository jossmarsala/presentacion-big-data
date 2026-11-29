import type { CSSProperties } from 'react'

interface VisualPlaceholderProps {
  className?: string
  style?: CSSProperties
}

/**
 * Empty, solid-black container reserved for a future visual asset.
 * It deliberately renders no text, icon, SVG or image.
 */
export default function VisualPlaceholder({ className = '', style }: VisualPlaceholderProps) {
  return (
    <div
      className={`pp-visual-slot ${className}`.trim()}
      style={{ backgroundColor: '#000000', ...style }}
      aria-hidden="true"
    />
  )
}
