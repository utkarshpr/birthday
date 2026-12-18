import { useCallback, useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";
import Lightbox from "./Lightbox";

const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Gallery() {
  const slides = CONFIG.gallery;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [photo, setPhoto] = useState(null);
  const startX = useRef(null);
  const dragged = useRef(false);

  const go = useCallback((n) => setIndex((n + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || photo || reduceMotion()) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4500);
    return () => clearInterval(id);
  }, [paused, photo, slides.length]);

  return (
    <section className="gallery section-pad" id="gallery">
      <div className="section-kicker">04 <span>—</span> SNAPSHOTS OF US</div>
      <div className="gallery-intro"><p className="script">Frames I keep close</p><h2>Little moments,<br /><em>big feelings.</em></h2></div>
      <div
        className="carousel" role="region" aria-roledescription="carousel" aria-label="Photo gallery" tabIndex={0}
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") go(index - 1); if (e.key === "ArrowRight") go(index + 1); }}
        onPointerDown={(e) => { startX.current = e.clientX; dragged.current = false; }}
        onPointerUp={(e) => {
          if (startX.current !== null && Math.abs(e.clientX - startX.current) > 40) { dragged.current = true; go(index + (e.clientX < startX.current ? 1 : -1)); }
          startX.current = null;
        }}
      >
        <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((s, i) => (
            <figure className="slide" style={{ "--bg": `url(${s.src})` }} key={s.src} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`} aria-hidden={i !== index}>
              <img src={s.src} alt={s.alt} loading="eager" decoding="async" draggable="false"
                onClick={() => { if (!dragged.current) setPhoto(s); }} />
              <figcaption>{s.caption} <span>♡</span></figcaption>
            </figure>
          ))}
        </div>
        <button type="button" className="car-btn car-prev" aria-label="Previous photo" onClick={() => go(index - 1)}>‹</button>
        <button type="button" className="car-btn car-next" aria-label="Next photo" onClick={() => go(index + 1)}>›</button>
        <div className="car-dots">
          {slides.map((s, i) => (
            <button key={s.src} type="button" className={`dot${i === index ? " is-active" : ""}`} aria-label={`Go to photo ${i + 1}`} aria-current={i === index} onClick={() => go(i)} />
          ))}
        </div>
      </div>
      <Lightbox photo={photo} onClose={() => setPhoto(null)} />
    </section>
  );
}
