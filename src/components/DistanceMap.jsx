import { CONFIG } from "../config";

export default function DistanceMap() {
  const { from, to, km } = CONFIG.distance || {};
  if (!km) return null;
  return (
    <section className="distance section-pad" id="distance">
      <div className="section-kicker">♡ <span>—</span> NO MATTER THE MILES</div>
      <svg viewBox="0 0 400 140" className="dist-svg" role="img" aria-label={`${km} kilometres between ${from} and ${to}`}>
        <path id="route" d="M40 100 Q200 -20 360 100" fill="none" stroke="#e8587a" strokeWidth="2" strokeDasharray="5 6" />
        <circle cx="40" cy="100" r="6" fill="#e8587a" /><circle cx="360" cy="100" r="6" fill="#e8587a" />
        <text x="40" y="124" textAnchor="middle" fontSize="12" fill="currentColor">{from}</text>
        <text x="360" y="124" textAnchor="middle" fontSize="12" fill="currentColor">{to}</text>
        <text fontSize="18" textAnchor="middle" dy="5"><textPath href="#route" startOffset="0%">♥<animate attributeName="startOffset" from="0%" to="100%" dur="6s" repeatCount="indefinite" /></textPath></text>
      </svg>
      <p className="dist-text"><strong>{km} km</strong> apart, still thinking of you. ♡</p>
    </section>
  );
}
