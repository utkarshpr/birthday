const WORD = "HAPPY BIRTHDAY".split("");
const COLORS = ["#e8587a", "#f2a65a", "#c0536f", "#e8b04a", "#d9768f"];

/** Sparkling bunting: a string of lettered flags that sway and shimmer. */
export default function BirthdayBanner() {
  let n = 0;
  return (
    <div className="bday-banner" role="img" aria-label="Happy birthday">
      <svg className="bday-string" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8 Q500 70 1000 8" fill="none" stroke="#c0536f" strokeWidth="2" /></svg>
      <div className="bday-flags" aria-hidden="true">
        {WORD.map((ch, i) => ch === " " ? <span key={i} className="bday-gap" /> : (
          <span key={i} className="flag" style={{ "--c": COLORS[n++ % COLORS.length], "--d": `${i * 0.15}s`, "--drop": `${Math.sin((i / (WORD.length - 1)) * Math.PI) * 22}px` }}>
            <b>{ch}</b>
          </span>
        ))}
      </div>
      <div className="bday-sparks" aria-hidden="true">
        {Array.from({ length: 22 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `${(i % 7) * 0.4}s` }}>{i % 3 ? "✦" : "✧"}</i>)}
      </div>
    </div>
  );
}
