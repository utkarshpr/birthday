import { useState } from "react";
import { CONFIG } from "../config";

export default function Quiz() {
  const Q = CONFIG.quiz;
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);
  const done = i >= Q.length;
  const q = Q[i];

  const pick = (n) => { if (picked !== null) return; setPicked(n); if (n === q.answer) setScore((s) => s + 1); };
  const next = () => { setPicked(null); setI((n) => n + 1); };
  const restart = () => { setI(0); setPicked(null); setScore(0); };

  return (
    <section className="quiz section-pad" id="quiz">
      <div className="section-kicker">♡ <span>—</span> A LITTLE QUIZ</div>
      <p className="script">How well do you know us?</p>
      <div className="quiz-card">
        {!started ? (
          <><p>{Q.length} questions about our story. No pressure, I love you either way. 🙈</p><button type="button" className="button button-primary" onClick={() => setStarted(true)}>Let’s see</button></>
        ) : done ? (
          <>
            <p className="quiz-score">{score} / {Q.length}</p>
            <p>{CONFIG.quizEnd[0]}</p>
            <button type="button" className="text-button" onClick={restart}>Play again</button>
          </>
        ) : (
          <>
            <p className="quiz-count">Question {i + 1} of {Q.length}</p>
            <h3 className="quiz-q">{q.q}</h3>
            <div className="quiz-options">
              {q.options.map((o, n) => (
                <button type="button" key={n} disabled={picked !== null}
                  className={`quiz-opt${picked !== null ? (n === q.answer ? " right" : n === picked ? " wrong" : "") : ""}`} onClick={() => pick(n)}>{o}</button>
              ))}
            </div>
            {picked !== null && (
              <div className="quiz-reply" aria-live="polite">
                <p>{picked === q.answer ? q.right : q.wrong}</p>
                <button type="button" className="button button-primary" onClick={next}>{i + 1 === Q.length ? "See my score" : "Next"}</button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
