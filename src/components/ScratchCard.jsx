import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";

export default function ScratchCard() {
  const canvas = useRef(null);
  const [done, setDone] = useState(false);
  const drawing = useRef(false);
  const moves = useRef(0);

  useEffect(() => {
    const c = canvas.current, ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, c.width, c.height);
    g.addColorStop(0, "#e8c36a"); g.addColorStop(0.5, "#f7e3a3"); g.addColorStop(1, "#d9a441");
    ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#8a5a1a"; ctx.font = "600 20px serif"; ctx.textAlign = "center";
    ctx.fillText(CONFIG.scratchHint, c.width / 2, c.height / 2 + 7);
  }, []);

  const scratch = (e) => {
    if (!drawing.current || done) return;
    const c = canvas.current, r = c.getBoundingClientRect(), ctx = c.getContext("2d");
    const x = (e.clientX - r.left) * (c.width / r.width), y = (e.clientY - r.top) * (c.height / r.height);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.fill();
    if (++moves.current % 12 === 0) {
      const d = ctx.getImageData(0, 0, c.width, c.height).data; let clear = 0;
      for (let i = 3; i < d.length; i += 160) if (d[i] === 0) clear++;
      if (clear / (d.length / 160) > 0.5) setDone(true);
    }
  };

  return (
    <section className="scratch section-pad" id="scratch">
      <div className="section-kicker">♡ <span>—</span> A SECRET UNDER THE GOLD</div>
      <div className="scratch-card">
        <p className="scratch-msg">{CONFIG.scratchMessage}</p>
        <canvas ref={canvas} width="560" height="200" className={done ? "gone" : ""} aria-label="Scratch card, drag to scratch"
          onPointerDown={(e) => { drawing.current = true; e.currentTarget.setPointerCapture(e.pointerId); scratch(e); }}
          onPointerMove={scratch} onPointerUp={() => { drawing.current = false; }} onPointerCancel={() => { drawing.current = false; }} />
      </div>
      <button type="button" className="text-button" onClick={() => setDone(true)}>Reveal it for me</button>
    </section>
  );
}
