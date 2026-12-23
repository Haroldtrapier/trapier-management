import test from 'node:test';
import assert from 'node:assert/strict';
import { acceptedInbox, deliverEmailFirst } from '../lib/lead-delivery.ts';
import { mailSenderConfigured, leadSource, leadSourceLabel } from '../lib/lead-forms.ts';
import { readBoundedJSON } from '../lib/request-json.ts';

test('email failure never forwards or reports success', async () => {
  let forwards = 0;
  for (const send of [async () => false, async () => { throw new Error('synthetic'); }]) {
    assert.deepEqual(await deliverEmailFirst(send, async () => { forwards++; return true; }),
      { emailAccepted: false, webhookAccepted: null });
  }
  assert.equal(forwards, 0);
});

test('confirmed email success is preserved if optional webhook fails', async () => {
  const calls = [];
  assert.deepEqual(await deliverEmailFirst(async () => { calls.push('email'); return true; },
    async () => { calls.push('webhook'); throw new Error('synthetic'); }),
    { emailAccepted: true, webhookAccepted: false });
  assert.deepEqual(calls, ['email', 'webhook']);
  assert.deepEqual(await deliverEmailFirst(async () => true),
    { emailAccepted: true, webhookAccepted: null });
  assert.deepEqual(await deliverEmailFirst(async () => true, async () => true),
    { emailAccepted: true, webhookAccepted: true });
});

test('SMTP must accept the exact company inbox', () => {
  const inbox = 'info@trapiermanagement.com';
  assert.equal(acceptedInbox([], inbox), false);
  assert.equal(acceptedInbox(['other@example.test'], inbox), false);
  assert.equal(acceptedInbox(['INFO@TRAPIERMANAGEMENT.COM'], inbox), true);
  assert.equal(acceptedInbox([null, {}], inbox), false);
});

test('sender configuration never treats blank or invalid credentials as direct delivery', () => {
  assert.equal(mailSenderConfigured('invalid', 'test'), false);
  assert.equal(mailSenderConfigured('sender@example.test', '  \t '), false);
  assert.equal(mailSenderConfigured(undefined, 'test'), false);
  assert.equal(mailSenderConfigured(' sender@example.test ', 'synthetic'), true);
});

const jsonRequest = body => new Request('https://example.test/api', {
  method: 'POST', body, headers: {'Content-Type': 'application/json'},
});

test('bounded reader accepts valid JSON and rejects malformed or wrong content type', async () => {
  assert.deepEqual(await readBoundedJSON(jsonRequest('{"ok":true}'), 20), {ok: true, data: {ok: true}});
  assert.deepEqual(await readBoundedJSON(jsonRequest('{'), 20), {ok: false, status: 400});
  assert.deepEqual(await readBoundedJSON(new Request('https://example.test', {method: 'POST', body: 'x'}), 20), {ok: false, status: 400});
});

test('bounded reader rejects multibyte overflow without content-length', async () => {
  const payload = JSON.stringify({ text: 'é'.repeat(8) });
  const req = jsonRequest(payload);
  assert.equal(req.headers.get('content-length'), null);
  assert.deepEqual(await readBoundedJSON(req, Buffer.byteLength(payload) - 1), {ok: false, status: 413});
});

test('bounded reader cancels streamed overflow and rejects advertised oversized body', async () => {
  let canceled = false;
  const body = new ReadableStream({
    start(controller) { controller.enqueue(new TextEncoder().encode('{"a":"')); controller.enqueue(new TextEncoder().encode('x'.repeat(30))); },
    cancel() { canceled = true; },
  });
  const streamed = new Request('https://example.test', {
    method: 'POST', body, duplex: 'half', headers: {'Content-Type': 'application/json'},
  });
  assert.deepEqual(await readBoundedJSON(streamed, 20), {ok: false, status: 413});
  assert.equal(canceled, true);
  const declared = new Request('https://example.test', {
    method: 'POST', body: '{}', headers: {'Content-Type': 'application/json', 'Content-Length': '500'},
  });
  assert.deepEqual(await readBoundedJSON(declared, 20), {ok: false, status: 413});
});

test('lead attribution uses only known internal journey labels', () => {
  assert.equal(leadSource('enterprise'), 'enterprise');
  assert.equal(leadSourceLabel('sturgeon'), 'Sturgeon AI');
  for (const invalid of [null, undefined, '', 'constructor', '__proto__', 'https://example.test', 'private@example.test', {}]) {
    assert.equal(leadSource(invalid), null);
    assert.equal(leadSourceLabel(invalid), 'Direct or unspecified');
  }
});
