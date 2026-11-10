import { useEffect, useMemo } from "react";

/** One-shot full-screen confetti burst; calls onDone when the pieces have fallen. */
export default function Confetti({ count = 90, onDone }) {
  const pieces = useMemo(() => Array.from({ length: count }, () => ({
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 0.9}s`,
    animationDuration: `${2.2 + Math.random() * 2}s`,
  })), [count]);
  useEffect(() => { const id = setTimeout(() => onDone?.(), 5200); return () => clearTimeout(id); }, [onDone]);
  return <div className="confetti-burst" aria-hidden="true">{pieces.map((style, i) => <span key={i} className="confetti-piece" style={style} />)}</div>;
}
