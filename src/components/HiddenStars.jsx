import { useState } from "react";
import { CONFIG } from "../config";

const SPOTS = [["12%", "8%"], ["88%", "22%"], ["7%", "52%"], ["91%", "78%"]];

/** A few tiny stars scattered down the page; tapping one reveals a secret note. */
export default function HiddenStars() {
  const [found, setFound] = useState([]);
  const [note, setNote] = useState(null);
  const notes = CONFIG.hiddenNotes;
  const tap = (i) => {
    setNote(notes[i % notes.length]);
    setFound((f) => (f.includes(i) ? f : [...f, i]));
    clearTimeout(HiddenStars.t);
    HiddenStars.t = setTimeout(() => setNote(null), 4500);
  };
  return (
    <>
      {SPOTS.map(([left, top], i) => (
        <button key={i} type="button" className={`secret-star${found.includes(i) ? " found" : ""}`} style={{ left, top }} aria-label="A tiny star" onClick={() => tap(i)}>✦</button>
      ))}
      {note && <div className="secret-note" role="status">{note}<small>{found.length} of {SPOTS.length} stars found</small></div>}
    </>
  );
}
