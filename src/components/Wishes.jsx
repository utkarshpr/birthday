import { useMemo, useRef, useState } from "react";
import { CONFIG } from "../config";

export default function Wishes() {
  const dialog = useRef(null);
  const [opened, setOpened] = useState(false);
  const confetti = useMemo(() => Array.from({ length: 44 }, () => ({
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 1.1}s`,
    animationDuration: `${2.1 + Math.random() * 1.8}s`,
  })), []);

  return (
    <section className="wishes section-pad" id="wishes">
      <div className="wish-stars" aria-hidden="true">✧　·　✦　·　✧</div>
      <div className="section-kicker">07 <span>—</span> ONE MORE THING</div>
      <p className="script">Make a wish, birthday girl</p>
      <h2>May your year be as<br /><em>wonderful as you are.</em></h2>
      <p className="wish-copy">Here’s to more belly laughs, slow mornings, spontaneous plans, favorite songs, and a lifetime of choosing each other.</p>
      <button className="button button-light" aria-haspopup="dialog" aria-controls="love-dialog" onClick={() => { setOpened(true); dialog.current.showModal(); }}>
        <span aria-hidden="true">✉</span> Open my little letter <span>♡</span>
      </button>
      <div className="confetti" aria-hidden="true">
        {opened && confetti.map((style, i) => <span key={i} className="confetti-piece" style={style} />)}
      </div>
      <dialog ref={dialog} id="love-dialog" className="love-dialog" aria-labelledby="love-dialog-title" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <article className="love-letter-shell">
          <button className="love-dialog-close" type="button" aria-label="Close the birthday letter" onClick={() => dialog.current.close()}>×</button>
          <div className="letter-envelope-top" aria-hidden="true"><span className="envelope-seal">♡</span></div>
          <p className="script love-letter-kicker">A little letter, sealed with love</p>
          <h3 id="love-dialog-title">For my favorite person</h3>
          <div className="surprise-message">{CONFIG.surpriseMessage.map((p, i) => <p key={i}>{p}</p>)}</div>
          <p className="love-letter-signoff">All my love,<br /><em>{CONFIG.yourName}</em> ♡</p>
        </article>
      </dialog>
    </section>
  );
}
