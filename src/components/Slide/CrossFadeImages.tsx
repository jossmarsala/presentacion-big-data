import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, ZoomIn, ZoomOut } from "lucide-react";

interface CrossFadeImagesProps {
  images: { src: string; alt: string }[];
  intervalMs?: number;
  className?: string;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 4.5;
const ZOOM_STEP = 0.5;

export default function CrossFadeImages({
  images,
  intervalMs = 5000,
  className = "",
}: CrossFadeImagesProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isManual, setIsManual] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{
    x: number;
    y: number;
    panX: number;
    panY: number;
  } | null>(null);

  useEffect(() => {
    if (images.length <= 1 || isManual) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [images.length, intervalMs, isManual]);

  const handlePrev = useCallback(() => {
    setIsManual(true);
    setPan({ x: 0, y: 0 });
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleNext = useCallback(() => {
    setIsManual(true);
    setPan({ x: 0, y: 0 });
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const handleSelect = useCallback((idx: number) => {
    setIsManual(true);
    setPan({ x: 0, y: 0 });
    setCurrentIndex(idx);
  }, []);

  const handleZoomIn = useCallback(() => {
    setIsManual(true);
    setZoom((prev) =>
      Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))),
    );
  }, []);

  const handleZoomOut = useCallback(() => {
    setIsManual(true);
    setZoom((prev) => {
      const next = Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2)));
      if (next === MIN_ZOOM) {
        setPan({ x: 0, y: 0 });
      }
      return next;
    });
  }, []);

  const handleResetZoom = useCallback(() => {
    setIsManual(true);
    setZoom(MIN_ZOOM);
    setPan({ x: 0, y: 0 });
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLImageElement>) => {
      if (zoom <= 1) return;
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDragging(true);
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        panX: pan.x,
        panY: pan.y,
      };
    },
    [pan.x, pan.y, zoom],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLImageElement>) => {
      if (!isDragging || !dragStartRef.current) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      setPan({
        x: dragStartRef.current.panX + dx,
        y: dragStartRef.current.panY + dy,
      });
    },
    [isDragging],
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLImageElement>) => {
      if (!isDragging) return;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      setIsDragging(false);
      dragStartRef.current = null;
    },
    [isDragging],
  );

  return (
    <div
      className={`pp-step-visual pp-crossfade-container ${isManual ? "pp-crossfade-static" : ""} ${className}`.trim()}
      onClick={() => {
        if (images.length > 1 && !isManual) {
          setIsManual(true);
        }
      }}
    >
      {images.map((img, idx) => {
        const isActive = idx === currentIndex;
        return (
          <img
            key={img.src}
            src={img.src}
            alt={img.alt}
            draggable={false}
            data-native-cursor={
              isActive && zoom > 1 ? (isDragging ? "grabbing" : "grab") : undefined
            }
            onPointerDown={isActive ? handlePointerDown : undefined}
            onPointerMove={isActive ? handlePointerMove : undefined}
            onPointerUp={isActive ? handlePointerUp : undefined}
            onPointerCancel={isActive ? handlePointerUp : undefined}
            style={
              isActive
                ? {
                    transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                    cursor:
                      zoom > 1 ? (isDragging ? "grabbing" : "grab") : "default",
                  }
                : undefined
            }
            className={`pp-step-image pp-crossfade-img ${isActive ? "pp-crossfade-active" : ""}`}
          />
        );
      })}
      {images.length > 0 && (
        <div
          className="pp-crossfade-toolbar"
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
        >
          {images.length > 1 && (
            <>
              <button
                type="button"
                className="pp-crossfade-btn"
                onClick={handlePrev}
                aria-label="Imagen anterior"
                title="Imagen anterior"
              >
                <ChevronLeft size={13} />
              </button>

              <div className="pp-crossfade-dots">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`pp-crossfade-dot ${idx === currentIndex ? "active" : ""}`}
                    onClick={() => handleSelect(idx)}
                    aria-label={`Imagen ${idx + 1} de ${images.length}`}
                  />
                ))}
              </div>

              <button
                type="button"
                className="pp-crossfade-btn"
                onClick={handleNext}
                aria-label="Siguiente imagen"
                title="Siguiente imagen"
              >
                <ChevronRight size={13} />
              </button>

              <span className="pp-crossfade-divider" aria-hidden="true" />
            </>
          )}

          <button
            type="button"
            className="pp-crossfade-btn"
            onClick={handleZoomOut}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Alejar imagen"
            title="Alejar"
          >
            <ZoomOut size={12} />
          </button>

          <button
            type="button"
            className="pp-crossfade-zoom-label"
            onClick={handleResetZoom}
            disabled={zoom === MIN_ZOOM && pan.x === 0 && pan.y === 0}
            aria-label="Restablecer zoom"
            title="Restablecer zoom (100%)"
          >
            {Math.round(zoom * 100)}%
          </button>

          <button
            type="button"
            className="pp-crossfade-btn"
            onClick={handleZoomIn}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Acercar imagen"
            title="Acercar"
          >
            <ZoomIn size={12} />
          </button>

          {images.length > 1 && isManual && (
            <>
              <span className="pp-crossfade-divider" aria-hidden="true" />
              <button
                type="button"
                className="pp-crossfade-btn"
                onClick={() => setIsManual(false)}
                aria-label="Reanudar reproducción automática"
                title="Reanudar automático"
              >
                <Play size={11} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
