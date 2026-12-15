'use server';

import { addLead } from '../../lib/store';
import { consultQuestions, isStudent, wordCount } from '../../lib/consultForm';

const clip = (v, n) => String(v || '').trim().slice(0, n);

// Save the pre-consultation answers as a lead; the form then sends the visitor to Calendly.
export async function submitConsultAction(_prev, formData) {
  // Honeypot: looks like success to a bot, but nothing is saved.
  if (clip(formData.get('website'), 200)) return { ok: true };

  const student = isStudent(String(formData.get('profession') || ''));
  const answers = [];
  for (const { id, question, options, otherMaxLength, maxLength, minWords } of consultQuestions({ profession: student ? String(formData.get('profession')) : '' })) {
    const value = String(formData.get(id) || '');
    const answer = options?.includes(value) ? value : clip(value, maxLength || otherMaxLength || 0);
    if (!answer) return { error: 'Please go back and answer every question.' };
    if (minWords && wordCount(answer) < minWords) return { error: `Please go back and describe your bottleneck in at least ${minWords} words.` };
    answers.push({ id, question, answer });
  }

  const name = clip(formData.get('name'), 120);
  const email = clip(formData.get('email'), 200);
  if (!name) return { error: 'Please enter your name.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email address.' };

  try {
    await addLead({ name, email, source: 'Consultation Request', payload: { answers, ...(student ? { tags: ['Student'] } : {}) } });
  } catch (e) {
    console.error('[consult] saving lead failed:', e);
    return { error: 'Sorry, your answers could not be sent right now. Please email info@codesquad.ai.' };
  }
  return { ok: true, student };
}
