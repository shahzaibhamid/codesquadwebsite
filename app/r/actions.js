'use server';

import { addLead } from '../../lib/store';
import { getReferral, referralHelpOptions } from '../../lib/referrals';

const clip = (v, n) => String(v || '').trim().slice(0, n);

// Save a referral enquiry. No email is asked for: the visitor books on Calendly next,
// which collects it.
export async function submitReferralAction(_prev, formData) {
  // Honeypot: looks like success to a bot, but nothing is saved.
  if (clip(formData.get('website'), 200)) return { ok: true };

  const ref = getReferral(String(formData.get('ref') || ''));
  if (!ref) return { error: 'Sorry, something went wrong. Please refresh the page and try again.' };

  const firstName = clip(formData.get('firstName'), 60);
  const businessName = clip(formData.get('businessName'), 160);
  const help = String(formData.get('help') || '');
  const obstacle = clip(formData.get('obstacle'), 1000);

  if (!firstName) return { error: 'Please tell us your first name.' };
  if (!referralHelpOptions.includes(help)) return { error: 'Please pick what you would like help with.' };

  const answers = [
    { id: 'help', question: 'What would you like help with?', answer: help },
    ...(obstacle ? [{ id: 'obstacle', question: 'What’s getting in the way?', answer: obstacle }] : []),
  ];

  try {
    await addLead({
      name: firstName,
      email: '',
      source: `Referral: ${ref.business}`,
      payload: { businessName, answers, referredBy: `${ref.person}, ${ref.business}`, tags: ['Referral'] },
    });
  } catch (e) {
    console.error('[referral] saving lead failed:', e);
    return { error: `Sorry, that didn’t go through. Please email ${'info@codesquad.ai'} and we’ll pick it up.` };
  }
  return { ok: true, firstName };
}
