import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";

const KINDS = {
  heart: { icon: "♥", points: 1 },
  gold: { icon: "💛", points: 3 },
  broken: { icon: "💔", points: -2 },
};

const roll = (level) => {
  const r = Math.random();
  if (level >= 2 && r < 0.13) return "gold";
  if (level >= 1 && r > 0.8) return "broken";
  return "heart";
};

export default function HeartGame() {
  const LEVELS = CONFIG.gameLevels;
  const [phase, setPhase] = useState("start"); // start | play | cleared | final
  const [level, setLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [pops, setPops] = useState([]);
  const id = useRef(0);
  const cfg = LEVELS[level];

  useEffect(() => {
    if (phase !== "play") return;
    const t = setInterval(() => {
      const h = { id: id.current++, kind: roll(level), left: 5 + Math.random() * 82, dur: cfg.speed * (0.85 + Math.random() * 0.4), big: Math.random() > 0.7 };
      setHearts((a) => [...a.slice(-18), h]);
    }, cfg.spawn);
    return () => clearInterval(t);
  }, [phase, level, cfg.spawn, cfg.speed]);

  useEffect(() => {
    if (phase === "play" && score >= cfg.goal) { setHearts([]); setPhase("cleared"); }
  }, [score, phase, cfg.goal]);

  const tap = (h, e) => {
    const box = e.currentTarget.parentElement.getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    const k = KINDS[h.kind];
    const nextCombo = h.kind === "broken" ? 0 : combo + 1;
    const bonus = nextCombo > 0 && nextCombo % 5 === 0 ? 2 : 0;
    const text = h.kind === "broken" ? "Oh no! −2" : bonus ? `Combo! +${k.points + bonus} 💕` : `+${k.points}`;
    const pop = { id: h.id, text, x: r.left - box.left, y: r.top - box.top };
    setPops((a) => [...a.slice(-5), pop]);
    setTimeout(() => setPops((a) => a.filter((p) => p.id !== pop.id)), 800);
    setCombo(nextCombo);
    setScore((s) => Math.max(0, s + k.points + bonus));
    setHearts((a) => a.filter((x) => x.id !== h.id));
  };

  const play = (n) => { setLevel(n); setScore(0); setCombo(0); setHearts([]); setPops([]); setPhase("play"); };
  const last = level === LEVELS.length - 1;
  const share = `https://wa.me/${CONFIG.whatsappNumber || ""}?text=${encodeURIComponent("I won your heart game! 💖 Every heart is yours.")}`;

  return (
    <section className="game section-pad" id="game">
      <div className="section-kicker">♡ <span>—</span> LET’S PLAY</div>
      <p className="script">Catch my heart</p>
      <div className={`game-box${phase === "final" ? " tall" : ""}`}>
        {phase === "start" && (
          <div className="game-overlay">
            <p>Tap the falling hearts. {LEVELS.length} levels, one little surprise at the end.</p>
            <p className="game-legend">♥ +1 · 💛 +3 · 💔 −2 · 5 in a row = bonus</p>
            <button type="button" className="button button-primary" onClick={() => play(0)}>Start</button>
          </div>
        )}
        {phase === "cleared" && (
          <div className="game-overlay win" aria-live="polite">
            <p>{cfg.message}</p>
            <button type="button" className="button button-primary" onClick={() => (last ? setPhase("final") : play(level + 1))}>{last ? "Open my message 💌" : "Next level"}</button>
          </div>
        )}
        {phase === "final" && (
          <div className="game-final" aria-live="polite">
            {CONFIG.gameFinal.map((p, i) => <p key={i} style={{ animationDelay: `${i * 2.2}s` }}>{p}</p>)}
            <div className="game-final-actions" style={{ animationDelay: `${CONFIG.gameFinal.length * 2.2}s` }}>
              <a className="button button-primary" href={share} target="_blank" rel="noopener noreferrer">Tell {CONFIG.yourName} 💖</a>
              <button type="button" className="text-button" onClick={() => play(0)}>Play again</button>
            </div>
          </div>
        )}
        {phase === "play" && (
          <>
            <div className="game-hud"><span>{cfg.name}</span><b>{score} / {cfg.goal}</b></div>
            <div className="game-progress"><i style={{ width: `${Math.min(100, (score / cfg.goal) * 100)}%` }} /></div>
            {hearts.map((h) => (
              <button key={h.id} type="button" className={`fall-heart ${h.kind}${h.big ? " big" : ""}`} style={{ left: `${h.left}%`, animationDuration: `${h.dur}s` }}
                aria-label={h.kind === "broken" ? "Broken heart, avoid" : "Catch the heart"}
                onPointerDown={(e) => tap(h, e)} onAnimationEnd={() => setHearts((a) => a.filter((x) => x.id !== h.id))}>{KINDS[h.kind].icon}</button>
            ))}
            {pops.map((p) => <span key={p.id} className="game-pop" style={{ left: p.x, top: p.y }}>{p.text}</span>)}
          </>
        )}
      </div>
    </section>
  );
}
