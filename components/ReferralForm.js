'use client';
import { useEffect, useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { submitReferralAction } from '../app/discussion/actions';
import {
  PUBLIC_FORM, publicHelpOptions, referralHelpOptions, referralCalendlyUrl, referralContact,
} from '../lib/referrals';

// Pushes a tracking event for Google Tag Manager.
function track(event, data = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-blue ref-submit" disabled={pending}>
      {pending ? 'Sending…' : <>Let’s talk <span aria-hidden="true">→</span></>}
    </button>
  );
}

export default function ReferralForm({ refSlug, business }) {
  const isPublic = refSlug === PUBLIC_FORM;
  const formName = isPublic ? 'short_form' : 'referral_form';
  const [state, formAction] = useFormState(submitReferralAction, {});
  const [showOther, setShowOther] = useState(false);
  const started = useRef(false);
  const doneRef = useRef(null);

  useEffect(() => {
    if (!state?.ok) return;
    doneRef.current?.focus();
    track(`${formName}_submitted`, { referral: refSlug });
  }, [state?.ok, refSlug, formName]);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track(`${formName}_started`, { referral: refSlug });
  };

  if (state?.ok) {
    const subject = encodeURIComponent(business
      ? `Consultation time request (referred by ${business})`
      : 'Consultation time request');
    return (
      <div className="ref-done">
        <div className="ref-done__icon" aria-hidden="true">✓</div>
        <h2 ref={doneRef} tabIndex={-1}>Thanks{state.firstName ? `, ${state.firstName}` : ''}! Let’s find a time.</h2>
        <p>Pick a slot that suits you for a free, no-pressure call with Shahzaib.</p>
        <a className="btn btn-blue ref-submit" href={referralCalendlyUrl} target="_blank" rel="noopener noreferrer" onClick={() => track('booking_opened', { form: formName, referral: refSlug })}>Pick a time <span aria-hidden="true">→</span></a>
        <button type="button" className="ref-other-toggle" aria-expanded={showOther} onClick={() => setShowOther((v) => !v)}>
          Need a time that isn’t listed?
        </button>
        {showOther ? (
          <div className="ref-other">
            <p>No problem. Tell us a few times that work for you and we’ll fit you in.</p>
            <p>
              <a href={`mailto:${referralContact.email}?subject=${subject}`}>{referralContact.email}</a>
              <span aria-hidden="true"> · </span>
              <a href={`tel:${referralContact.phone.replace(/[^\d+]/g, '')}`}>{referralContact.phone}</a>
            </p>
          </div>
        ) : null}
      </div>
    );
  }

  const firstName = (
    <div className="ref-field">
      <label htmlFor="ref-first">What’s your first name?{isPublic ? ' *' : ''}</label>
      <input id="ref-first" name="firstName" type="text" required maxLength={60} autoComplete="given-name" placeholder="First name" />
    </div>
  );

  return (
    <>
    {isPublic ? null : (
      <>
        <h2>Tell me a little about you</h2>
        <p className="ref-sub">Four quick questions for a free, no-pressure conversation.</p>
      </>
    )}
    <form className="ref-form" action={formAction} onFocus={onStart}>
      <input type="hidden" name="ref" value={refSlug} />
      {isPublic ? (
        <div className="ref-row">
          {firstName}
          <div className="ref-field">
            <label htmlFor="ref-email">Your work email *</label>
            <input id="ref-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" />
          </div>
        </div>
      ) : firstName}
      <div className="ref-field">
        <label htmlFor="ref-business">What’s your business called? <span>(optional)</span></label>
        <input id="ref-business" name="businessName" type="text" maxLength={160} autoComplete="organization" placeholder="Business name" />
      </div>
      <div className="ref-field">
        <label htmlFor="ref-help">What would you like help with?{isPublic ? ' *' : ''}</label>
        <select id="ref-help" name="help" required defaultValue="">
          <option value="" disabled>Pick a starting point</option>
          {(isPublic ? publicHelpOptions : referralHelpOptions).map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <div className="ref-field">
        <label htmlFor="ref-obstacle">What’s getting in the way? <span>(optional)</span></label>
        <textarea id="ref-obstacle" name="obstacle" rows={3} maxLength={1000} placeholder="For example, we miss calls while we’re with clients." />
      </div>
      <div className="ref-hp" aria-hidden="true">
        <label htmlFor="ref-website">Website</label><input type="text" id="ref-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state?.error ? <p className="inq-err" role="alert">{state.error}</p> : null}
      {isPublic ? (
        <div className="ref-actions">
          <SubmitButton />
          <p className="ref-note">Next, you pick a time that suits you.</p>
        </div>
      ) : (
        <>
          <SubmitButton />
          <p className="ref-note">Next, you’ll pick a time that suits you.</p>
        </>
      )}
    </form>
    </>
  );
}
