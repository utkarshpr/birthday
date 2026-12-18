import { useState } from "react";
import { CONFIG } from "../config";

export default function DateWheel() {
  const ideas = CONFIG.dateIdeas, n = ideas.length;
  const [rot, setRot] = useState(0);
  const [pick, setPick] = useState(null);
  const [spinning, setSpinning] = useState(false);

  const spin = () => {
    if (spinning) return;
    const i = Math.floor(Math.random() * n);
    const target = 360 * 6 + (360 - (i + 0.5) * (360 / n));
    setSpinning(true); setPick(null);
    setRot((r) => r - (r % 360) + target);
    setTimeout(() => { setPick(i); setSpinning(false); }, 4200);
  };

  const colors = ["#f6b8c6", "#fbe0a8", "#e8939f", "#f8cfa0", "#d9768f", "#f4d8b4"];
  const seg = 360 / n;
  const pt = (deg, r) => [100 + r * Math.sin((deg * Math.PI) / 180), 100 - r * Math.cos((deg * Math.PI) / 180)];

  return (
    <section className="wheel section-pad" id="wheel">
      <div className="section-kicker">♡ <span>—</span> OUR NEXT ADVENTURE</div>
      <p className="script">Where should we go next?</p>
      <div className="wheel-wrap">
        <span className="wheel-pointer" aria-hidden="true">▼</span>
        <svg viewBox="0 0 200 200" className="wheel-svg" style={{ transform: `rotate(${rot}deg)`, transition: spinning ? "transform 4.2s cubic-bezier(.15,.7,.1,1)" : "none" }} aria-hidden="true">
          {ideas.map((t, i) => {
            const [x1, y1] = pt(i * seg, 98), [x2, y2] = pt((i + 1) * seg, 98), [tx, ty] = pt((i + 0.5) * seg, 62);
            return (
              <g key={i}>
                <path d={`M100 100 L${x1} ${y1} A98 98 0 0 1 ${x2} ${y2} Z`} fill={colors[i % colors.length]} stroke="#fff" strokeWidth="1.5" />
                <text x={tx} y={ty} transform={`rotate(${(i + 0.5) * seg} ${tx} ${ty})`} textAnchor="middle" fontSize="7.5" fill="#5b263e" fontWeight="600">{t.length > 16 ? t.slice(0, 15) + "…" : t}</text>
              </g>
            );
          })}
          <circle cx="100" cy="100" r="9" fill="#fff" stroke="#e8587a" strokeWidth="2" />
        </svg>
      </div>
      <button type="button" className="button button-primary" onClick={spin} disabled={spinning}>{spinning ? "Spinning…" : "Spin the wheel"}</button>
      {pick !== null && <p className="wheel-result" aria-live="polite">Let’s go: <strong>{ideas[pick]}</strong> ♡</p>}
    </section>
  );
}
