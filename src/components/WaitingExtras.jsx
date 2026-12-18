import { useState } from "react";
import { CONFIG } from "../config";

const wa = (text) => `https://wa.me/${CONFIG.whatsappNumber || ""}?text=${encodeURIComponent(text)}`;
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };

/** Whole days since envelopeStart, using the birthday's time zone (negative before the start). */
export const dayNumber = () => {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: CONFIG.timeZone }).format(new Date());
  return Math.round((Date.parse(today) - Date.parse(CONFIG.envelopeStart)) / 864e5);
};
const dateLabel = (i) => new Date(Date.parse(CONFIG.envelopeStart) + i * 864e5).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** One secret code opens both the envelopes and the coupons, and is remembered on this device. */
export function useSecret() {
  const [unlocked, setUnlocked] = useState(() => load("coupon-code", "") === CONFIG.couponCode);
  const onUnlock = () => { localStorage.setItem("coupon-code", JSON.stringify(CONFIG.couponCode)); setUnlocked(true); };
  return { unlocked, onUnlock };
}

function CodeForm({ onUnlock }) {
  const [code, setCode] = useState("");
  const [wrong, setWrong] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (code.trim().toLowerCase() === CONFIG.couponCode.toLowerCase()) onUnlock();
    else setWrong(true);
  };
  return (
    <form className="wait-card" onSubmit={submit}>
      <p>🔐 For your eyes only</p>
      <small>{CONFIG.couponCodeHint}</small>
      <div className="food-row">
        <input type="password" value={code} onChange={(e) => { setCode(e.target.value); setWrong(false); }} placeholder="Secret code" aria-label="Secret code" />
        <button type="submit" className="button button-primary">Unlock</button>
      </div>
      {wrong && <p className="wait-hint" aria-live="polite">Hmm, not that one. Try again, cutie. 🙈</p>}
    </form>
  );
}

export function Envelopes({ unlocked: isOpen, onUnlock }) {
  const notes = CONFIG.dailyEnvelopes;
  const unlocked = Math.min(notes.length, Math.max(0, dayNumber() + 1));
  const [open, setOpen] = useState(unlocked - 1);
  return (
    <section id="while-you-wait">
      <p className="script">One envelope a day</p>
      {!isOpen ? <CodeForm onUnlock={onUnlock} /> : <>
      <div className="wait-card" aria-live="polite">
        {open >= 0 ? <><span className="wait-tag">{dateLabel(open)}</span><p>{notes[open]}</p></> : <p>Your first envelope opens soon. ♡</p>}
        <small>A new one unlocks every day.</small>
      </div>
      <div className="env-grid">
        {notes.map((_, i) => (
          <button type="button" key={i} disabled={i >= unlocked} className={open === i ? "is-on" : ""} onClick={() => setOpen(i)} aria-label={`Envelope for ${dateLabel(i)}${i >= unlocked ? ", locked" : ""}`}>
            <span aria-hidden="true">{i >= unlocked ? "🔒" : "💌"}</span><small>{dateLabel(i)}</small>
          </button>
        ))}
      </div>
      </>}
    </section>
  );
}

export function Kiss() {
  return (
    <section>
      <p className="script">Missing me?</p>
      <a className="button button-primary" href={wa("Sending you a kiss 😘")} target="_blank" rel="noopener noreferrer">Send me a kiss 😘</a>
    </section>
  );
}

// Every Saturday and Sunday from envelopeStart up to the birthday, as day offsets.
const weekendDays = () => {
  const start = Date.parse(CONFIG.envelopeStart), days = Math.round((Date.parse(CONFIG.birthday) - start) / 864e5);
  return Array.from({ length: days + 1 }, (_, i) => i).filter((i) => [0, 6].includes(new Date(start + i * 864e5).getUTCDay()) || CONFIG.couponExtraDates.includes(new Date(start + i * 864e5).toISOString().slice(0, 10)));
};

const HEART_COLORS = ["#e8587a", "#ff8fab", "#c0536f", "#f4a261", "#b980d9"];

/** A glass jar that gains one heart a day; tap it to make the hearts jump. */
function HeartJar({ hearts, total }) {
  const [shaking, setShaking] = useState(false);
  const left = total - hearts;
  return (
    <>
      <button type="button" className={`jar2${shaking ? " shaking" : ""}`} onClick={() => setShaking(true)} onAnimationEnd={(e) => e.target === e.currentTarget && setShaking(false)} aria-label={`${hearts} of ${total} days passed. Shake the jar`}>
        <span className="jar2-lid" aria-hidden="true" />
        <span className="jar2-ribbon" aria-hidden="true">🎀</span>
        <span className="jar2-glass" aria-hidden="true">
          <span className="jar2-hearts">
            {Array.from({ length: hearts }, (_, i) => (
              <span key={i} style={{ color: HEART_COLORS[i % HEART_COLORS.length], "--r": `${((i * 47) % 50) - 25}deg`, animationDelay: `${i * 0.06}s` }}>♥</span>
            ))}
          </span>
          <span className="jar2-label">our days<br /><b>{hearts} / {total}</b></span>
        </span>
        {["✦", "✧", "✦"].map((m, i) => <i key={i} className={`jar2-spark s${i}`} aria-hidden="true">{m}</i>)}
      </button>
      <div className="jar2-bar" aria-hidden="true"><span style={{ width: `${(hearts / total) * 100}%` }} /></div>
      <p className="wait-hint">{left ? `${left} more heart${left === 1 ? "" : "s"} until your day. Tap the jar to shake it ♡` : "The jar is full. Today is yours! 🎉"}</p>
    </>
  );
}

export function CouponsAndJar({ unlocked, onUnlock }) {
  const coupons = CONFIG.coupons;
  const day = dayNumber();
  const unlockDays = weekendDays();
  const [got, setGot] = useState(() => load("coupons-weekend", []));
  const collect = (i) => setGot((g) => { const next = [...g, i]; localStorage.setItem("coupons-weekend", JSON.stringify(next)); return next; });
  const total = CONFIG.dailyEnvelopes.length;
  const hearts = Math.min(total, Math.max(0, day + 1));
  return (
    <>
      <section>
        <p className="script">Love coupons 🔥</p>
        <p className="wait-hint">Only for us. Redeem when you want to, never because you have to. 😘</p>
        {!unlocked ? <CodeForm onUnlock={onUnlock} /> : <div className="coupons">
          {coupons.map((c, i) => (
            <div key={c} className={`coupon${!(day >= unlockDays[i]) ? " locked" : ""}`}>
              {!(day >= unlockDays[i]) ? <><span>A surprise coupon</span><small>Unlocks {dateLabel(unlockDays[i])}</small></>
                : got.includes(i) ? <><span>{c}</span><a href={wa(`I want to redeem my coupon: ${c}`)} target="_blank" rel="noopener noreferrer">Redeem</a></>
                : <><span>{c}</span><button type="button" onClick={() => collect(i)}>Collect</button></>}
            </div>
          ))}
        </div>}
      </section>
      <section>
        <p className="script">Our waiting jar</p>
        <HeartJar hearts={hearts} total={total} />
      </section>
      {CONFIG.goodNightVoice && <section>
        <p className="script">Good night from me</p>
        <audio controls preload="none" src={CONFIG.goodNightVoice} />
      </section>}
    </>
  );
}
