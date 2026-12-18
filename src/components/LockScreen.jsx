import { useMemo } from "react";
import { CONFIG } from "../config";
import WaitingPage from "./WaitingPage";

const pad = (n) => String(n).padStart(2, "0");

export default function LockScreen({ countdown }) {
  const petals = useMemo(() => Array.from({ length: 18 }, (_, i) => ({
    glyph: i % 3 === 0 ? "♡" : "✧",
    style: {
      left: `${Math.random() * 100}%`,
      animationDuration: `${9 + Math.random() * 12}s`,
      animationDelay: `${Math.random() * 12}s`,
      fontSize: `${10 + Math.random() * 12}px`,
    },
  })), []);
  const stars = useMemo(() => Array.from({ length: 70 }, () => ({
    left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
    "--s": `${1 + Math.random() * 2}px`, "--d": `${2 + Math.random() * 4}s`, "--delay": `${Math.random() * 5}s`,
  })), []);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const units = [["days", countdown.days], ["hours", countdown.hours], ["minutes", countdown.minutes], ["seconds", countdown.seconds]];

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <main className="locked-screen lock-night" onPointerMove={onMove}>
        <div className="aurora aurora-a" aria-hidden="true" /><div className="aurora aurora-b" aria-hidden="true" /><div className="aurora aurora-c" aria-hidden="true" />
        <div className="starfield" aria-hidden="true">{stars.map((st, i) => <i key={i} style={st} />)}</div>
        <div className="lock-spotlight" aria-hidden="true" />
        <div className="lock-orbit orbit-one" /><div className="lock-orbit orbit-two" />
        <div className="lock-content">
          <div className="eyebrow"><span className="sparkle">✦</span> A little something for you <span className="sparkle">✦</span></div>
          <div className="lock-heart" aria-hidden="true">♡</div>
          <p className="script lock-prelude">For my favorite person</p>
          <h1>Our little world<br /><em>opens soon.</em></h1>
          <div className="lock-message">
            {countdown.error
              ? <p>A birthday detail needs fixing in src/config.js before the countdown can begin.</p>
              : CONFIG.lockMessage.split(/(?<=💖|\.)\s+(?!♡)/u).map((line, i) => <p key={i} style={{ "--i": i }}>{line}</p>)}
          </div>
          <div className="countdown" role="timer" aria-live="off" aria-label="Time remaining until the birthday">
            {units.map(([label, value], i) => (
              <div key={label}><span key={value} className="tick">{pad(value)}</span><small>{label}</small></div>
            ))}
          </div>
          <p className="lock-foot">Can’t wait to hug you, my baby ♡</p>
          <a className="scroll-hint" href="#while-you-wait">Scroll, there’s more ↓</a>
        </div>
        <div className="petal-field" aria-hidden="true">
          {petals.map((p, i) => <span key={i} className="petal" style={p.style}>{p.glyph}</span>)}
        </div>
      </main>
      <WaitingPage />
    </>
  );
}
