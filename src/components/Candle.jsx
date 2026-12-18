import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";

export default function Candle() {
  const [lit, setLit] = useState(true);
  const [mic, setMic] = useState(false);
  const stream = useRef(null);
  const stop = () => { stream.current?.getTracks().forEach((t) => t.stop()); stream.current = null; };
  const blow = () => { setLit(false); stop(); };
  useEffect(() => stop, []);

  const listen = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.current = s; setMic(true);
      const ctx = new AudioContext(), an = ctx.createAnalyser(); an.fftSize = 256;
      ctx.createMediaStreamSource(s).connect(an);
      const buf = new Uint8Array(an.frequencyBinCount);
      const tick = () => {
        if (!stream.current) { ctx.close(); return; }
        an.getByteFrequencyData(buf);
        if (buf.reduce((a, b) => a + b, 0) / buf.length > 60) { blow(); ctx.close(); return; }
        requestAnimationFrame(tick);
      };
      tick();
    } catch { /* mic denied: tapping still works */ }
  };

  return (
    <section className="candle section-pad" id="candle">
      <div className="section-kicker">♡ <span>—</span> MAKE A WISH</div>
      <p className="script">Close your eyes…</p>
      <div className={`cake-stage ${lit ? "" : "out"}`}>
        <span className="cake-glow" aria-hidden="true" />
        <span className="cake-ring" aria-hidden="true" />
        {["✦", "♡", "✧", "♡", "✦", "✧"].map((m, i) => <i key={i} className={`orbit-spark o${i}`} aria-hidden="true">{m}</i>)}
        <button type="button" className={`cake ${lit ? "" : "out"}`} onClick={blow} aria-label="Blow out the candle">
          <span className="flame" aria-hidden="true" /><span className="wick" aria-hidden="true" /><span className="cake-body" aria-hidden="true">🧁</span>
        </button>
        <span className="cake-plate" aria-hidden="true" />
      </div>
      {lit ? (
        <>
          <p className="candle-hint">Think of the thing you want most, then blow, or tap the candle.</p>
          {!mic && <button type="button" className="button button-primary" onClick={listen}>Blow with my microphone 🎤</button>}
        </>
      ) : (
        <p className="candle-hint wished" aria-live="polite">Wish made. I’ll spend my life helping it come true, {CONFIG.herName}. ♡<br /><em>— {CONFIG.yourName}</em></p>
      )}
    </section>
  );
}
