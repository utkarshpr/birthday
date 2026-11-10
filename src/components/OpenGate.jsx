import { useEffect, useState } from "react";
import { CONFIG } from "../config";
import Confetti from "./Confetti";

/** "Tap to open" screen: a real user gesture that also lets music start with sound. */
export default function OpenGate({ onOpen }) {
  const [leaving, setLeaving] = useState(false);
  const [burst, setBurst] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const open = (withMusic) => {
    setBurst(true);
    setLeaving(true);
    setTimeout(() => onOpen(withMusic), 700);
  };

  return (
    <>
      <div className={`open-gate${leaving ? " is-leaving" : ""}`} role="dialog" aria-modal="true" aria-label="Open your birthday world">
        <div className="open-gate-inner">
          <div className="open-gate-heart" aria-hidden="true">♡</div>
          <p className="script">It’s time, {CONFIG.herName}</p>
          <h1>Your little world<br /><em>is ready.</em></h1>
          <div className="open-gate-actions">
            <button className="button button-primary" onClick={() => open(true)} autoFocus>Open with music <span aria-hidden="true">♪</span></button>
            <button className="text-button" onClick={() => open(false)}>Open quietly</button>
          </div>
        </div>
      </div>
      {burst && <Confetti />}
    </>
  );
}
