import test from 'node:test';
import assert from 'node:assert/strict';
import { notifyNewLead } from './notify.js';

const lead = { name: 'Sam', email: 'sam@example.com', source: 'Inquiry short form', payload: { businessName: 'Acme', answers: [{ question: 'What would you like help with?', answer: 'Not sure yet' }] } };

test('lead email: skipped without a key, sent with one, never throws', async () => {
  const realFetch = globalThis.fetch;
  const realError = console.error;
  const calls: any[] = [];
  try {
    delete process.env.RESEND_API_KEY;
    globalThis.fetch = (async (...a: any[]) => { calls.push(a); return new Response('{}'); }) as any;
    await notifyNewLead(lead);
    assert.equal(calls.length, 0);

    process.env.RESEND_API_KEY = 'test-key';
    await notifyNewLead(lead);
    const body = JSON.parse(calls[0][1].body);
    assert.deepEqual(body.to, ['Shahzaibhamid02@gmail.com']);
    assert.equal(body.reply_to, 'sam@example.com');
    assert.match(body.text, /Business: Acme/);
    assert.match(body.text, /Not sure yet/);

    console.error = () => {};
    globalThis.fetch = (async () => { throw new Error('offline'); }) as any;
    await notifyNewLead(lead);
  } finally {
    globalThis.fetch = realFetch;
    console.error = realError;
    delete process.env.RESEND_API_KEY;
  }
});
