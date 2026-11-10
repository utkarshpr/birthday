import { useEffect, useState } from "react";

/** Tapping empty space anywhere on the page releases a little floating heart. */
export default function HeartPops() {
  const [hearts, setHearts] = useState([]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const onDown = (e) => {
      if (e.target.closest("a, button, summary, input, textarea, dialog, iframe, audio, .carousel")) return;
      const heart = { id: id++, x: e.clientX, y: e.clientY, drift: Math.round((Math.random() - 0.5) * 70), duration: 1.1 + Math.random() * 0.6 };
      setHearts((h) => [...h.slice(-12), heart]);
      setTimeout(() => setHearts((h) => h.filter((x) => x.id !== heart.id)), heart.duration * 1000 + 100);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);
  return hearts.map((h) => (
    <span key={h.id} className="heart-particle" aria-hidden="true" style={{ left: h.x - 10, top: h.y - 12, "--drift": `${h.drift}px`, "--duration": `${h.duration}s` }}>♡</span>
  ));
}
