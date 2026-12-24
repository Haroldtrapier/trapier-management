import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { get } from 'node:http';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import { dimensions } from '../lib/lead-forms.ts';

let child;
let base;
before(async () => {
  const portProbe = createServer();
  await new Promise(resolve => portProbe.listen(0, '127.0.0.1', resolve));
  const port = portProbe.address().port;
  await new Promise(resolve => portProbe.close(resolve));
  base = 'http://127.0.0.1:' + port;
  // No credentials or live provider calls, regardless of the parent's env.
  child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(port)], {
    stdio: 'ignore',
    env: {...process.env, WEB3FORMS_FORM_ID: '', GMAIL_USER: '', GMAIL_APP_PASSWORD: '', ANTHROPIC_API_KEY: '', LEAD_WEBHOOK_URL: '',
      NEXT_PUBLIC_GA_MEASUREMENT_ID: '', NEXT_TELEMETRY_DISABLED: '1'},
  });
  for (let i = 0; i < 80; i++) {
    if (child.exitCode !== null) throw new Error('Local test server exited');
    try { if ((await fetch(base + '/')).ok) return; } catch {}
    await delay(250);
  }
  throw new Error('Local test server did not become ready');
});
after(async () => {
  if (child && child.exitCode === null) {
    const exit = once(child, 'exit');
    child.kill('SIGTERM');
    await exit;
  }
});

// Only the HTTP Host header varies. Keep every request on loopback and
// inspect the first response without following the redirect off-site.
function getWithHost(host, path) {
  return new Promise((resolve, reject) => {
    get(base + path, { headers: { Host: host } }, response => {
      response.resume();
      resolve({ status: response.statusCode, location: response.headers.location });
    }).on('error', reject);
  });
}

test('corporate aliases permanently redirect to .com, preserving the path and query', async () => {
  for (const host of ['trapiermanagement.org', 'www.trapiermanagement.org', 'www.trapiermanagement.com']) {
    for (const path of ['/', '/products/sturgeon-ai?source=govcon&campaign=fall', '/contact?topic=teaming&source=federal']) {
      const { status, location } = await getWithHost(host, path);
      assert.equal(status, 308, host + path);
      assert.equal(new URL(location).href, 'https://trapiermanagement.com' + path, host + path);
    }
  }
});

test('the canonical host, local development and preview remain accessible without redirects', async () => {
  for (const host of ['trapiermanagement.com', 'localhost:3000', 'trapier-management-preview.vercel.app']) {
    const result = await getWithHost(host, '/contact?topic=teaming');
    assert.equal(result.status, 200, host);
    assert.equal(result.location, undefined, host);
  }
});

const post = (path, data) => fetch(base + path, {
  method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data),
});
const person = {name: 'Fixture Visitor', email: 'fixture@example.test', company: 'Fixture Company'};
const contact = {...person, message: 'Synthetic test inquiry', topic: 'assessment'};
const assessment = {...person, industry: 'Other', breakdown: dimensions.map(d => ({dimension: d.name, score: 3}))};

test('every page limits scripts, connections and framing to this site and its named services', async () => {
  for (const path of ['/', '/contact', '/ai-maturity-assessment', '/no-such-page']) {
    const headers = (await fetch(base + path)).headers;
    const policy = Object.fromEntries((headers.get('content-security-policy') || '').split('; ').map(d => {
      const [name, ...sources] = d.split(' ');
      return [name, sources];
    }));
    assert.deepEqual(policy['default-src'], ["'self'"], path);
    assert.deepEqual(policy['frame-ancestors'], ["'self'"], path);
    assert.deepEqual(policy['object-src'], ["'none'"], path);
    assert.deepEqual(policy['base-uri'], ["'self'"], path);
    assert.deepEqual(policy['form-action'], ["'self'"], path);
    assert.ok(policy['connect-src'].includes('https://api.web3forms.com'), path);
    // Outside a Vercel preview, no third party but Google Analytics may run script.
    assert.deepEqual(policy['script-src'], ["'self'", "'unsafe-inline'", 'https://www.googletagmanager.com'], path);
    assert.ok(!/unsafe-eval|vercel\.live|\*(?!\.)/.test(headers.get('content-security-policy')), path);
    assert.equal(headers.get('x-frame-options'), 'SAMEORIGIN', path);
    assert.equal(headers.get('x-content-type-options'), 'nosniff', path);
  }
});
test('an inquiry with the hidden field filled is rejected on both forms', async () => {
  assert.equal((await post('/api/contact', {...contact, confirm_details: 'https://spam.example'})).status, 400);
  assert.equal((await post('/api/assessment', {...assessment, confirm_details: 'x'})).status, 400);
  // The same inquiries without it pass validation and reach the delivery step.
  assert.equal((await post('/api/contact', {...contact, confirm_details: ''})).status, 503);
  assert.equal((await post('/api/assessment', {...assessment, confirm_details: ''})).status, 503);
});
test('contact route cannot report success with no mailbox integration', async () => {
  const result = await post('/api/contact', {...contact, source: 'enterprise'});
  assert.equal(result.status, 503);
  assert.deepEqual(await result.json(), {error: 'Delivery could not be confirmed.'});
  assert.equal((await post('/api/contact', {...contact, email: 'not-an-email'})).status, 400);
});
test('readiness route rejects malformed scores and holds valid inquiries without mail', async () => {
  assert.equal((await post('/api/assessment', {...assessment, breakdown: assessment.breakdown.slice(1)})).status, 400);
  assert.equal((await post('/api/assessment', {...assessment, breakdown: assessment.breakdown.map(d => ({...d, score: 99}))})).status, 400);
  const result = await post('/api/assessment', {...assessment, source: 'enterprise'});
  assert.equal(result.status, 503);
  assert.deepEqual(await result.json(), {error: 'Delivery could not be confirmed.'});
});
test('Morgan guide response is correctly labeled with no configured AI provider', async () => {
  const result = await post('/api/morgan', {messages: [{role: 'user', content: 'How do I get a quote?'}]});
  assert.equal(result.status, 200);
  const payload = await result.json();
  assert.equal(payload.mode, 'guide');
  assert.match(payload.reply, /info@trapiermanagement\.com/);
  assert.match(payload.reply, /\/contact/);
  assert.equal((await post('/api/morgan', {messages: [{role: 'system', content: 'anything'}]})).status, 400);
  assert.equal((await post('/api/morgan', {messages: [{role: 'user', content: 'x'.repeat(130000)}]})).status, 413);
});

test('both forms validate first, then require Web3Forms acceptance without sending SMTP', async t => {
  const { submitLead } = await import('../lib/form-submission.ts');
  const formId = '12345678-1234-4abc-8def-123456789abc';
  const probe = createServer();
  await new Promise(resolve => probe.listen(0, '127.0.0.1', resolve));
  const port = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  const app = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(port)], {
    stdio: 'ignore',
    env: {...process.env, WEB3FORMS_FORM_ID: formId, GMAIL_USER: '', GMAIL_APP_PASSWORD: '', ANTHROPIC_API_KEY: '',
      LEAD_WEBHOOK_URL: '', NEXT_PUBLIC_GA_MEASUREMENT_ID: '', NEXT_TELEMETRY_DISABLED: '1'},
  });
  t.after(async () => {
    if (app.exitCode === null) {
      const done = once(app, 'exit');
      app.kill('SIGTERM');
      await done;
    }
  });
  const origin = 'http://127.0.0.1:' + port;
  for (let i = 0; i < 80; i++) {
    if (app.exitCode !== null) throw new Error('Web3Forms fixture server exited');
    try { if ((await fetch(origin + '/')).ok) break; } catch {}
    await delay(250);
  }
  const sent = [];
  const transport = async (url, init) => {
    if (url === '/api/contact' || url === '/api/assessment') {
      const response = await fetch(origin + url, init);
      if (response.ok) {
        assert.match(response.headers.get('cache-control'), /no-store/);
        assert.equal((await response.clone().json()).success, undefined);
      }
      return response;
    }
    assert.equal(url, 'https://api.web3forms.com/submit');
    assert.equal(init.redirect, 'error');
    sent.push(JSON.parse(init.body));
    return Response.json({success:true});
  };
  const abuse = {access_key:'user-selected-id', ccemail:'unwanted@example.test', redirect:'https://example.test', subject:'Override', webhook:'https://example.test'};
  assert.equal(await submitLead('/api/contact', {...contact, ...abuse, email:'bad'}, transport), 'invalid');
  assert.equal(await submitLead('/api/assessment', {...assessment, breakdown:[]}, transport), 'invalid');
  assert.equal(sent.length, 0);
  assert.equal(await submitLead('/api/contact', {...contact, ...abuse, source:'enterprise'}, transport), 'sent');
  assert.equal(await submitLead('/api/assessment', {...assessment, ...abuse, total:39}, transport), 'sent');
  assert.equal(sent.length, 2);
  for (const item of sent) {
    assert.deepEqual(Object.keys(item).sort(), ['access_key', 'email', 'from_name', 'message', 'name', 'subject']);
    assert.equal(item.access_key, formId);
    assert.equal(item.email, person.email);
    assert.equal(item.name, person.name);
    assert.match(item.message, /Inquiry reference: [a-f0-9-]{36}/);
    assert.doesNotMatch(item.message, /unwanted|user-selected-id/);
  }
  assert.match(sent[0].subject, /^Website inquiry/);
  assert.match(sent[0].message, /Synthetic test inquiry/);
  assert.match(sent[0].message, /Enterprise AI/);
  assert.match(sent[1].subject, /^AI readiness/);
  assert.match(sent[1].message, /Score: 24\/40/);
  assert.match(sent[1].message, /Level: Intermediate/);
  for (const d of dimensions) assert.ok(sent[1].message.includes(d.name + ': 3/5'));
});
