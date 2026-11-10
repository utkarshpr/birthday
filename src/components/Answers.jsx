import { CONFIG } from "../config";

export default function Answers() {
  return (
    <section className="answers section-pad" id="answers">
      <div className="section-kicker">02 <span>—</span> THINGS I WANT YOU TO KNOW</div>
      <div className="answers-intro"><p className="script">You asked, my heart answered</p><h2>A few questions,<br /><em>all my honest answers.</em></h2><p className="subcopy">Tap each little envelope. These are some things I want you to know, Motu. ♡</p></div>
      <div className="answers-list">
        {CONFIG.answers.map((a, i) => (
          <details className="answer-card" key={a.question}>
            <summary><span className="answer-number">0{i + 1}</span><span className="answer-question">{a.question}</span><span className="answer-icon" aria-hidden="true">＋</span></summary>
            <div className="answer-body">{a.paragraphs.map((p, k) => <p key={k}>{p}</p>)}</div>
          </details>
        ))}
      </div>
      <p className="answers-signoff">No perfect words, just <em>my whole heart.</em> ♡</p>
    </section>
  );
}
