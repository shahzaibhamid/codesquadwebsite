'use client';
import { useState } from 'react';
import { check, recommend } from '../../lib/aiEcosystem';

export default function ReadinessCheck() {
  const [answers, setAnswers] = useState({});
  const done = check.questions.every((q) => answers[q.id]);
  const result = done ? check.results[recommend(answers)] : null;

  return (
    <div className="aie-check">
      <form className="aie-check-form" onSubmit={(e) => e.preventDefault()}>
        {check.questions.map((q, qi) => (
          <fieldset key={q.id} className="aie-check-q">
            <legend><span>{qi + 1}</span>{q.label}</legend>
            <div className="aie-check-opts">
              {q.options.map(([value, label]) => (
                <label key={value} className="aie-check-opt">
                  <input
                    type="radio"
                    name={q.id}
                    value={value}
                    checked={answers[q.id] === value}
                    onChange={() => setAnswers((a) => ({ ...a, [q.id]: value }))}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </form>
      <div className={`aie-check-result${result ? ' is-ready' : ''}`} aria-live="polite">
        {result ? (
          <>
            <p className="aie-check-kicker">Our suggestion</p>
            <h3>{result.title}</h3>
            <p>{result.text}</p>
            <div className="aie-check-actions">
              <a className="btn btn-blue" href="/inquiry">Get a Free Assessment</a>
              <button type="button" className="aie-check-reset" onClick={() => setAnswers({})}>Score another task</button>
            </div>
          </>
        ) : (
          <>
            <p className="aie-check-kicker">Your result</p>
            <h3>Think of one task your team repeats</h3>
            <p>Answer the four questions and we will tell you how we would approach it.</p>
            <p className="aie-check-progress">{Object.keys(answers).length} of {check.questions.length} answered</p>
          </>
        )}
      </div>
    </div>
  );
}
