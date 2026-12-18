import { useEffect, useState } from "react";

/** A short dark moment when the clock strikes midnight, before the site opens. */
export default function MidnightReveal({ onDone }) {
  const [out, setOut] = useState(false);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const a = setTimeout(() => setOut(true), 5200), b = setTimeout(onDone, 6200);
    return () => { clearTimeout(a); clearTimeout(b); document.body.style.overflow = ""; };
  }, [onDone]);
  return (
    <div className={`midnight${out ? " out" : ""}`} role="status" onClick={() => { setOut(true); setTimeout(onDone, 800); }}>
      <p className="mid-1">It’s midnight…</p>
      <h1 className="mid-2">Happy birthday</h1>
      <p className="mid-3">my love ♡</p>
    </div>
  );
}
