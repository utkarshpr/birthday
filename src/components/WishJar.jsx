import { useState } from "react";

const KEY = "wish-jar";

export default function WishJar() {
  const [wishes, setWishes] = useState(() => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } });
  const [text, setText] = useState("");
  const [drop, setDrop] = useState(false);

  const add = (e) => {
    e.preventDefault();
    const w = text.trim(); if (!w) return;
    const next = [...wishes, w]; setWishes(next); localStorage.setItem(KEY, JSON.stringify(next));
    setText(""); setDrop(true); setTimeout(() => setDrop(false), 1200);
  };

  return (
    <section className="jar section-pad" id="wish-jar">
      <div className="section-kicker">♡ <span>—</span> THE WISH JAR</div>
      <p className="script">Write a wish, drop it in</p>
      <div className="jar-art" aria-hidden="true">
        {drop && <span className="slip">✉</span>}
        <span className="jar-body">🫙</span>
        <span className="jar-count">{wishes.length}</span>
      </div>
      <form className="jar-form" onSubmit={add}>
        <input value={text} maxLength={120} onChange={(e) => setText(e.target.value)} placeholder="I wish for…" aria-label="Your wish" />
        <button type="submit" className="button button-primary">Drop it in</button>
      </form>
      <p className="jar-note">{wishes.length ? `${wishes.length} wish${wishes.length > 1 ? "es" : ""} in the jar. ` : ""}I’ll make every one come true. ♡</p>
    </section>
  );
}
