import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";

export default function DrawHeart() {
  const canvas = useRef(null);
  const drawing = useRef(false);
  const [inked, setInked] = useState(false);

  const clear = () => {
    const c = canvas.current, ctx = c.getContext("2d");
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#fffaf5"; ctx.fillRect(0, 0, c.width, c.height);
    setInked(false);
  };
  useEffect(clear, []);

  const pos = (e) => {
    const c = canvas.current, r = c.getBoundingClientRect();
    return [(e.clientX - r.left) * (c.width / r.width), (e.clientY - r.top) * (c.height / r.height)];
  };
  const down = (e) => { drawing.current = true; e.currentTarget.setPointerCapture(e.pointerId); const ctx = canvas.current.getContext("2d"); ctx.beginPath(); ctx.moveTo(...pos(e)); };
  const move = (e) => {
    if (!drawing.current) return;
    const ctx = canvas.current.getContext("2d");
    ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#e8587a";
    ctx.lineTo(...pos(e)); ctx.stroke(); setInked(true);
  };

  const send = () => {
    const text = `I drew you a heart ♡ (from my birthday world)`;
    const fallback = () => window.open(`https://wa.me/${CONFIG.whatsappNumber || ""}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    canvas.current.toBlob(async (blob) => {
      const file = new File([blob], "my-heart.png", { type: "image/png" });
      try {
        if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text }); return; }
      } catch { /* cancelled or unsupported */ }
      fallback();
    });
  };

  return (
    <section className="draw section-pad" id="draw">
      <div className="section-kicker">♡ <span>—</span> YOUR TURN</div>
      <p className="script">Draw a heart for me</p>
      <canvas ref={canvas} width="560" height="360" className="draw-canvas" aria-label="Drawing pad"
        onPointerDown={down} onPointerMove={move} onPointerUp={() => { drawing.current = false; }} onPointerCancel={() => { drawing.current = false; }} />
      <div className="draw-actions">
        <button type="button" className="text-button" onClick={clear}>Clear</button>
        <button type="button" className="button button-primary" disabled={!inked} onClick={send}>Send it to {CONFIG.yourName} 💌</button>
      </div>
    </section>
  );
}
