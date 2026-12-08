'use server';

import { addLead } from '../../lib/store';
import { isValidPhone } from '../../lib/phone';
import { assessmentQuestions } from '../../lib/assessment';

const clip = (v, n) => String(v || '').trim().slice(0, n);

// Which page a lead came from, shown as its Source in the dashboard. Only known
// pages get their own label, so a forged value can't put arbitrary text there.
const SOURCES = {};

// Public form: no login, so validate everything and keep it small.
// Returns { ok: true } or { error }.
export async function submitInquiryAction(_prev, formData) {
  // Honeypot: real visitors never see or fill the "website" field.
  if (clip(formData.get('website'), 200)) return { ok: true };

  const name = clip(formData.get('name'), 120);
  const email = clip(formData.get('email'), 200);
  // Not clipped: an over-long number should fail validation, not be silently cut.
  const phone = String(formData.get('phone') || '').trim();
  const business = clip(formData.get('business'), 80);
  const message = clip(formData.get('message'), 4000);

  if (!name) return { error: 'Please enter your name.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email address.' };
  if (phone && !isValidPhone(phone)) return { error: 'Please enter a valid phone number, e.g. (941) 555-0100.' };

  try {
    const source = SOURCES[clip(formData.get('page'), 40)] || 'Inquiry page';
    await addLead({ name, email, source, payload: { phone, business, message } });
  } catch (e) {
    console.error('[inquiry] saving lead failed:', e);
    return { error: 'Sorry, your inquiry could not be sent right now. Please email info@codesquad.ai or call +1 (307) 396-4945.' };
  }
  return { ok: true };
}

// Resolve the active questions on the server before accepting their answers.
export async function submitAuditAction(_prev, formData) {
  // Honeypot: looks like success to a bot, but nothing is saved or tracked.
  if (clip(formData.get('website'), 200)) return { ok: true };

  const answers = [];
  const questions = assessmentQuestions({ service: formData.get('service'), teamSize: formData.get('teamSize') });
  for (const { id, question, options, otherMaxLength } of questions) {
    const value = String(formData.get(id) || '');
    const answer = options.includes(value) ? value : clip(value, otherMaxLength || 0);
    if (!answer) return { error: 'Please go back and answer every question.' };
    answers.push({ id, question, answer });
  }

  const name = clip(formData.get('name'), 120);
  const businessName = clip(formData.get('businessName'), 160);
  const email = clip(formData.get('email'), 200);
  // Not clipped: an over-long number should fail validation, not be silently cut.
  const phone = String(formData.get('phone') || '').trim();
  const profile = clip(formData.get('profile'), 200);

  if (!name) return { error: 'Please enter your name.' };
  if (!businessName) return { error: 'Please enter your business name.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email address.' };
  if (!isValidPhone(phone)) return { error: 'Please enter a valid phone number, e.g. (941) 555-0100.' };

  try {
    await addLead({ name, email, source: 'Business Assessment', payload: { phone, businessName, profile, answers } });
  } catch (e) {
    console.error('[audit] saving lead failed:', e);
    return { error: 'Sorry, your assessment request could not be sent right now. Please email info@codesquad.ai or call +1 (307) 396-4945.' };
  }
  return { ok: true, saved: true };
}
