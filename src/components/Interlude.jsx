import { useEffect, useState } from "react";
import { CONFIG } from "../config";

/** Lines that appear one by one after the gate opens, before the main page. */
export default function Interlude({ onDone }) {
  const lines = CONFIG.introLines;
  const [shown, setShown] = useState(1);
  const [out, setOut] = useState(false);
  const finish = () => { setOut(true); setTimeout(onDone, 900); };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => (shown < lines.length ? setShown(shown + 1) : finish()), shown === lines.length ? 5000 : reduce ? 3000 : 4200);
    return () => clearTimeout(id);
  }, [shown]);

  return (
    <div className={`interlude${out ? " out" : ""}`} role="status">
      <div className="interlude-lines">
        {lines.slice(0, shown).map((l, i) => <p key={i} className={i === lines.length - 1 ? "last" : ""}>{l}</p>)}
      </div>
      <button type="button" className="text-button interlude-skip" onClick={finish}>Skip</button>
    </div>
  );
}
