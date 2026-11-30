import { useEffect, useRef } from 'react'

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  '[role="button"]',
  'input',
  'select',
  'textarea',
  'summary',
  'label[for]',
  '[tabindex]:not([tabindex="-1"])',
  '.cursor-pointer',
  '[style*="cursor: pointer"]',
  '[style*="cursor:pointer"]',
].join(',')

export default function CustomCursor() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)')
    if (!mediaQuery.matches) return

    const root = document.documentElement
    root.classList.add('custom-cursor-active')

    let isVisible = false
    let isPointer = false
    let isPressed = false

    const updateDotState = () => {
      const dot = dotRef.current
      if (!dot) return
      dot.dataset.visible = isVisible ? 'true' : 'false'
      dot.dataset.pointer = isPointer ? 'true' : 'false'
      dot.dataset.pressed = isPressed ? 'true' : 'false'
    }

    const handleMouseMove = (event: MouseEvent) => {
      const wrapper = wrapperRef.current
      if (!wrapper) return

      wrapper.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`

      const target = event.target as Element | null
      const usesNativeCursor =
        Boolean(target?.closest('[data-native-cursor]')) ||
        Boolean(document.querySelector('[data-native-cursor="grabbing"]'))

      isVisible = !usesNativeCursor
      isPointer =
        !usesNativeCursor && Boolean(target?.closest(INTERACTIVE_SELECTOR))
      updateDotState()
    }

    const handleMouseDown = (event: MouseEvent) => {
      const target = event.target as Element | null
      if (target?.closest('[data-native-cursor]')) {
        isVisible = false
      }
      isPressed = true
      updateDotState()
    }

    const handleMouseUp = () => {
      isPressed = false
      updateDotState()
    }

    const handleMouseLeave = () => {
      isVisible = false
      isPressed = false
      updateDotState()
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mousedown', handleMouseDown, { passive: true })
    window.addEventListener('mouseup', handleMouseUp, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('blur', handleMouseLeave)

    return () => {
      root.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('blur', handleMouseLeave)
    }
  }, [])

  return (
    <div ref={wrapperRef} className="custom-cursor-wrapper" aria-hidden="true">
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        data-visible="false"
        data-pointer="false"
        data-pressed="false"
      />
    </div>
  )
}
