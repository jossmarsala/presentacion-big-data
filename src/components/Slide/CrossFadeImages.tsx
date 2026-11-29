import { useEffect, useState } from 'react'

interface CrossFadeImagesProps {
  images: { src: string; alt: string }[]
  intervalMs?: number
  className?: string
}

export default function CrossFadeImages({
  images,
  intervalMs = 3000,
  className = '',
}: CrossFadeImagesProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (images.length <= 1) return
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length)
    }, intervalMs)

    return () => clearInterval(timer)
  }, [images.length, intervalMs])

  return (
    <div className={`pp-step-visual pp-crossfade-container ${className}`.trim()}>
      {images.map((img, idx) => (
        <img
          key={img.src}
          src={img.src}
          alt={img.alt}
          className={`pp-step-image pp-crossfade-img ${idx === currentIndex ? 'pp-crossfade-active' : ''}`}
        />
      ))}
      {images.length > 1 && (
        <div className="pp-crossfade-dots">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={`pp-crossfade-dot ${idx === currentIndex ? 'active' : ''}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
