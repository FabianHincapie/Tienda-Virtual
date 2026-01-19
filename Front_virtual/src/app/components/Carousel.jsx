import { useEffect, useMemo, useState } from "react";

export default function Carousel({ slides = [], intervalMs = 3500 }) {
  const safeSlides = useMemo(() => slides.filter(Boolean), [slides]);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || safeSlides.length <= 1) return;
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % safeSlides.length);
    }, intervalMs);
    return () => clearInterval(t);
  }, [paused, safeSlides.length, intervalMs]);

  if (safeSlides.length === 0) return null;

  const prev = () => setIdx((i) => (i - 1 + safeSlides.length) % safeSlides.length);
  const next = () => setIdx((i) => (i + 1) % safeSlides.length);

  return (
    <section
      className="ml-hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="ml-container">
        <div className="ml-carousel">
          <button className="ml-arrow left" onClick={prev} aria-label="Anterior">‹</button>

          <div className="ml-slide">
            <img
              src={safeSlides[idx].src}
              alt={safeSlides[idx].alt || "banner"}
              loading="lazy"
            />
            {safeSlides[idx].title && (
              <div className="ml-slide__text">
                <div className="ml-slide__title">{safeSlides[idx].title}</div>
                {safeSlides[idx].subtitle && (
                  <div className="ml-slide__sub">{safeSlides[idx].subtitle}</div>
                )}
              </div>
            )}
          </div>

          <button className="ml-arrow right" onClick={next} aria-label="Siguiente">›</button>

          <div className="ml-dots">
            {safeSlides.map((_, i) => (
              <button
                key={i}
                className={`ml-dot ${i === idx ? "is-active" : ""}`}
                onClick={() => setIdx(i)}
                aria-label={`Ir al slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
