import { useState } from "react";
import { CONFIG } from "../config";
import { Envelopes, Kiss, CouponsAndJar, useSecret } from "./WaitingExtras";

const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };

/** Content below the countdown. Deliberately spoiler-free: nothing about what's inside. */
export default function WaitingPage() {
  const secret = useSecret();
  const [hugs, setHugs] = useState(() => load("hugs", 0));
  const [done, setDone] = useState(() => load("waiting-todos", []));
  const [hint, setHint] = useState(-1);

  const hug = () => setHugs((n) => { localStorage.setItem("hugs", JSON.stringify(n + 1)); return n + 1; });
  const toggle = (i) => setDone((d) => {
    const next = d.includes(i) ? d.filter((x) => x !== i) : [...d, i];
    localStorage.setItem("waiting-todos", JSON.stringify(next));
    return next;
  });

  return (
    <div className="waiting">
      <Envelopes {...secret} />
      <Kiss />
      <section>
        <p className="script">Need a hug?</p>
        <button type="button" className="hug-btn" onClick={hug} aria-label="Get a virtual hug"><span key={hugs} aria-hidden="true">🫂</span></button>
        <p className="wait-hint" aria-live="polite">{hugs ? `${hugs} virtual hug${hugs > 1 ? "s" : ""} so far. I owe you ${hugs} real one${hugs > 1 ? "s" : ""}. ♡` : "Tap for a hug from me."}</p>
      </section>
      <section>
        <p className="script">Your little to-do list</p>
        <ul className="wait-todos">
          {CONFIG.waitingTodos.map((t, i) => (
            <li key={t}><label className={done.includes(i) ? "is-done" : ""}><input type="checkbox" checked={done.includes(i)} onChange={() => toggle(i)} />{t}</label></li>
          ))}
        </ul>
        {done.length === CONFIG.waitingTodos.length && <p className="wait-hint">All done! Such a good girl. Extra kisses for you. 😘</p>}
      </section>
      <section>
        <p className="script">Feeling curious?</p>
        <button type="button" className="button button-primary" onClick={() => setHint((h) => (h + 1) % CONFIG.noHints.length)}>Give me a hint 👀</button>
        <p className="wait-hint" aria-live="polite">{hint < 0 ? " " : CONFIG.noHints[hint]}</p>
      </section>
      <CouponsAndJar {...secret} />
      <p className="wait-end">Until then, I’m counting every second with you. ♡<br /><em>— {CONFIG.yourName}</em></p>
    </div>
  );
}
