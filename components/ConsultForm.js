'use client';
import { useEffect, useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { submitConsultAction } from '../app/consultations/actions';
import { consultQuestions, consultCalendlyUrl, skoolUrl, isStudent, wordCount } from '../lib/consultForm';
import { trainingPath } from '../lib/training';

const ADVANCE_DELAY_MS = 200;

function SubmitButton({ label }) {
  const { pending } = useFormStatus();
  return <button type="submit" className="btn btn-dark audit-submit" disabled={pending}>{pending ? 'Sending…' : label}</button>;
}

export default function ConsultForm() {
  const [state, formAction] = useFormState(submitConsultAction, {});
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({});
  const [typed, setTyped] = useState({});
  const [contact, setContact] = useState({ name: '', email: '' });
  const headingRef = useRef(null);
  const timer = useRef(null);
  const moved = useRef(false);
  const questions = consultQuestions(answers);
  const student = isStudent(answers.profession);
  const contactStep = questions.length + 1;

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { if (moved.current) headingRef.current?.focus({ preventScroll: true }); }, [step, state?.ok]);

  // Answers saved: send them on to Calendly (students stay here).
  useEffect(() => {
    if (!state?.ok) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'consult_form_submitted', student: Boolean(state.student) });
    if (state.student) return;
    const t = setTimeout(() => { window.location.href = consultCalendlyUrl; }, 1200);
    return () => clearTimeout(t);
  }, [state?.ok, state?.student]);

  const goTo = (n) => { clearTimeout(timer.current); moved.current = true; setStep(n); };
  const choose = (id, option) => {
    setAnswers((p) => ({ ...p, [id]: option }));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => goTo(step + 1), ADVANCE_DELAY_MS);
  };
  const saveTyped = (id, minWords = 0) => {
    const v = (typed[id] || '').trim();
    if (!v || wordCount(v) < minWords) return;
    setAnswers((p) => ({ ...p, [id]: v }));
    goTo(step + 1);
  };

  if (state?.ok && state.student) {
    return (
      <div className="audit-card audit-done">
        <div className="audit-done__icon" aria-hidden="true">✓</div>
        <h3 className="audit-title" ref={headingRef} tabIndex={-1}>Thanks, we have your details.</h3>
        <p className="audit-text">Executive consultations are built for business owners and teams, so we won’t book a call. The best place to learn is our free community on Skool, where Shahzaib shares lessons, and our training programs.</p>
        <div className="cons-student-links">
          <a className="btn btn-blue" href={skoolUrl} target="_blank" rel="noopener noreferrer">Join the free Skool community</a>
          <a className="audit-book__alt" href={trainingPath}>See AI training <span aria-hidden="true">→</span></a>
        </div>
      </div>
    );
  }

  if (state?.ok) {
    return (
      <div className="audit-card audit-done">
        <div className="audit-done__icon" aria-hidden="true">✓</div>
        <h3 className="audit-title" ref={headingRef} tabIndex={-1}>Thanks! Taking you to booking…</h3>
        <p className="audit-text">If nothing happens, <a href={consultCalendlyUrl}>open the booking page</a>.</p>
      </div>
    );
  }

  const isContact = step === contactStep;
  const q = questions[step - 1];
  const words = q?.minWords ? wordCount(typed[q.id]) : 0;

  return (
    <div className="audit-card cons-form">
      <div className="audit-progress">
        <p className="audit-count" aria-live="polite">{isContact ? 'Last step: your details' : `Question ${step} of ${questions.length}`}</p>
        <div className="audit-bar" aria-hidden="true"><span style={{ width: `${(step / contactStep) * 100}%` }} /></div>
      </div>

      {isContact ? (
        <form className="audit-step" key="contact" action={formAction}>
          <h3 className="audit-title" ref={headingRef} tabIndex={-1}>Who should Shahzaib expect?</h3>
          {questions.map((x) => <input key={x.id} type="hidden" name={x.id} value={answers[x.id] || ''} />)}
          <div className="field"><label htmlFor="cons-name">Full Name</label><input id="cons-name" name="name" type="text" required maxLength={120} autoComplete="name" placeholder="Jane Smith" value={contact.name} onChange={(e) => setContact((p) => ({ ...p, name: e.target.value }))} /></div>
          <div className="field"><label htmlFor="cons-email">Email</label><input id="cons-email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="jane@yourbusiness.com" value={contact.email} onChange={(e) => setContact((p) => ({ ...p, email: e.target.value }))} /></div>
          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
            <label htmlFor="cons-website">Website</label><input type="text" id="cons-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <p className="audit-consent">{student ? 'We’ll keep you posted about learning resources and community events.' : 'Next you’ll pick a time on Calendly. We only use your answers to prepare for the call.'}</p>
          {state?.error ? <p className="inq-err" role="alert">{state.error}</p> : null}
          <SubmitButton label={student ? 'Send My Details →' : 'Continue to Booking →'} />
          <button type="button" className="audit-back" onClick={() => goTo(step - 1)}>← Back</button>
        </form>
      ) : (
        <div className="audit-step" key={q.id}>
          <h3 className="audit-title" ref={headingRef} tabIndex={-1}>{q.question}</h3>
          {q.text ? (
            <div className="cons-form__text">
              <div className="field">
                <label htmlFor={`cons-${q.id}`} className="sr-only">{q.question}</label>
                <textarea id={`cons-${q.id}`} rows={5} maxLength={q.maxLength} placeholder="e.g. Our team spends hours every week on reports and follow-ups, and I’m not sure which AI tools to trust." value={typed[q.id] || ''} onChange={(e) => setTyped((p) => ({ ...p, [q.id]: e.target.value }))} />
              </div>
              <p className={`cons-words${words >= q.minWords ? ' is-done' : ''}`} aria-live="polite">{words >= q.minWords ? `${words} words ✓` : `${words} / ${q.minWords} words minimum`}</p>
              <button type="button" className="btn btn-dark" disabled={words < q.minWords} onClick={() => saveTyped(q.id, q.minWords)}>Continue</button>
            </div>
          ) : (
            <div className="audit-options">
              {q.options.map((o) => (
                <button type="button" key={o} className={`audit-opt${answers[q.id] === o ? ' is-selected' : ''}`} aria-pressed={answers[q.id] === o} onClick={() => choose(q.id, o)}>{o}</button>
              ))}
              {q.otherMaxLength ? (
                <div className="audit-other">
                  <input type="text" className="audit-opt" aria-label="Other: type yours" placeholder="Something else: type yours" maxLength={q.otherMaxLength} value={typed[q.id] || ''} onChange={(e) => setTyped((p) => ({ ...p, [q.id]: e.target.value }))} onKeyDown={(e) => { if (e.key === 'Enter') saveTyped(q.id); }} />
                  {(typed[q.id] || '').trim() ? <button type="button" className="btn btn-dark audit-other__next" onClick={() => saveTyped(q.id)}>Continue</button> : null}
                </div>
              ) : null}
            </div>
          )}
          {step > 1 ? <button type="button" className="audit-back" onClick={() => goTo(step - 1)}>← Back</button> : null}
        </div>
      )}
    </div>
  );
}
