'use client';
import { useEffect, useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { submitReferralAction } from '../app/discussion/actions';
import { referralHelpOptions, referralCalendlyUrl, referralContact } from '../lib/referrals';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-blue ref-submit" disabled={pending}>
      {pending ? 'Sending…' : <>Let’s talk <span aria-hidden="true">→</span></>}
    </button>
  );
}

export default function ReferralForm({ refSlug, business }) {
  const [state, formAction] = useFormState(submitReferralAction, {});
  const [showOther, setShowOther] = useState(false);
  const doneRef = useRef(null);

  useEffect(() => {
    if (!state?.ok) return;
    doneRef.current?.focus();
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'referral_form_submitted', referral: refSlug });
  }, [state?.ok, refSlug]);

  if (state?.ok) {
    const subject = encodeURIComponent(`Consultation time request (referred by ${business})`);
    return (
      <div className="ref-done">
        <div className="ref-done__icon" aria-hidden="true">✓</div>
        <h2 ref={doneRef} tabIndex={-1}>Thanks{state.firstName ? `, ${state.firstName}` : ''}! Let’s find a time.</h2>
        <p>Pick a slot that suits you for a free, no-pressure call with Shahzaib.</p>
        <a className="btn btn-blue ref-submit" href={referralCalendlyUrl} target="_blank" rel="noopener noreferrer">Pick a time <span aria-hidden="true">→</span></a>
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

  return (
    <>
    <h2>Tell me a little about you</h2>
    <p className="ref-sub">Four quick questions for a free, no-pressure conversation.</p>
    <form className="ref-form" action={formAction}>
      <input type="hidden" name="ref" value={refSlug} />
      <div className="ref-field">
        <label htmlFor="ref-first">What’s your first name?</label>
        <input id="ref-first" name="firstName" type="text" required maxLength={60} autoComplete="given-name" placeholder="First name" />
      </div>
      <div className="ref-field">
        <label htmlFor="ref-business">What’s your business called? <span>(optional)</span></label>
        <input id="ref-business" name="businessName" type="text" maxLength={160} autoComplete="organization" placeholder="Business name" />
      </div>
      <div className="ref-field">
        <label htmlFor="ref-help">What would you like help with?</label>
        <select id="ref-help" name="help" required defaultValue="">
          <option value="" disabled>Pick a starting point</option>
          {referralHelpOptions.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <div className="ref-field">
        <label htmlFor="ref-obstacle">What’s getting in the way? <span>(optional)</span></label>
        <textarea id="ref-obstacle" name="obstacle" rows={3} maxLength={1000} placeholder="For example, we miss calls while we’re with clients." />
      </div>
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor="ref-website">Website</label><input type="text" id="ref-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state?.error ? <p className="inq-err" role="alert">{state.error}</p> : null}
      <SubmitButton />
      <p className="ref-note">Next, you’ll pick a time that suits you.</p>
    </form>
    </>
  );
}
