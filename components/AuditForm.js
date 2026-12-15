'use client';
import { useEffect, useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { submitAuditAction } from '../app/inquiry/actions';
import { assessmentQuestions, stageInfo, bookingUrl, STAGES } from '../lib/assessment';
import { trainingPath } from '../lib/training';
import { PHONE_PATTERN, PHONE_MAX_LENGTH, PHONE_HINT } from '../lib/phone';

const ADVANCE_DELAY_MS = 200;
const HEADER_CLEARANCE_PX = 92; // matches scroll-padding-top in globals.css

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button type="submit" className="btn btn-dark audit-submit" disabled={pending}>{pending ? 'Scoring…' : 'See My Results →'}</button>;
}

function BackButton({ onClick }) {
  const { pending } = useFormStatus();
  return <button type="button" className="audit-back" onClick={onClick} disabled={pending}>← Back</button>;
}

export default function AuditForm() {
  const [state, formAction] = useFormState(submitAuditAction, {});
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({});
  const questions = assessmentQuestions();
  const contactStep = questions.length + 1;
  const [otherText, setOtherText] = useState('');
  const [contact, setContact] = useState({ name: '', email: '', phone: '' });
  const headingRef = useRef(null);
  const advanceTimer = useRef(null);
  const hasMoved = useRef(false);
  const tracked = useRef(false);

  useEffect(() => () => clearTimeout(advanceTimer.current), []);

  // Move focus to each new screen so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (!hasMoved.current) return;
    const heading = headingRef.current;
    heading?.focus({ preventScroll: true });
    // A long screen can leave the page scrolled past the top of a shorter one.
    const card = heading?.closest('.audit-card');
    if (card && card.getBoundingClientRect().top < HEADER_CLEARANCE_PX) card.scrollIntoView({ block: 'start' });
  }, [step, state?.ok]);

  useEffect(() => {
    if (!state?.saved || tracked.current) return;
    tracked.current = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'audit_submitted', ai_stage: state.result?.stage?.n, ai_score: state.result?.score });
  }, [state?.saved, state?.result]);

  const goTo = (next) => {
    clearTimeout(advanceTimer.current);
    hasMoved.current = true;
    setStep(next);
  };

  const choose = (id, option) => {
    setAnswers((prev) => {
      return { ...prev, [id]: option };
    });
    clearTimeout(advanceTimer.current);
    advanceTimer.current = setTimeout(() => goTo(step + 1), ADVANCE_DELAY_MS);
  };

  const typedAnswer = otherText.trim();
  const submitOther = () => {
    if (!typedAnswer) return;
    setAnswers((prev) => ({ ...prev, [questions[step - 1].id]: typedAnswer }));
    goTo(step + 1);
  };

  const updateContact = (e) => setContact((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  if (state?.ok) {
    const r = state.result;
    if (!r) {
      return (
        <div className="audit-card audit-done is-underway">
          <div className="audit-done__icon" aria-hidden="true">✓</div>
          <h2 className="audit-title" ref={headingRef} tabIndex={-1}>Thanks, we have your answers.</h2>
        </div>
      );
    }
    const info = stageInfo(r.stage.n);
    const first = contact.name.trim().split(/\s+/)[0];
    return (
      <div className="audit-card audit-result is-underway">
        <p className="audit-result__kicker">{first ? `${first}, your` : 'Your'} AI adoption result</p>
        <div className="audit-result__top">
          <div className="audit-result__score" aria-label={`Score ${r.score} out of 100`}>
            <strong>{r.score}</strong><span>/100</span>
          </div>
          <h2 className="audit-title" ref={headingRef} tabIndex={-1}>Stage {r.stage.n}: {r.stage.name}</h2>
        </div>
        <ol className="audit-stages" aria-label="AI adoption stages">
          {STAGES.map((s) => <li key={s.n} className={s.n === r.stage.n ? 'is-current' : s.n < r.stage.n ? 'is-past' : ''} title={s.name}><span>Stage {s.n}</span><span className="sr-only">: {s.name}</span></li>)}
        </ol>
        <p className="audit-text">{info.summary}</p>
        <dl className="audit-areas">
          {r.areas.map((a) => (
            <div key={a.id} className={r.focus.includes(a.area) ? 'is-focus' : ''}>
              <dt>{a.area}{r.focus.includes(a.area) ? <em> · biggest opportunity</em> : null}</dt>
              <dd><i style={{ width: `${Math.max(a.value, 4)}%` }} /></dd>
            </div>
          ))}
        </dl>
        <div className="audit-next">
          <h3>Your next three steps</h3>
          <ol>{info.steps.map((t) => <li key={t}>{t}</li>)}</ol>
        </div>
        <div className="audit-book">
          <p>Want to go through your results? Book a free 30-minute call with Shahzaib Hamid and leave with a plan for your next stage.</p>
          <a className="btn btn-blue" href={bookingUrl} target="_blank" rel="noopener noreferrer">Book My Free Results Call</a>
          <a className="audit-book__alt" href={info.offer.href}>{info.offer.text} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    );
  }

  const isContact = step === contactStep;
  const current = questions[step - 1];

  return (
    <div className={`audit-card${step > 1 ? ' is-underway' : ''}`}>
      <div className="audit-progress">
        <p className="audit-count" aria-live="polite">{isContact ? 'Last step: see your results' : `Question ${step} of ${questions.length}`}</p>
        <div className="audit-bar" aria-hidden="true"><span style={{ width: `${(step / contactStep) * 100}%` }} /></div>
      </div>

      {isContact ? (
        <form className="audit-step" key="contact" action={formAction}>
          <h2 className="audit-title" ref={headingRef} tabIndex={-1}>Add your details to unlock your results</h2>
          <p className="audit-text">Your score and next steps appear on the next screen.</p>
          {questions.map((q) => <input key={q.id} type="hidden" name={q.id} value={answers[q.id] || ''} />)}
          <div className="field"><label htmlFor="audit-name">Full Name</label><input type="text" id="audit-name" name="name" value={contact.name} onChange={updateContact} placeholder="Jane Smith" required maxLength={120} autoComplete="name" /></div>
          <div className="field"><label htmlFor="audit-email">Email</label><input type="email" id="audit-email" name="email" value={contact.email} onChange={updateContact} placeholder="jane@yourbusiness.com" required maxLength={200} autoComplete="email" /></div>
          <div className="field"><label htmlFor="audit-phone">Phone Number</label><input type="tel" id="audit-phone" name="phone" value={contact.phone} onChange={updateContact} placeholder="(941) 555-0100" required maxLength={PHONE_MAX_LENGTH} autoComplete="tel" inputMode="tel" pattern={PHONE_PATTERN} title={PHONE_HINT} /></div>
          {/* Honeypot for bots — hidden from people and screen readers. */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
            <label htmlFor="audit-website">Website</label><input type="text" id="audit-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <p className="audit-consent">By submitting, you agree that CodeSquad may contact you about your assessment by phone or email.</p>
          {state?.error ? <p className="inq-err" role="alert">{state.error}</p> : null}
          <SubmitButton />
          <BackButton onClick={() => goTo(step - 1)} />
        </form>
      ) : (
        <div className="audit-step" key={current.id}>
          <fieldset className="audit-fieldset">
            <legend><h2 className="audit-title" ref={headingRef} tabIndex={-1}>{current.question}</h2></legend>
            <div className="audit-options">
              {current.options.map((option) => {
                const selected = answers[current.id] === option;
                return (
                  <button type="button" key={option} className={`audit-opt${selected ? ' is-selected' : ''}`} aria-pressed={selected} onClick={() => choose(current.id, option)}>
                    {option}
                  </button>
                );
              })}
              {current.otherMaxLength ? (
                <div className="audit-other">
                  <input
                    type="text"
                    className={`audit-opt${typedAnswer && answers[current.id] === typedAnswer ? ' is-selected' : ''}`}
                    aria-label="Other business: type your business"
                    placeholder="Other business: type yours"
                    value={otherText}
                    maxLength={current.otherMaxLength}
                    onChange={(e) => setOtherText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') submitOther(); }}
                  />
                  {typedAnswer ? <button type="button" className="btn btn-dark audit-other__next" onClick={submitOther}>Continue</button> : null}
                </div>
              ) : null}
            </div>
          </fieldset>
          {step === 1 && <p className="audit-learner-link">Learning on your own? <a href={trainingPath + '#community'}>Join the free learner community</a>.</p>}
          {step > 1 ? <BackButton onClick={() => goTo(step - 1)} /> : null}
        </div>
      )}
    </div>
  );
}
