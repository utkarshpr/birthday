import { useEffect, useMemo, useState } from "react";

/** In the evening: a field of twinkling stars and an occasional shooting star to wish on. */
export default function NightSky() {
  const stars = useMemo(() => Array.from({ length: 36 }, () => ({ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, d: `${Math.random() * 4}s`, s: 2 + Math.random() * 3 })), []);
  const [shoot, setShoot] = useState(false);
  const [wished, setWished] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setShoot(true), 14000);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <div className="night-sky" aria-hidden="true">{stars.map((st, i) => <i key={i} style={{ left: st.left, top: st.top, width: st.s, height: st.s, animationDelay: st.d }} />)}</div>
      {shoot && <button type="button" className="shooting" aria-label="A shooting star, tap to make a wish" onAnimationEnd={() => setShoot(false)} onClick={() => { setShoot(false); setWished(true); setTimeout(() => setWished(false), 3500); }}>✦</button>}
      {wished && <div className="secret-note" role="status">Wish made on a shooting star ✨<small>I hope it comes true, my love.</small></div>}
    </>
  );
}
