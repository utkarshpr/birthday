import { useState } from "react";
import { CONFIG } from "../config";

export default function OpenWhen() {
  const [open, setOpen] = useState(null);
  return (
    <section className="openwhen section-pad" id="open-when">
      <div className="section-kicker">♡ <span>—</span> SEALED NOTES</div>
      <p className="script">Open when…</p>
      <div className="envelopes">
        {CONFIG.openWhen.map((n, i) => (
          <button type="button" key={i} className={`envelope${open === i ? " is-open" : ""}`} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            <span className="env-title">✉ {n.title}</span>
            {open === i && <span className="env-text">{n.text}</span>}
          </button>
        ))}
      </div>
    </section>
  );
}
