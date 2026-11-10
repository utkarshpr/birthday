import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";

const PARAGRAPHS = [
  "Happy birthday to my favorite person. Somehow, every ordinary day gets a little brighter when you’re in it. Your laugh is still my favorite sound, and being loved by you is my favorite feeling.",
  "I hope this next trip around the sun brings you the same joy, comfort, and magic you bring into my life. Thank you for being exactly who you are—and for letting me be by your side.",
  "Here’s to all the little moments still waiting for us. I love you more than all the words I could fit on this page.",
];
const TOTAL = PARAGRAPHS.reduce((n, p) => n + p.length, 0);

export default function Letter() {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState(0);
  const started = useRef(false);

  // Type the letter out once, the first time it's opened. Reduced-motion users get it all at once.
  useEffect(() => {
    if (!open || started.current) return;
    started.current = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setTyped(TOTAL); return; }
    const id = setInterval(() => setTyped((n) => { if (n >= TOTAL) { clearInterval(id); return n; } return n + 1; }), 22);
    return () => clearInterval(id);
  }, [open]);

  let remaining = typed;
  const shown = PARAGRAPHS.map((p) => { const part = p.slice(0, Math.max(0, remaining)); remaining -= p.length; return part; });
  const done = typed >= TOTAL;
  const lastIdx = shown.reduce((acc, t, i) => (t ? i : acc), -1);

  return (
    <section className="letter section-pad" id="letter">
      <div className="section-kicker">01 <span>—</span> FROM MY HEART</div>
      <div className="letter-layout">
        <div className="section-heading"><p className="script">A little note</p><h2>To the one who<br /><em>makes life lovely.</em></h2><p className="subcopy">Some things are too big for a text, so I gave them a whole page.</p></div>
        <article className="letter-card">
          <div className="letter-top"><span>MY DEAREST {CONFIG.herName.toUpperCase()},</span><span className="letter-stamp">♡</span></div>
          <div className={`letter-content ${open ? "expanded" : "collapsed"}`} onClick={() => setTyped(TOTAL)}>
            {!open && <p className="letter-sealed">A letter is waiting for you ✉</p>}
            {open && (
              <>
                <span className="sr-only">{PARAGRAPHS.join(" ")} Always yours, {CONFIG.yourName}</span>
                <div aria-hidden="true">
                  {shown.map((t, i) => t && <p key={i}>{t}{!done && i === lastIdx ? <span className="caret" /> : null}</p>)}
                  {done && <p className="signature">Always yours,<br /><em>{CONFIG.yourName}</em> ♡</p>}
                </div>
              </>
            )}
          </div>
          <button className="text-button" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? "Fold my letter" : "Read my letter"} <span>{open ? "↑" : "↓"}</span>
          </button>
        </article>
      </div>
    </section>
  );
}
