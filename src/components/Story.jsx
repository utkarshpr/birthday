import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";
import Lightbox from "./Lightbox";

export default function Story() {
  const [photo, setPhoto] = useState(null);
  const line = useRef(null);

  // Fill the vertical line with colour as the timeline scrolls through the viewport.
  useEffect(() => {
    const el = line.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = (innerHeight * 0.6 - r.top) / r.height;
      el.style.setProperty("--p", `${Math.min(1, Math.max(0, p)) * 100}%`);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="story section-pad" id="story">
      <div className="section-kicker">03 <span>—</span> THE BEST PLOT TWIST</div>
      <div className="story-intro"><p className="script">Once upon our time</p><h2>My favorite story<br /><em>is the one with you.</em></h2><p className="subcopy">A few little scenes from the story I never want to stop telling.</p></div>
      <div className="timeline" ref={line}>
        {CONFIG.memories.map((m, i) => (
          <article className="moment" key={m.title}>
            <div className="moment-photo">
              {m.image ? (
                <button type="button" className="photo-button" aria-label={`Enlarge photo: ${m.title}`} onClick={() => setPhoto({ src: m.image, alt: `Memory ${i + 1}: ${m.title}`, caption: m.title })}>
                  <img src={m.image} alt={`Memory ${i + 1}: ${m.title}`} loading="lazy" decoding="async" />
                </button>
              ) : (
                <span className="memory-placeholder"><span className="memory-symbol">♡</span><span className="memory-caption">ADD A PHOTO FROM THIS DAY</span></span>
              )}
            </div>
            <span className="moment-date">{m.date}</span>
            <h3>{m.title}</h3><p>{m.text}</p>
          </article>
        ))}
      </div>
      <p className="timeline-note">And the best part? <em>We’re still writing it.</em></p>
      <Lightbox photo={photo} onClose={() => setPhoto(null)} />
    </section>
  );
}
