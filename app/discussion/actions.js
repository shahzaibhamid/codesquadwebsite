'use server';

import { addLead } from '../../lib/store';
import { notifyNewLead } from '../../lib/notify';
import { PUBLIC_FORM, getReferral, publicHelpOptions, referralHelpOptions } from '../../lib/referrals';

const clip = (v, n) => String(v || '').trim().slice(0, n);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Save an enquiry from a referral page (/discussion, no email asked: Calendly collects it)
// or from the public short form (/inquiry, email required so follow-up emails can go out).
export async function submitReferralAction(_prev, formData) {
  // Honeypot: looks like success to a bot, but nothing is saved.
  if (clip(formData.get('website'), 200)) return { ok: true };

  const slug = String(formData.get('ref') || '');
  const isPublic = slug === PUBLIC_FORM;
  const ref = isPublic ? null : getReferral(slug);
  if (!isPublic && !ref) return { error: 'Sorry, something went wrong. Please refresh the page and try again.' };

  const firstName = clip(formData.get('firstName'), 60);
  const businessName = clip(formData.get('businessName'), 160);
  const help = String(formData.get('help') || '');
  const obstacle = clip(formData.get('obstacle'), 1000);

  const email = isPublic ? clip(formData.get('email'), 254).toLowerCase() : '';

  if (!firstName) return { error: 'Please tell us your first name.' };
  if (isPublic && !EMAIL_RE.test(email)) return { error: 'Please enter a valid email address.' };
  const options = isPublic ? publicHelpOptions : referralHelpOptions;
  if (!options.includes(help)) return { error: 'Please pick what you would like help with.' };

  const answers = [
    { id: 'help', question: 'What would you like help with?', answer: help },
    ...(obstacle ? [{ id: 'obstacle', question: 'What’s getting in the way?', answer: obstacle }] : []),
  ];

  const lead = isPublic ? {
    name: firstName,
    email,
    source: 'Inquiry short form',
    payload: { businessName, answers, tags: ['Inquiry short form'] },
  } : {
    name: firstName,
    email: '',
    source: `Referral: ${ref.business}`,
    payload: { businessName, answers, referredBy: `${ref.person}, ${ref.business}`, tags: ['Referral'] },
  };

  try {
    await addLead(lead);
  } catch (e) {
    console.error('[referral] saving lead failed:', e);
    return { error: 'Sorry, that didn’t go through. Please email info@codesquad.ai and we’ll pick it up.' };
  }
  await notifyNewLead(lead);
  return { ok: true, firstName };
}
