import { CONFIG } from "../config";

export default function Promises() {
  return (
    <section className="promises section-pad" id="promises">
      <div className="section-kicker">♡ <span>—</span> MY PROMISES</div>
      <p className="script">Things I promise you</p>
      <ul className="promise-list">
        {CONFIG.promises.map((p, i) => <li key={i} style={{ "--i": i }}><span aria-hidden="true">♡</span>{p}</li>)}
      </ul>
    </section>
  );
}
