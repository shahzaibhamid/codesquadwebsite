// Emails the team when a form is submitted, through Resend's HTTP API (no SDK needed).
// Without RESEND_API_KEY nothing is sent. It never throws: the lead is already saved, so a
// mail problem must not show the visitor an error.

const DEFAULT_TO = 'Shahzaibhamid02@gmail.com';
// Resend's shared sender only delivers to the Resend account owner's address. Set
// NOTIFY_FROM once codesquad.ai is verified in Resend to send to anyone else.
const DEFAULT_FROM = 'CodeSquad website <onboarding@resend.dev>';

const oneLine = (v) => String(v || '').replace(/\s+/g, ' ').trim();

export async function notifyNewLead({ name, email, source, payload = {} }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;

  const text = [
    `Name: ${name}`,
    `Email: ${email || 'not asked on this form'}`,
    `Business: ${payload.businessName || 'not given'}`,
    `Source: ${source}`,
    payload.referredBy ? `Referred by: ${payload.referredBy}` : null,
    ...(payload.answers || []).map((a) => `\n${a.question}\n${a.answer}`),
  ].filter(Boolean).join('\n');

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.NOTIFY_FROM || DEFAULT_FROM,
        to: [process.env.NOTIFY_EMAIL || DEFAULT_TO],
        ...(email ? { reply_to: email } : {}),
        subject: oneLine(`New enquiry: ${name} (${source})`),
        text,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) console.error('[notify] email not sent:', res.status, await res.text());
  } catch (e) {
    console.error('[notify] email not sent:', e);
  }
}
