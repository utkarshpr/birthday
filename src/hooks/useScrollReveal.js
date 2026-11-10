import { useEffect } from "react";

const SELECTOR = ".section-kicker, .section-heading, .letter-card, .answers-intro, .answer-card, .story-intro, .moment, .gallery-intro, .carousel, .music-heading, .music-player, .song-card, .wishes > *:not(dialog)";

/** Fades sections in as they scroll into view (skipped for reduced-motion users). */
export function useScrollReveal(enabled) {
  useEffect(() => {
    if (!enabled || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = [...document.querySelectorAll(SELECTOR)];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    elements.forEach((el, i) => {
      el.classList.add("story-reveal");
      el.style.setProperty("--reveal-delay", `${(i % 4) * 90}ms`);
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [enabled]);
}
