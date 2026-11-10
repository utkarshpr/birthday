import { useRef, useState } from "react";
import { CONFIG } from "../config";

export default function Reasons() {
  const [index, setIndex] = useState(null);
  const [count, setCount] = useState(0);
  const last = useRef(-1);
  const total = CONFIG.reasons.length;

  const another = () => {
    let next;
    do { next = Math.floor(Math.random() * total); } while (total > 1 && next === last.current);
    last.current = next;
    setIndex(next);
    setCount((c) => c + 1);
  };

  return (
    <section className="reasons section-pad" id="reasons">
      <div className="section-kicker">06 <span>—</span> A FEW OF MANY</div>
      <div className="reasons-intro"><p className="script">Reasons I love you</p><h2>Press the heart,<br /><em>get a reason.</em></h2></div>
      <div className="reason-card">
        <p className="reason-text" key={count} aria-live="polite">
          {index === null ? "There are far too many to count, so here’s one at a time ♡" : CONFIG.reasons[index]}
        </p>
        <button type="button" className="button button-primary" onClick={another}>
          {index === null ? "Tell me why" : "Another reason"} <span aria-hidden="true">♡</span>
        </button>
        {count > 0 && <p className="reason-count">{count} so far — and I’m not even close to done.</p>}
      </div>
    </section>
  );
}
